export const formatTime = (timeInSeconds) => {
  if (isNaN(timeInSeconds)) return "00:00";
  const m = Math.floor(timeInSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(timeInSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
};
