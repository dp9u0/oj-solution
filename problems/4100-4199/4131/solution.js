/*
 * @lc app=leetcode.cn id=4131 lang=javascript
 *
 * [4131] 解密消息
 */

// @lc code=start
/**
 * @param {string} s
 * @return {string}
 */
var decryptMessage = function (s) {
  return s
    .split(' ')
    .map((token) => {
      const hashIdx = token.indexOf('#');
      const key = parseInt(token.slice(hashIdx + 1), 10) % 26;
      let out = '';
      for (const ch of token.slice(0, hashIdx)) {
        const idx = ch.charCodeAt(0) - 97;
        out += String.fromCharCode(97 + ((idx - key) % 26 + 26) % 26);
      }
      return out;
    })
    .join(' ');
};
// @lc code=end

// TEST:
if (require.main === module) {
  const { strictEqual } = require('assert');

  // 示例 1-2
  strictEqual(decryptMessage('abc#1'), 'zab');
  strictEqual(decryptMessage('az#2 bcd#27'), 'yx abc');
  // 密钥为 26 的倍数：不变
  strictEqual(decryptMessage('xyz#26 zzz#52'), 'xyz zzz');
  // 大密钥 1e9：1e9 % 26 = 12，'a' 前移 12 位 -> 'o'
  strictEqual(decryptMessage('a#1000000000'), 'o');
  // 单字母 + 多 token 顺序保持
  strictEqual(decryptMessage('b#1 m#2 q#3'), 'a k n');

  console.log('All local tests passed.');
}
