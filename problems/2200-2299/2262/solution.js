/*
 * @lc app=leetcode.cn id=2262 lang=javascript
 *
 * [2262] 字符串的总引力
 */

// @lc code=start
/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function(s) {
  const last = new Array(26).fill(-1);
  let total = 0;
  let f = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    f += i - last[c];
    last[c] = i;
    total += f;
  }
  return total;
};
// @lc code=end

// TEST:
console.log(appealSum('abbca'));  // 28
console.log(appealSum('code'));   // 20
console.log(appealSum('a'));      // 1
console.log(appealSum('aaaa'));   // 10
console.log(appealSum('abcabc')); // 46
