/** 複数の描画処理で共有し、同時に実行する取得処理の数を制限する。 */
export function createTaskQueue(concurrency = 6) {
  if (!Number.isInteger(concurrency) || concurrency < 1) throw new RangeError('concurrency must be a positive integer');
  let active = 0;
  const queue = [];
  const drain = () => {
    while (active < concurrency && queue.length) {
      const { task, resolve, reject } = queue.shift();
      active++;
      Promise.resolve().then(task).then(resolve, reject).finally(() => { active--; drain(); });
    }
  };
  /** @template T @param {() => T | Promise<T>} task @returns {Promise<T>} */
  const run = task => new Promise((resolve, reject) => { queue.push({ task, resolve, reject }); drain(); });
  return run;
}
