/*
 * @lc app=leetcode.cn id=4149 lang=javascript
 *
 * [4149] 子数组极值比之和 III
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var extremumRatioSum = function (nums) {
  // mn <= mx 恒成立：floor(mn/mx) 非零 <=> 全等子数组（恰为 1）
  let total = 0;
  let runLen = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) runLen++;
    else runLen = 1;
    total += runLen; // 以 i 结尾的全等子数组个数
  }
  return total;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(extremumRatioSum([2, 2, 5]), 4);
  strictEqual(extremumRatioSum([4, 8]), 2);
  strictEqual(extremumRatioSum([1]), 1);
  // 全部相等
  strictEqual(extremumRatioSum([3, 3, 3, 3]), 10);
  // 全部不同
  strictEqual(extremumRatioSum([1, 2, 3, 4]), 4);
  // 大数组全等：5e10 < 2^53，Number 精确
  const big = new Array(100000).fill(9);
  strictEqual(extremumRatioSum(big), 5000050000);

  // 暴力：逐子数组 floor(mn/mx)
  const brute = (nums) => {
    let total = 0;
    for (let l = 0; l < nums.length; l++) {
      let mn = Infinity;
      let mx = -Infinity;
      for (let r = l; r < nums.length; r++) {
        mn = Math.min(mn, nums[r]);
        mx = Math.max(mx, nums[r]);
        total += Math.floor(mn / mx);
      }
    }
    return total;
  };
  let seed = 121;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 200; round++) {
    const len = 1 + rand(50);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(1 + rand(20));
    strictEqual(extremumRatioSum(nums), brute(nums), `round ${round}: ${nums}`);
  }

  console.log('All local tests passed.');
}
