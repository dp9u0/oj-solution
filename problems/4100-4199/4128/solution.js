/*
 * @lc app=leetcode.cn id=4128 lang=javascript
 *
 * [4128] 查询子数组加权和
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var rangeWeightedSum = function (nums, queries) {
  const n = nums.length;
  const bit1 = new Array(n + 1).fill(0); // nums[j]
  const bit2 = new Array(n + 1).fill(0); // (j + 1) * nums[j]

  const add = (i, delta1, delta2) => {
    for (let x = i + 1; x <= n; x += x & -x) {
      bit1[x] += delta1;
      bit2[x] += delta2;
    }
  };
  // 返回下标 0..i 的两棵树前缀和（i = -1 时为 [0, 0]）
  const prefix = (i) => {
    let s1 = 0;
    let s2 = 0;
    for (let x = i + 1; x > 0; x -= x & -x) {
      s1 += bit1[x];
      s2 += bit2[x];
    }
    return [s1, s2];
  };

  for (let i = 0; i < n; i++) add(i, nums[i], (i + 1) * nums[i]);

  const current = nums.slice();
  const answers = [];
  for (const [type, a, b] of queries) {
    if (type === 1) {
      const delta = b - current[a];
      if (delta !== 0) add(a, delta, (a + 1) * delta);
      current[a] = b;
    } else {
      const [s1r, s2r] = prefix(b);
      const [s1l, s2l] = prefix(a - 1);
      const sum1 = s1r - s1l;
      const sum2 = s2r - s2l;
      answers.push(sum2 - a * sum1);
    }
  }
  return answers;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { deepStrictEqual } = require('assert');

  // 示例 1-3
  deepStrictEqual(rangeWeightedSum([1, 2, 3, 4, 5], [[2, 0, 2], [1, 2, 6], [2, 1, 3], [2, 3, 4]]), [14, 26, 14]);
  deepStrictEqual(rangeWeightedSum([10, 20], [[1, 0, 5], [1, 1, 15]]), []);
  deepStrictEqual(rangeWeightedSum([2, 3, 3, 6], [[2, 0, 3], [2, 3, 3], [1, 3, 4], [2, 0, 3], [2, 1, 3]]), [41, 6, 33, 21]);
  // 单元素：查询与更新
  deepStrictEqual(rangeWeightedSum([7], [[2, 0, 0], [1, 0, 9], [2, 0, 0]]), [7, 9]);
  // 更新为相同值（delta = 0）：1*5 + 2*6 = 17
  deepStrictEqual(rangeWeightedSum([5, 6], [[1, 0, 5], [2, 0, 1]]), [17]);

  // 与暴力实现交叉验证（确定性伪随机数据）
  const brute = (nums, queries) => {
    const current = nums.slice();
    const out = [];
    for (const [type, a, b] of queries) {
      if (type === 1) {
        current[a] = b;
      } else {
        let sum = 0;
        for (let j = a; j <= b; j++) sum += (j - a + 1) * current[j];
        out.push(sum);
      }
    }
    return out;
  };
  let seed = 42;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 20; round++) {
    const len = 1 + rand(30);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(1 + rand(100000));
    const queries = [];
    for (let q = 0; q < 40; q++) {
      if (rand(2) === 0) {
        queries.push([1, rand(len), 1 + rand(100000)]);
      } else {
        const l = rand(len);
        queries.push([2, l, l + rand(len - l)]);
      }
    }
    deepStrictEqual(rangeWeightedSum(nums, queries), brute(nums, queries), `round ${round}`);
  }

  console.log('All local tests passed.');
}
