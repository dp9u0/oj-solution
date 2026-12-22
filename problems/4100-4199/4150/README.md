# [4150] 统计好数组的数目

## Description


```md
https://leetcode.cn/problems/count-good-arrays/description/
* algorithms
* Medium (58.14%)
* Likes:    1
* Dislikes: -
* Testcase Example:  '[1,100,3]'
给你一个长度为 n 的整数数组 nums。
将 每个 nums[i] 替换为区间 [1, nums[i]]（含两端）内的任意整数。
如果一个数组中任意一对 相邻 元素的 绝对差 都 至多 为 1，则称该数组为 好数组。长度为 1 的数组一定是好数组。
返回可以得到的 不同 好数组的数目。
由于答案可能很大，请返回答案对 109 + 7 取模 的结果。

示例 1：
输入： nums = [1,100,3]
输出： 5
解释：
好数组有 [1, 1, 1]、[1, 1, 2]、[1, 2, 1]、[1, 2, 2] 和 [1, 2, 3]。因此，答案为 5。
示例 2：
输入： nums = [100,1,2]
输出： 4
解释：
好数组有 [1, 1, 1]、[1, 1, 2]、[2, 1, 1] 和 [2, 1, 2]。因此，答案为 4。
示例 3：
输入： nums = [2,100,2]
输出： 9
解释：
好数组有 [1, 1, 1]、[1, 1, 2]、[1, 2, 1]、[1, 2, 2]、[2, 1, 1]、[2, 1, 2]、[2, 2, 1]、[2, 2, 2] 和 [2, 3, 2]。因此，答案为 9。

提示：
1 <= n == nums.length <= 105
1 <= nums[i] <= 100
Hint 1: Use dynamic programming to count valid prefixes.
Hint 2: Let dp[i][v] denote the number of valid arrays for the first i positions whose last element is v.
Hint 3: For each possible value of the current element, consider only the previous values v - 1, v, and v + 1.
Hint 4: Only the previous row of the dynamic programming table is needed to compute the current row.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums` of length `n`. Replace each `nums[i]` with any integer in `[1, nums[i]]`. An array is **good** if every pair of adjacent elements differs by at most 1 in absolute value. Return the number of distinct good arrays, modulo `10^9 + 7`.

**Examples:**

```
Input: nums = [1,100,3]  ->  5
Input: nums = [100,1,2]  ->  4
Input: nums = [2,100,2]  ->  9
```

**Constraints:** `1 <= n <= 10^5`, `1 <= nums[i] <= 100`

---

## Approach

**DP（按值域）**：`dp[u]` = 处理完前缀后以值 `u` 结尾的好数组数。值域 ≤ 100，转移 `new_dp[u] = dp[u-1] + dp[u] + dp[u+1]`（仅 `u ≤ nums[i]` 有值，超出上界的旧值自然清零）。步 0：`dp[v] = 1`（`v ∈ [1, nums[0]]`）。答案为末步所有 `dp` 之和。

- 时间复杂度：O(100·n)。
- 空间复杂度：O(100)。
