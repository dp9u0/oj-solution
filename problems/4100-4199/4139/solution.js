/*
 * @lc app=leetcode.cn id=4139 lang=javascript
 *
 * [4139] 质数差的最长子序列 I
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestGoodSubsequence = function (nums) {
  // 相邻下标差须为质数（最小 2）：上界 ceil(n/2)，隔一个取一个可达
  return (nums.length + 1) >> 1;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-2
  strictEqual(longestGoodSubsequence([5, 20, 11]), 2);
  strictEqual(longestGoodSubsequence([12, 5, 10, 13, 15, 6]), 3);
  // 最小长度：相邻差 1 非质数，不能全取
  strictEqual(longestGoodSubsequence([1, 2]), 1);
  strictEqual(longestGoodSubsequence([1, 2, 3]), 2);
  // 值无关：相同数组也成立
  strictEqual(longestGoodSubsequence([7, 7, 7, 7, 7]), 3);
  // n=100
  strictEqual(longestGoodSubsequence(new Array(100).fill(1)), 50);

  // 与质数间隔 DP 交叉验证
  const brute = (nums) => {
    const n = nums.length;
    const isPrime = (x) => {
      if (x < 2) return false;
      for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
      return true;
    };
    const dp = new Array(n).fill(1);
    let best = 1;
    for (let i = 0; i < n; i++) {
      for (let p = 2; p <= i; p++) {
        if (isPrime(p) && dp[i - p] + 1 > dp[i]) dp[i] = dp[i - p] + 1;
      }
      best = Math.max(best, dp[i]);
    }
    return best;
  };
  let seed = 41;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 200; round++) {
    const len = 2 + rand(60);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(1 + rand(100));
    strictEqual(longestGoodSubsequence(nums), brute(nums), `round ${round}: len=${len}`);
  }

  console.log('All local tests passed.');
}
