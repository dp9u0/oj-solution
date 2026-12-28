/*
 * @lc app=leetcode.cn id=3530 lang=javascript
 *
 * [3530] 有向无环图中合法拓扑排序的最大利润
 */

// @lc code=start
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function (n, edges, score) {
  const total = 1 << n;
  const pred = new Int32Array(n);
  for (const [u, v] of edges) pred[v] |= 1 << u;
  // 位计数表
  const pc = new Uint8Array(total);
  for (let i = 1; i < total; i++) pc[i] = pc[i >> 1] + (i & 1);
  // dp[mask]：mask（须为闭包集）占据前 popcount(mask) 个位置的最大利润；-1 = 不可达
  const dp = new Int32Array(total).fill(-1);
  dp[0] = 0;
  for (let mask = 1; mask < total; mask++) {
    const k = pc[mask];
    let best = -1;
    let m = mask;
    while (m) {
      const bit = m & -m;
      m ^= bit;
      const v = 31 - Math.clz32(bit);
      const p = pred[v];
      if ((p & mask) === p) {
        const prev = dp[mask ^ bit];
        if (prev >= 0) {
          const val = prev + score[v] * k;
          if (val > best) best = val;
        }
      }
    }
    dp[mask] = best;
  }
  return dp[total - 1];
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-2
  strictEqual(maxProfit(2, [[0, 1]], [2, 3]), 8);
  strictEqual(maxProfit(3, [[0, 1], [0, 2]], [1, 6, 3]), 25);
  // 单节点
  strictEqual(maxProfit(1, [], [5]), 5);
  // 无边：任意排列，大分放后
  strictEqual(maxProfit(3, [], [1, 2, 3]), 14);
  // 链式：顺序唯一
  strictEqual(maxProfit(3, [[0, 1], [1, 2]], [3, 1, 2]), 11);
  // 菱形：0→1, 0→2, 1→3, 2→3
  strictEqual(maxProfit(4, [[0, 1], [0, 2], [1, 3], [2, 3]], [1, 2, 3, 4]), 30);
  // 与全排列暴力交叉验证（随机小 DAG）
  {
    const brute = (n, edges, score) => {
      const idx = [...Array(n).keys()];
      let best = 0;
      const perm = (arr, cur) => {
        if (arr.length === 0) {
          let total = 0;
          for (let i = 0; i < cur.length; i++) total += score[cur[i]] * (i + 1);
          const pos = new Map(cur.map((v, i) => [v, i]));
          for (const [u, v] of edges) {
            if (pos.get(u) > pos.get(v)) return;
          }
          if (total > best) best = total;
          return;
        }
        for (let i = 0; i < arr.length; i++) {
          perm([...arr.slice(0, i), ...arr.slice(i + 1)], [...cur, arr[i]]);
        }
      };
      perm(idx, []);
      return best;
    };
    let seed = 20261229;
    const rnd = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed;
    };
    for (let trial = 0; trial < 200; trial++) {
      const n = 2 + (rnd() % 6);
      const score = [];
      for (let i = 0; i < n; i++) score.push(1 + (rnd() % 100));
      // 随机隐拓扑序，只沿序加边保证 DAG
      const order = [...Array(n).keys()];
      for (let i = order.length - 1; i > 0; i--) {
        const j = rnd() % (i + 1);
        [order[i], order[j]] = [order[j], order[i]];
      }
      const rank = new Map(order.map((v, i) => [v, i]));
      const edges = [];
      for (let u = 0; u < n; u++) {
        for (let v = 0; v < n; v++) {
          if (u !== v && rank.get(u) < rank.get(v) && rnd() % 100 < 30) edges.push([u, v]);
        }
      }
      strictEqual(maxProfit(n, edges, score), brute(n, edges, score),
        `mismatch on n=${n} edges=${JSON.stringify(edges)} score=${JSON.stringify(score)}`);
    }
  }
  // n=22 极限规模冒烟（全独立集，验证可跑完且结果正确）
  {
    const score = Array.from({ length: 22 }, (_, i) => 100000 - i);
    // 无约束：重排不等式——小分配早位、大分配晚位（升序对齐位置）
    const sorted = [...score].sort((a, b) => a - b);
    const expect = sorted.reduce((acc, s, i) => acc + s * (i + 1), 0);
    strictEqual(maxProfit(22, [], score), expect);
  }

  console.log('All local tests passed.');
}
