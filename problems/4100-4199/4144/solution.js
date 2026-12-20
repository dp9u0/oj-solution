/*
 * @lc app=leetcode.cn id=4144 lang=javascript
 *
 * [4144] 子数组极值比之和 I
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var extremumRatioSum = function (nums) {
  const n = nums.length;
  let total = 0;
  for (let l = 0; l < n; l++) {
    let mx = nums[l];
    let mn = nums[l];
    for (let r = l; r < n; r++) {
      if (nums[r] > mx) mx = nums[r];
      if (nums[r] < mn) mn = nums[r];
      total += mx / mn;
    }
  }
  return total;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const assert = require('assert');
  const { deepStrictEqual } = assert;
  const close = (a, b) => Math.abs(a - b) < 1e-9;

  // 示例 1-3
  assert.ok(close(extremumRatioSum([1, 3, 2]), 10.5));
  assert.ok(close(extremumRatioSum([3, 7]), 1 + 7 / 3 + 1));
  assert.ok(close(extremumRatioSum([6, 6, 6, 6, 6]), 15));
  // 单元素
  assert.ok(close(extremumRatioSum([9]), 1));
  // 递减数组
  assert.ok(close(extremumRatioSum([4, 2, 1]), 1 + 2 + 4 + 1 + 2 + 1));

  // 每个子数组独立重算极值的暴力交叉验证
  const brute = (nums) => {
    let total = 0;
    for (let l = 0; l < nums.length; l++) {
      for (let r = l; r < nums.length; r++) {
        let mx = -Infinity;
        let mn = Infinity;
        for (let t = l; t <= r; t++) {
          mx = Math.max(mx, nums[t]);
          mn = Math.min(mn, nums[t]);
        }
        total += mx / mn;
      }
    }
    return total;
  };
  let seed = 81;
  const rand = (max) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % max;
  };
  for (let round = 0; round < 100; round++) {
    const len = 1 + rand(40);
    const nums = [];
    for (let i = 0; i < len; i++) nums.push(1 + rand(100));
    assert.ok(close(extremumRatioSum(nums), brute(nums)), `round ${round}: len=${len}`);
  }
  deepStrictEqual(1, 1);

  console.log('All local tests passed.');
}
