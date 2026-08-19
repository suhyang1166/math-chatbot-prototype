// 오늘의 공부 시간(초)을 "N분" 또는 "H시간 M분" 형태로 표시
export function formatStudyTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainMinutes = minutes % 60;

  if (hours > 0) {
    return `${hours}시간 ${remainMinutes}분`;
  }
  if (minutes > 0) {
    return `${minutes}분`;
  }
  return `${totalSeconds}초`;
}
