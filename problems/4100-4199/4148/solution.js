/*
 * @lc app=leetcode.cn id=4148 lang=javascript
 *
 * [4148] 字符总分
 */

// @lc code=start
/**
 * @param {string} word
 * @param {string} chars
 * @param {number[]} limits
 * @return {number}
 */
var calculateScore = function (word, chars, limits) {
  const freq = new Array(26).fill(0);
  for (const ch of word) freq[ch.charCodeAt(0) - 97]++;
  let total = 0;
  for (let i = 0; i < chars.length; i++) {
    const f = freq[chars.charCodeAt(i) - 97];
    total += Math.min(f, limits[i]);
  }
  return total;
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-3
  strictEqual(calculateScore('aabbc', 'abc', [2, 1, 3]), 4);
  strictEqual(calculateScore('aba', 'abc', [1, 2, 5]), 2);
  strictEqual(calculateScore('leetcode', 'etc', [2, 1, 2]), 4);
  // chars 中字符在 word 中不出现
  strictEqual(calculateScore('abc', 'xyz', [1, 1, 1]), 0);
  // word 全部计入
  strictEqual(calculateScore('aaa', 'a', [10]), 3);
  // word 中不在 chars 里的字符不得分
  strictEqual(calculateScore('xyzza', 'a', [5]), 1);

  console.log('All local tests passed.');
}
