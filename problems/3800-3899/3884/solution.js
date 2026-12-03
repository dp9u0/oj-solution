/*
 * @lc app=leetcode.cn id=3884 lang=javascript
 *
 * [3884] 双端字符匹配
 */

// @lc code=start
/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    const n = s.length;
    for (let i = 0; i <= n - 1 - i; i++) {
        if (s[i] === s[n - 1 - i]) {
            return i;
        }
    }
    return -1;
};
// @lc code=end

// TEST:
console.log(firstMatchingIndex("abcacbd")); // 1
console.log(firstMatchingIndex("abc")); // 1
console.log(firstMatchingIndex("abcdab")); // -1
console.log(firstMatchingIndex("a")); // 0
console.log(firstMatchingIndex("ab")); // -1
console.log(firstMatchingIndex("aa")); // 0
