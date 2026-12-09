/*
 * @lc app=leetcode.cn id=4137 lang=javascript
 *
 * [4137] 通过反转前缀对数组排序 II
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number[]} pre
 * @param {number[]} cost
 * @return {number}
 */
var sortArray = function (nums, pre, cost) {
  const n = nums.length;
  const FACT = [1];
  for (let i = 1; i <= n; i++) FACT[i] = FACT[i - 1] * i;
  const totalStates = FACT[n];

  // Lehmer 码：排列 <-> [0, n!) 的秩
  const encode = (perm) => {
    let rank = 0;
    for (let i = 0; i < n; i++) {
      let smaller = 0;
      for (let j = i + 1; j < n; j++) if (perm[j] < perm[i]) smaller++;
      rank += smaller * FACT[n - 1 - i];
    }
    return rank;
  };
  const decode = (rank) => {
    const avail = Array.from({ length: n }, (_, i) => i);
    const perm = [];
    for (let i = 0; i < n; i++) {
      const f = FACT[n - 1 - i];
      const idx = Math.floor(rank / f);
      rank %= f;
      perm.push(avail[idx]);
      avail.splice(idx, 1);
    }
    return perm;
  };

  const sorted = Array.from({ length: n }, (_, i) => i);
  const target = encode(sorted);
  const start = encode(nums);
  if (start === target) return 0;

  // 二叉小顶堆：[cost, rank]
  const heapVals = [];
  const heapKeys = [];
  const push = (cost, rank) => {
    heapVals.push(cost);
    heapKeys.push(rank);
    let i = heapVals.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heapVals[p] <= heapVals[i]) break;
      [heapVals[p], heapVals[i]] = [heapVals[i], heapVals[p]];
      [heapKeys[p], heapKeys[i]] = [heapKeys[i], heapKeys[p]];
      i = p;
    }
  };
  const pop = () => {
    const topKey = heapKeys[0];
    const lastVal = heapVals.pop();
    const lastKey = heapKeys.pop();
    if (heapVals.length > 0) {
      heapVals[0] = lastVal;
      heapKeys[0] = lastKey;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < heapVals.length && heapVals[l] < heapVals[m]) m = l;
        if (r < heapVals.length && heapVals[r] < heapVals[m]) m = r;
        if (m === i) break;
        [heapVals[m], heapVals[i]] = [heapVals[i], heapVals[m]];
        [heapKeys[m], heapKeys[i]] = [heapKeys[i], heapKeys[m]];
        i = m;
      }
    }
    return topKey;
  };

  const dist = new Float64Array(totalStates).fill(Infinity);
  dist[start] = 0;
  push(0, start);
  while (heapVals.length > 0) {
    const rank = pop();
    const d = dist[rank];
    if (d === Infinity) continue;
    const perm = decode(rank);
    for (let i = 0; i < pre.length; i++) {
      const len = pre[i];
      const next = perm.slice(0, len).reverse().concat(perm.slice(len));
      const nr = encode(next);
      const nd = d + cost[i];
      if (nd < dist[nr]) {
        dist[nr] = nd;
        push(nd, nr);
      }
    }
  }
  return dist[target] === Infinity ? -1 : dist[target];
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(sortArray([3, 2, 0, 1], [2, 3, 4], [2, 3, 7]), 9);
  strictEqual(sortArray([2, 1, 0], [2, 1], [5, 8]), -1);
  strictEqual(sortArray([0, 1, 3, 2], [2, 3, 4], [1, 1, 9]), 12);
  // 一次前缀 2 反转即有序
  strictEqual(sortArray([1, 0, 2], [2], [4]), 4);
  // 已排序：0
  strictEqual(sortArray([0, 1], [2], [7]), 0);
  // n = 1
  strictEqual(sortArray([0], [1], [5]), 0);
  // 只有恒等操作（前缀 1）：无法排序
  strictEqual(sortArray([1, 0], [1], [3]), -1);
  // 大代价但必须走
  strictEqual(sortArray([1, 0], [2], [100000]), 100000);

  // 与 Bellman-Ford 交叉验证（同一图模型、独立松弛实现）
  const brute = (nums, pre, cost) => {
    const n = nums.length;
    const FACT = [1];
    for (let i = 1; i <= n; i++) FACT[i] = FACT[i - 1] * i;
    const encode = (perm) => {
      let rank = 0;
      for (let i = 0; i < n; i++) {
        let smaller = 0;
        for (let j = i + 1; j < n; j++) if (perm[j] < perm[i]) smaller++;
        rank += smaller * FACT[n - 1 - i];
      }
      return rank;
    };
    const decode = (rank) => {
      const avail = Array.from({ length: n }, (_, i) => i);
      const perm = [];
      for (let i = 0; i < n; i++) {
        const f = FACT[n - 1 - i];
        perm.push(avail.splice(Math.floor(rank / f), 1)[0]);
        rank %= f;
      }
      return perm;
    };
    const total = FACT[n];
    const dist = new Array(total).fill(Infinity);
    dist[encode(nums)] = 0;
    const target = encode(Array.from({ length: n }, (_, i) => i));
    for (let iter = 0; iter < total; iter++) {
      let changed = false;
      for (let rank = 0; rank < total; rank++) {
        if (dist[rank] === Infinity) continue;
        const perm = decode(rank);
        for (let i = 0; i < pre.length; i++) {
          const next = perm.slice(0, pre[i]).reverse().concat(perm.slice(pre[i]));
          const nr = encode(next);
          if (dist[rank] + cost[i] < dist[nr]) {
            dist[nr] = dist[rank] + cost[i];
            changed = true;
          }
        }
      }
      if (!changed) break;
    }
    return dist[target] === Infinity ? -1 : dist[target];
  };
  let seed = 31;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  const shuffled = (n) => {
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = rand(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  for (let round = 0; round < 60; round++) {
    const n = 1 + rand(6);
    const nums = shuffled(n);
    const m = 1 + rand(n);
    const preSet = new Set();
    while (preSet.size < m) preSet.add(1 + rand(n));
    const pre = [...preSet];
    const cost = pre.map(() => 1 + rand(9));
    strictEqual(sortArray(nums, pre, cost), brute(nums, pre, cost),
      `round ${round}: nums=${nums} pre=${pre} cost=${cost}`);
  }

  console.log('All local tests passed.');
}
