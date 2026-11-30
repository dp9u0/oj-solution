/*
 * @lc app=leetcode.cn id=101239 lang=javascript
 *
 * [101239] 找出镜像例外
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var findMirrorException = function (nums) {
  const valueSet = new Set(nums);
  for (const num of valueSet) {
    if (!valueSet.has(reverseDigits(num))) {
      return num;
    }
  }
  return -1;
};

const reverseDigits = (num) => {
  let x = num;
  let reversed = 0;
  while (x > 0) {
    reversed = reversed * 10 + (x % 10);
    x = Math.floor(x / 10);
  }
  return reversed;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { deepStrictEqual, strictEqual } = require('assert');

  // 示例 1：18 的反转 81 不在数组中
  strictEqual(findMirrorException([19, 18, 18, 18, 91]), 18);
  // 示例 2：单个回文数，无镜像例外
  strictEqual(findMirrorException([7]), -1);
  // 全部互为镜像（13/31, 12/21）
  strictEqual(findMirrorException([13, 31, 12, 21]), -1);
  // 反转后前导零被忽略：10 -> 1 不在数组中
  strictEqual(findMirrorException([10, 5]), 10);
  // 100 -> 001 -> 1 在数组中，5 -> 5 在数组中
  strictEqual(findMirrorException([100, 1, 5]), -1);
  // 唯一例外值出现多次（45 的反转 54 在数组中，18 的反转 81 不在）
  strictEqual(findMirrorException([18, 18, 45, 45, 54]), 18);

  console.log('All local tests passed.');
  deepStrictEqual(1, 1);
}
