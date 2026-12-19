/*
 * @lc app=leetcode.cn id=2104 lang=javascript
 *
 * [2104] 子数组范围和
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {
  return sumOfExtremes(nums, true) - sumOfExtremes(nums, false);
};

// 用单调栈统计「每个元素作为所有子数组最大值/最小值」的贡献之和。
// isMax 为 true 时统计最大值贡献，否则统计最小值贡献。
// 一侧取严格比较、一侧取非严格比较，保证重复元素不重不漏。
function sumOfExtremes(nums, isMax) {
  const n = nums.length;
  const stack = [];
  let sum = 0;
  // 弹出条件：当前元素 i「接管」栈顶 mid 的最大/最小地位
  const popCondition = isMax
    ? (cur, top) => cur >= top
    : (cur, top) => cur <= top;
  for (let i = 0; i <= n; i++) {
    while (
      stack.length &&
      (i === n || popCondition(nums[i], nums[stack[stack.length - 1]]))
    ) {
      const mid = stack.pop();
      const left = stack.length ? stack[stack.length - 1] : -1;
      sum += nums[mid] * (mid - left) * (i - mid);
    }
    stack.push(i);
  }
  return sum;
}
// @lc code=end

// TEST:
console.log(subArrayRanges([1, 2, 3]) === 4);
console.log(subArrayRanges([1, 3, 3]) === 4);
console.log(subArrayRanges([4, -2, -3, 4, 1]) === 59);
console.log(subArrayRanges([1]) === 0);
console.log(subArrayRanges([2, 2, 2, 2]) === 0);
console.log(subArrayRanges([-5, -1, -3]) === 10);
