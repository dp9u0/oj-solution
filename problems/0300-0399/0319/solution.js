/*
 * @lc app=leetcode.cn id=319 lang=javascript
 *
 * [319] 灯泡开关
 */

// @lc code=start
/**
 * 灯泡 i 在第 k 轮被切换 <=> k 整除 i，切换次数 = i 的约数个数。
 * 约数成对 (d, i/d) 出现，仅当 i 为完全平方数时约数个数为奇数，最终亮着。
 * 答案 = <= n 的完全平方数个数 = floor(sqrt(n))。
 * @param {number} n
 * @return {number}
 */
var bulbSwitch = function(n) {
    return Math.floor(Math.sqrt(n));
};
// @lc code=end

// TEST:
console.log(bulbSwitch(3) === 1);          // 示例 1
console.log(bulbSwitch(0) === 0);          // 示例 2
console.log(bulbSwitch(1) === 1);          // 示例 3
console.log(bulbSwitch(4) === 2);          // 1, 4
console.log(bulbSwitch(10) === 3);         // 1, 4, 9
console.log(bulbSwitch(8) === 2);          // 1, 4
console.log(bulbSwitch(999999999) === 31622); // 最大量级
console.log(bulbSwitch(1000000000) === 31622); // 上界
