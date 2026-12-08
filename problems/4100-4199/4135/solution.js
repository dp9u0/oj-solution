/*
 * @lc app=leetcode.cn id=4135 lang=javascript
 *
 * [4135] 到达目标单元格的最少步数
 */

// @lc code=start
/**
 * @param {number[][]} grid
 * @param {number[]} target
 * @return {number}
 */
var minStepsToTarget = function (grid, target) {
  const m = grid.length;
  const n = grid[0].length;
  // 位 0=上 1=右 2=下 3=左
  const DR = [-1, 0, 1, 0];
  const DC = [0, 1, 0, -1];
  const total = m * n;
  const dist = new Int32Array(total).fill(-1);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;
  const start = target[0] * n + target[1];
  dist[start] = 0;
  queue[tail++] = start;
  while (head < tail) {
    const cur = queue[head++];
    const r = (cur / n) | 0;
    const c = cur % n;
    const mask = grid[r][c];
    const d = dist[cur] + 1;
    for (let b = 0; b < 4; b++) {
      if (!(mask & (1 << b))) continue;
      const nr = r + DR[b];
      const nc = c + DC[b];
      if (nr < 0 || nr >= m || nc < 0 || nc >= n) return d; // 朝外的开放边：从外部进入需 d 步
      const ni = nr * n + nc;
      if (dist[ni] === -1) {
        dist[ni] = d;
        queue[tail++] = ni;
      }
    }
  }
  return -1;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(minStepsToTarget([[3, 12, 0], [0, 3, 8]], [1, 2]), 4);
  strictEqual(minStepsToTarget([[6, 12], [3, 9]], [1, 1]), -1);
  strictEqual(minStepsToTarget([[1]], [0, 0]), 1);
  // 全部开放边都是内部边：无合法入口，不可达
  strictEqual(minStepsToTarget([[2, 8], [2, 8]], [1, 1]), -1);
  // 目标在角落且朝外开放：1 步
  strictEqual(minStepsToTarget([[0, 0], [0, 2]], [1, 1]), 1);

  // 与正向多源 BFS 交叉验证（从所有朝外开放的边界格、距离 1 出发）
  const brute = (grid, target) => {
    const m = grid.length;
    const n = grid[0].length;
    const DR = [-1, 0, 1, 0];
    const DC = [0, 1, 0, -1];
    const dist = Array.from({ length: m }, () => new Int32Array(n).fill(-1));
    const queue = [];
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        const outsideOpen = [r === 0, c === n - 1, r === m - 1, c === 0]
          .some((isBoundary, b) => isBoundary && (grid[r][c] & (1 << b)));
        if (outsideOpen) {
          dist[r][c] = 1;
          queue.push([r, c]);
        }
      }
    }
    let head = 0;
    while (head < queue.length) {
      const [r, c] = queue[head++];
      for (let b = 0; b < 4; b++) {
        if (!(grid[r][c] & (1 << b))) continue;
        const nr = r + DR[b];
        const nc = c + DC[b];
        if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
        if (dist[nr][nc] === -1) {
          dist[nr][nc] = dist[r][c] + 1;
          queue.push([nr, nc]);
        }
      }
    }
    return dist[target[0]][target[1]];
  };
  let seed = 11;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 200; round++) {
    const m = 1 + rand(6);
    const n = 1 + rand(6);
    // 按边生成满足一致性保证的网格：内部边两侧同步置位，边界朝外边独立随机
    const grid = Array.from({ length: m }, () => new Array(n).fill(0));
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        if (r === 0 && rand(2)) grid[r][c] |= 1;        // 上朝外
        if (c === n - 1 && rand(2)) grid[r][c] |= 2;    // 右朝外
        if (r === m - 1 && rand(2)) grid[r][c] |= 4;    // 下朝外
        if (c === 0 && rand(2)) grid[r][c] |= 8;        // 左朝外
        if (c + 1 < n && rand(2)) { grid[r][c] |= 2; grid[r][c + 1] |= 8; }
        if (r + 1 < m && rand(2)) { grid[r][c] |= 4; grid[r + 1][c] |= 1; }
      }
    }
    const target = [rand(m), rand(n)];
    strictEqual(minStepsToTarget(grid, target), brute(grid, target),
      `round ${round}: grid=${JSON.stringify(grid)} target=${target}`);
  }

  console.log('All local tests passed.');
}
