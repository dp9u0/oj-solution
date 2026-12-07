/*
 * @lc app=leetcode.cn id=2256 lang=javascript
 *
 * [2256] 最小平均差
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
  const n = nums.length;
  let total = 0;
  for (const num of nums) total += num;

  let prefixSum = 0;
  let minDiff = Infinity;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    prefixSum += nums[i];
    const prefixAvg = Math.floor(prefixSum / (i + 1));
    const suffixCount = n - i - 1;
    const suffixAvg = suffixCount === 0 ? 0 : Math.floor((total - prefixSum) / suffixCount);
    const diff = Math.abs(prefixAvg - suffixAvg);
    if (diff < minDiff) {
      minDiff = diff;
      ans = i;
    }
  }
  return ans;
};
// @lc code=end

// TEST:
console.log(minimumAverageDifference([2, 5, 3, 9, 5, 3])); // 3
console.log(minimumAverageDifference([0])); // 0
console.log(minimumAverageDifference([1, 2, 3, 4, 5])); // 0
console.log(minimumAverageDifference([4, 2, 0])); // 2
console.log(minimumAverageDifference([100000, 0, 100000])); // 0
console.log(minimumAverageDifference([5, 4, 3, 2, 1])); // 1
console.log(minimumAverageDifference([0, 0, 0, 0])); // 0
