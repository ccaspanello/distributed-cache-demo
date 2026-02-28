import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { GlideClient, GlideClientConfiguration, type PubSubMsg, TimeUnit } from '@valkey/valkey-glide';
import { AppConfigService } from '../app-config/app-config.service';

@Injectable()
export class ValkeyService implements OnModuleInit, OnModuleDestroy {
  private commandClient: GlideClient | null = null;
  private pubsubClient: GlideClient | null = null;
  private messageHandlers: Map<string, (message: string) => void> = new Map();

  constructor(private readonly appConfigService: AppConfigService) {}

  async onModuleInit(): Promise<void> {
    const addresses = [
      {
        host: this.appConfigService.valkeyHost,
        port: this.appConfigService.valkeyPort,
      },
    ];

    const commandConfig: GlideClientConfiguration = {
      addresses,
      requestTimeout: 5000,
      clientName: 'task-command-client',
      useTLS: this.appConfigService.valkeyUseTLS,
    };

    this.commandClient = await GlideClient.createClient(commandConfig);

    const pubsubConfig: GlideClientConfiguration = {
      ...commandConfig,
      clientName: 'task-pubsub-client',
      pubsubSubscriptions: {
        channelsAndPatterns: {
          [GlideClientConfiguration.PubSubChannelModes.Pattern]: new Set(['task:*:updates']),
        },
        callback: (msg: PubSubMsg) => this.handlePubSubMessage(msg),
      },
    };

    this.pubsubClient = await GlideClient.createClient(pubsubConfig);
  }

  private handlePubSubMessage(msg: PubSubMsg): void {
    const channel = typeof msg.channel === 'string' ? msg.channel : String(msg.channel);
    const message = typeof msg.message === 'string' ? msg.message : String(msg.message);
    const taskId = channel.split(':')[1];
    if (taskId) {
      this.messageHandlers.get(taskId)?.(message);
    }
  }

  registerHandler(taskId: string, handler: (message: string) => void) {
    this.messageHandlers.set(taskId, handler);
  }

  unregisterHandler(taskId: string) {
    this.messageHandlers.delete(taskId);
  }

  async set(key: string, value: string): Promise<string | null> {
    if (!this.commandClient) throw new Error('Valkey not connected');
    const expiry = { type: TimeUnit.Seconds, count: 3600 }; // 1 hour
    const result = await this.commandClient.set(key, value, { expiry: expiry });
    return result as string | null;
  }

  async get(key: string): Promise<string | null> {
    if (!this.commandClient) throw new Error('Valkey not connected');
    const result = await this.commandClient.get(key);
    return result != null ? String(result) : null;
  }

  async publish(channel: string, message: string): Promise<number> {
    if (!this.commandClient) throw new Error('Valkey not connected');
    return this.commandClient.publish(message, channel);
  }

  onModuleDestroy(): void {
    if (this.commandClient) {
      this.commandClient.close();
      this.commandClient = null;
    }
    if (this.pubsubClient) {
      this.pubsubClient.close();
      this.pubsubClient = null;
    }
    this.messageHandlers.clear();
  }
}
