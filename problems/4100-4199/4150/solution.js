/*
 * @lc app=leetcode.cn id=4150 lang=javascript
 *
 * [4150] 统计好数组的数目
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var countGoodArrays = function (nums) {
  const MOD = 1000000007;
  const MAXV = 100;
  let dp = new Array(MAXV + 2).fill(0); // dp[u]: 以值 u 结尾的好前缀数（哨兵 0 / MAXV+1 恒 0）
  for (let v = 1; v <= nums[0]; v++) dp[v] = 1;

  for (let i = 1; i < nums.length; i++) {
    const nd = new Array(MAXV + 2).fill(0);
    const cap = nums[i];
    for (let u = 1; u <= cap; u++) {
      nd[u] = (dp[u - 1] + dp[u] + dp[u + 1]) % MOD;
    }
    dp = nd;
  }

  let ans = 0;
  for (let u = 1; u <= MAXV; u++) ans = (ans + dp[u]) % MOD;
  return ans;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');
  const MOD = 1000000007;

  // 示例 1-3
  strictEqual(countGoodArrays([1, 100, 3]), 5);
  strictEqual(countGoodArrays([100, 1, 2]), 4);
  strictEqual(countGoodArrays([2, 100, 2]), 9);
  // n = 1：答案为 nums[0]
  strictEqual(countGoodArrays([7]), 7);
  // 严格交错：值被迫唯一
  strictEqual(countGoodArrays([1, 1, 1]), 1);
  // 交错约束下 cap=2 的三位各有 2 种选择：2·1·2·1·2 = 8
  strictEqual(countGoodArrays([2, 1, 2, 1, 2]), 8);

  // 暴力：枚举全部取值组合
  const brute = (nums) => {
    let count = 0;
    const total = nums.reduce((p, c) => p * c, 1);
    for (let code = 0; code < total; code++) {
      let c = code;
      const arr = nums.map((cap) => {
        const v = (c % cap) + 1;
        c = Math.floor(c / cap);
        return v;
      });
      let good = true;
      for (let i = 1; i < arr.length; i++) {
        if (Math.abs(arr[i] - arr[i - 1]) > 1) { good = false; break; }
      }
      if (good) count++;
    }
    return count % MOD;
  };
  let seed = 131;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 200; round++) {
    const len = 1 + rand(7);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(1 + rand(4));
    strictEqual(countGoodArrays(nums), brute(nums), `round ${round}: ${nums}`);
  }

  console.log('All local tests passed.');
}
