/*
 * @lc app=leetcode.cn id=1844 lang=javascript
 *
 * [1844] 将所有数字用字符替换
 */

// @lc code=start
/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
  let result = '';
  for (let i = 0; i < s.length; i++) {
    if (i % 2 === 1) {
      result += String.fromCharCode(s.charCodeAt(i - 1) + Number(s[i]));
    } else {
      result += s[i];
    }
  }
  return result;
};
// @lc code=end

// TEST:
const assert = require('assert');

assert.strictEqual(replaceDigits("a1c1e1"), "abcdef");
assert.strictEqual(replaceDigits("a1b2c3d4e"), "abbdcfdhe");
assert.strictEqual(replaceDigits("a"), "a");
assert.strictEqual(replaceDigits("x0"), "xx");
assert.strictEqual(replaceDigits("a1c1e1g3"), "abcdefgj");

console.log('All local tests passed');
