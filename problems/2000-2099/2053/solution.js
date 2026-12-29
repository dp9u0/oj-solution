/*
 * @lc app=leetcode.cn id=2053 lang=javascript
 *
 * [2053] 数组中第 K 个独一无二的字符串
 */

// @lc code=start
/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function (arr, k) {
  const count = new Map();
  for (const s of arr) count.set(s, (count.get(s) || 0) + 1);
  let seen = 0;
  for (const s of arr) {
    if (count.get(s) === 1 && ++seen === k) return s;
  }
  return '';
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  strictEqual(kthDistinct(['d', 'b', 'c', 'b', 'c', 'a'], 2), 'a');
  strictEqual(kthDistinct(['aaa', 'aa', 'a'], 1), 'aaa');
  strictEqual(kthDistinct(['a', 'b', 'a'], 3), '');
  // k 超过独一字符串数
  strictEqual(kthDistinct(['x'], 1), 'x');
  strictEqual(kthDistinct(['x', 'x'], 1), '');
  // 重复元素穿插
  strictEqual(kthDistinct(['ab', 'cd', 'ab', 'ef'], 2), 'ef');

  console.log('All local tests passed.');
}
