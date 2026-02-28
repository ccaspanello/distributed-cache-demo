interface ProgressBarProps {
  progress: number;
}

export const ProgressBar = (props: ProgressBarProps) => {
  const { progress } = props;
  return (
    <div className="w-full bg-gray-200 h-3 rounded overflow-hidden">
      <div className="bg-blue-500 h-3 transition-all duration-200" style={{ width: `${progress ?? 0}%` }} />
    </div>
  );
};
