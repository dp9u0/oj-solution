/*
 * @lc app=leetcode.cn id=3500 lang=javascript
 *
 * [3500] 将数组分割为子数组的最小代价
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
  const n = nums.length;
  // prefixNums[j]: nums[0..j-1] 之和; costPrefix[j]: cost[0..j-1] 之和
  const prefixNums = new Array(n + 1).fill(0);
  const costPrefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    prefixNums[i + 1] = prefixNums[i] + nums[i];
    costPrefix[i + 1] = costPrefix[i] + cost[i];
  }

  // dp[i]: 划分后缀 nums[i..n-1]，第一段序号记为 1 时的最小总代价
  const dp = new Array(n + 1).fill(0); // dp[n] = 0
  for (let i = n - 1; i >= 0; i--) {
    let best = Infinity;
    for (let j = i + 1; j <= n; j++) {
      // 第一段 nums[i..j-1]；剩余段序号整体 +1，总代价增加 k * 后缀 cost 和
      const candidate =
        dp[j] +
        (prefixNums[j] + k) * (costPrefix[j] - costPrefix[i]) +
        k * (costPrefix[n] - costPrefix[j]);
      if (candidate < best) best = candidate;
    }
    dp[i] = best;
  }
  return dp[0];
};
// @lc code=end

// TEST:
const assert = (actual, expected) => {
  const ok = actual === expected;
  console.log(`${ok ? 'PASS' : 'FAIL'}: got ${actual}, expected ${expected}`);
  if (!ok) process.exitCode = 1;
};

assert(minimumCost([3, 1, 4], [4, 6, 6], 1), 110);
assert(minimumCost([4, 8, 5, 1, 14, 2, 2, 12, 1], [7, 2, 8, 4, 2, 2, 1, 1, 2], 7), 985);
assert(minimumCost([5], [3], 1), (5 + 1) * 3); // 单元素，单段
assert(minimumCost([1, 1], [1, 1], 1000), 2004); // k 很大时整段更优: (1+1+1000)*2 = 2004 < 1001+2002
assert(minimumCost([1000, 1000, 1000], [1000, 1000, 1000], 1000), 11000000); // 最优拆分 [1000,1000]|[1000]: (3000)*2000 + (5000)*1000
