/*
 * @lc app=leetcode.cn id=3732 lang=javascript
 *
 * [3732] 一次替换后的三元素最大乘积
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
  const LIMIT = 100000;
  let max1 = -Infinity, max2 = -Infinity;
  let min1 = Infinity, min2 = Infinity;
  for (const x of nums) {
    if (x > max1) { max2 = max1; max1 = x; } else if (x > max2) { max2 = x; }
    if (x < min1) { min2 = min1; min1 = x; } else if (x < min2) { min2 = x; }
  }
  return Math.max(
    LIMIT * Math.max(max1 * max2, min1 * min2),
    -LIMIT * (min1 * max1),
  );
};
// @lc code=end

// TEST:
console.log(maxProduct([-5, 7, 0])); // 3500000
console.log(maxProduct([-4, -2, -1, -3])); // 1200000
console.log(maxProduct([0, 10, 0])); // 0
console.log(maxProduct([-5, 3, 7])); // 3500000 (-10^5 * -5 * 7)
console.log(maxProduct([1, 2, 3])); // 600000 (10^5 * 2 * 3)
console.log(maxProduct([-100000, 100000, 100000])); // 10000000000000 (10^5 * 10^5 * 10^5)
console.log(maxProduct([-3, -2, -1])); // 600000 (10^5 * -3 * -2)
