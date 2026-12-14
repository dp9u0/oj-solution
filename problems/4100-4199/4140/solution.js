/*
 * @lc app=leetcode.cn id=4140 lang=javascript
 *
 * [4140] 统计数位和相等且满足下标间距的数对
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number} d
 * @return {number}
 */
var countPairs = function (nums, d) {
  const digitSum = (x) => {
    let s = 0;
    while (x > 0) {
      s += x % 10;
      x = Math.floor(x / 10);
    }
    return s;
  };

  const freq = new Map();
  let ans = 0;
  for (let j = 0; j < nums.length; j++) {
    if (j >= d) {
      const ds = digitSum(nums[j - d]);
      freq.set(ds, (freq.get(ds) || 0) + 1);
    }
    const cur = digitSum(nums[j]);
    ans += freq.get(cur) || 0;
  }
  return ans;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(countPairs([12, 21, 30, 3], 1), 6);
  strictEqual(countPairs([13, 23, 5, 31], 2), 1);
  strictEqual(countPairs([5], 1), 0);
  // d = n：不可能有 j-i >= n
  strictEqual(countPairs([1, 2, 3], 3), 0);
  // 大数数位和：1e9 -> 1，999999999 -> 81
  strictEqual(countPairs([1000000000, 999999999, 1], 2), 1);

  // 与 O(n^2) 暴力交叉验证
  const brute = (nums, d) => {
    const ds = (x) => {
      let s = 0;
      while (x > 0) { s += x % 10; x = Math.floor(x / 10); }
      return s;
    };
    let count = 0;
    for (let i = 0; i < nums.length; i++) {
      for (let j = i + d; j < nums.length; j++) {
        if (ds(nums[i]) === ds(nums[j])) count++;
      }
    }
    return count;
  };
  let seed = 51;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 200; round++) {
    const len = 1 + rand(30);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(1 + rand(1000000000));
    const d = 1 + rand(len);
    strictEqual(countPairs(nums, d), brute(nums, d), `round ${round}: d=${d} nums=${nums}`);
  }

  console.log('All local tests passed.');
}
