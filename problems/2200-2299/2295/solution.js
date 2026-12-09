/*
 * @lc app=leetcode.cn id=2295 lang=javascript
 *
 * [2295] 替换数组中的元素
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
  const pos = new Map();
  for (let i = 0; i < nums.length; i++) pos.set(nums[i], i);

  for (const [oldVal, newVal] of operations) {
    const i = pos.get(oldVal);
    nums[i] = newVal;
    pos.set(newVal, i);
    pos.delete(oldVal);
  }
  return nums;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { deepStrictEqual } = require('assert');

  deepStrictEqual(arrayChange([1, 2, 4, 6], [[1, 3], [4, 7], [6, 1]]), [3, 2, 7, 1], 'example1');
  deepStrictEqual(arrayChange([1, 2], [[1, 3], [2, 1], [3, 2]]), [2, 1], 'example2');
  deepStrictEqual(arrayChange([5], [[5, 9]]), [9], 'single element');
  deepStrictEqual(arrayChange([1, 2, 3], []), [1, 2, 3], 'no operations');
  deepStrictEqual(arrayChange([10, 20, 30, 40], [[10, 99], [30, 100], [99, 7]]), [7, 20, 100, 40], 'chained replacement');
  deepStrictEqual(arrayChange([1000000, 1], [[1, 500], [1000000, 2]]), [2, 500], 'large values');

  console.log('All local tests passed.');
}
