/*
 * @lc app=leetcode.cn id=1961 lang=javascript
 *
 * [1961] 检查字符串是否为数组前缀
 */

// @lc code=start
/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let pos = 0;
    for (const word of words) {
        for (let i = 0; i < word.length; i++) {
            if (pos >= s.length || s[pos] !== word[i]) return false;
            pos++;
        }
        if (pos === s.length) return true;
    }
    return false;
};
// @lc code=end

// TEST:
console.log(isPrefixString("iloveleetcode", ["i","love","leetcode","apples"]));   // true
console.log(isPrefixString("iloveleetcode", ["apples","i","love","leetcode"]));   // false
console.log(isPrefixString("a", ["a", "b", "c"]));                                // true
console.log(isPrefixString("ab", ["a", "b", "c"]));                               // true
console.log(isPrefixString("abc", ["a", "bc"]));                                  // true
console.log(isPrefixString("abcd", ["a", "abc"]));                                // false
console.log(isPrefixString("abc", ["abc"]));                                      // true
console.log(isPrefixString("ab", ["abc"]));                                       // false
console.log(isPrefixString("ab", ["ab", "cd"]));                                  // true
console.log(isPrefixString("abcd", ["abc", "d"]));                                // true
