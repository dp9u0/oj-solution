/*
 * @lc app=leetcode.cn id=3545 lang=javascript
 *
 * [3545] 不同字符数量最多为 K 时的最少删除数
 */

// @lc code=start
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const freq = new Array(26).fill(0);
    for (const ch of s) freq[ch.charCodeAt(0) - 97]++;
    const counts = freq.filter(c => c > 0);
    const d = counts.length - k;
    if (d <= 0) return 0;
    counts.sort((a, b) => a - b);
    let del = 0;
    for (let i = 0; i < d; i++) del += counts[i];
    return del;
};
// @lc code=end

// TEST:
console.log(minDeletion("abc", 2)); // 1
console.log(minDeletion("aabb", 2)); // 0
console.log(minDeletion("yyyzz", 1)); // 2
console.log(minDeletion("a", 1)); // 0
console.log(minDeletion("abcde", 1)); // 4
console.log(minDeletion("aaabbbccc", 2)); // 3
console.log(minDeletion("abcdef", 6)); // 0
