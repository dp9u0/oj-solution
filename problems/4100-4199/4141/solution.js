/*
 * @lc app=leetcode.cn id=4141 lang=javascript
 *
 * [4141] 质数差的最长子序列 II
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestGoodSubsequence = function (nums) {
  const n = nums.length;
  const maxV = Math.max(...nums);

  // 埃氏筛：素性表（差值可为 0..maxV-1）
  const sieve = new Uint8Array(maxV + 1).fill(1);
  sieve[0] = 0;
  if (maxV >= 1) sieve[1] = 0;
  for (let p = 2; p * p <= maxV; p++) {
    if (!sieve[p]) continue;
    for (let m = p * p; m <= maxV; m += p) sieve[m] = 0;
  }

  // dp[i]: 以 i 结尾的最长好子序列
  const dp = new Array(n).fill(1);
  let best = 1;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (sieve[Math.abs(nums[i] - nums[j])] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
      }
    }
    if (dp[i] > best) best = dp[i];
  }
  return best;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-2
  strictEqual(longestGoodSubsequence([1, 4, 6, 10]), 3);
  strictEqual(longestGoodSubsequence([1, 4, 10, 9, 6]), 4);
  // 差值 0/1 均非质数
  strictEqual(longestGoodSubsequence([7, 7]), 1);
  strictEqual(longestGoodSubsequence([7, 8]), 1);
  // 差值 2 质数
  strictEqual(longestGoodSubsequence([7, 9]), 2);
  // 全相等
  strictEqual(longestGoodSubsequence([5, 5, 5, 5]), 1);
  // 大值：10^7 - 2 与 10^7 差 2
  strictEqual(longestGoodSubsequence([10000000, 9999998]), 2);

  // 穷举子序列交叉验证
  const brute = (nums) => {
    const isPrime = (x) => {
      if (x < 2) return false;
      for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
      return true;
    };
    const n = nums.length;
    let best = 1;
    for (let mask = 1; mask < (1 << n); mask++) {
      const picked = [];
      for (let i = 0; i < n; i++) if (mask & (1 << i)) picked.push(nums[i]);
      if (picked.length <= best) continue;
      let good = true;
      for (let k = 1; k < picked.length; k++) {
        if (!isPrime(Math.abs(picked[k] - picked[k - 1]))) {
          good = false;
          break;
        }
      }
      if (good) best = picked.length;
    }
    return best;
  };
  let seed = 61;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 200; round++) {
    const len = 2 + rand(11);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(1 + rand(30));
    strictEqual(longestGoodSubsequence(nums), brute(nums), `round ${round}: ${nums}`);
  }

  console.log('All local tests passed.');
}
