FROM node:20-alpine

WORKDIR /app

# Copy only what's needed to run (pre-built locally)
COPY package.json ./
COPY dist ./dist

# Install production dependencies only (no lockfile needed)
RUN npm install --omit=dev

EXPOSE 3000
CMD ["node", "dist/main.js"]