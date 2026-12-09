/*
 * @lc app=leetcode.cn id=4136 lang=javascript
 *
 * [4136] 使数组变为回文数组的最少操作次数
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const n = nums.length;
  const valueIds = new Map();
  const getId = (v) => {
    let id = valueIds.get(v);
    if (id === undefined) {
      id = valueIds.size;
      valueIds.set(v, id);
    }
    return id;
  };

  const pairs = [];
  for (let i = 0, j = n - 1; i < j; i++, j--) {
    pairs.push([getId(nums[i]), getId(nums[j])]);
  }

  const parent = Array.from({ length: valueIds.size }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of pairs) {
    if (a !== b) parent[find(a)] = find(b);
  }
  const roots = new Set();
  for (let i = 0; i < parent.length; i++) roots.add(find(i));
  return parent.length - roots.size;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(minOperations([1, 2, 3, 3, 1, 4]), 2);
  strictEqual(minOperations([1, 2, 3, 4, 5]), 2);
  strictEqual(minOperations([3, 4, 3]), 0);
  // 单元素 / 已回文
  strictEqual(minOperations([1]), 0);
  strictEqual(minOperations([1, 1]), 0);
  strictEqual(minOperations([1, 2]), 1);
  // 镜像对值交叉：一个连通分量
  strictEqual(minOperations([1, 2, 3, 2, 1, 3]), 2);
  // 三个独立镜像对
  strictEqual(minOperations([1, 2, 3, 4, 5, 6]), 3);
  // 中位元素无约束
  strictEqual(minOperations([1, 9, 2]), 1);

  // 与邻接表 BFS 求分量交叉验证
  const brute = (nums) => {
    const n = nums.length;
    const ids = new Map();
    const idOf = (v) => {
      if (!ids.has(v)) ids.set(v, ids.size);
      return ids.get(v);
    };
    const adj = [];
    for (let i = 0, j = n - 1; i < j; i++, j--) {
      const a = idOf(nums[i]);
      const b = idOf(nums[j]);
      (adj[a] ||= []).push(b);
      (adj[b] ||= []).push(a);
    }
    const seen = new Array(ids.size).fill(false);
    let comps = 0;
    for (let s = 0; s < ids.size; s++) {
      if (seen[s]) continue;
      comps++;
      const stack = [s];
      seen[s] = true;
      while (stack.length) {
        const u = stack.pop();
        for (const v of adj[u] || []) {
          if (!seen[v]) {
            seen[v] = true;
            stack.push(v);
          }
        }
      }
    }
    return ids.size - comps;
  };
  let seed = 23;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 200; round++) {
    const len = 1 + rand(12);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(1 + rand(5));
    strictEqual(minOperations(nums), brute(nums), `round ${round}: ${nums}`);
  }

  console.log('All local tests passed.');
}
