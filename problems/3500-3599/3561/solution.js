/*
 * @lc app=leetcode.cn id=3561 lang=javascript
 *
 * [3561] 移除相邻字符
 */

// @lc code=start
/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    const isAdjacent = (a, b) => {
        const diff = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
        return diff === 1 || diff === 25; // 25: cyclic 'a'/'z'
    };

    const stack = [];
    for (const ch of s) {
        if (stack.length > 0 && isAdjacent(stack[stack.length - 1], ch)) {
            stack.pop();
        } else {
            stack.push(ch);
        }
    }
    return stack.join('');
};
// @lc code=end

// TEST:
console.log(resultingString("abc") === "c"); // true
console.log(resultingString("adcb") === ""); // true
console.log(resultingString("zadb") === "db"); // true
console.log(resultingString("a") === "a"); // single char, unchanged
console.log(resultingString("az") === ""); // cyclic a/z pair
console.log(resultingString("aabb") === ""); // "aabb" -> "ab" -> ""
console.log(resultingString("zaa") === "a"); // remove "za", left "a"
