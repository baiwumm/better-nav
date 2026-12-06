export interface SwrProgressTracker {
  start: () => void;
  stop: () => void;
}

/**
 * @description: 跟踪并行 SWR 请求，只在第一个请求开始时启动进度条，
 * 最后一个请求结束时停止，避免多个查询互相提前结束进度条。
 */
export function createSwrProgressTracker(
  onStart: () => void,
  onStop: () => void,
): SwrProgressTracker {
  let pending = 0;

  return {
    start() {
      if (pending === 0) onStart();
      pending += 1;
    },
    stop() {
      if (pending === 0) return;

      pending -= 1;

      if (pending === 0) onStop();
    },
  };
}
