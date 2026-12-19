# [2104] 子数组范围和

## Description


```md
https://leetcode.cn/problems/sum-of-subarray-ranges/description/
* algorithms
* Medium (64.03%)
* Likes:    350
* Dislikes: -
* Testcase Example:  '[1,2,3]'
给你一个整数数组 nums 。nums 中，子数组的 范围 是子数组中最大元素和最小元素的差值。
返回 nums 中 所有 子数组范围的 和 。
子数组是数组中一个连续 非空 的元素序列。

示例 1：
输入：nums = [1,2,3]
输出：4
解释：nums 的 6 个子数组如下所示：
[1]，范围 = 最大 - 最小 = 1 - 1 = 0
[2]，范围 = 2 - 2 = 0
[3]，范围 = 3 - 3 = 0
[1,2]，范围 = 2 - 1 = 1
[2,3]，范围 = 3 - 2 = 1
[1,2,3]，范围 = 3 - 1 = 2
所有范围的和是 0 + 0 + 0 + 1 + 1 + 2 = 4
示例 2：
输入：nums = [1,3,3]
输出：4
解释：nums 的 6 个子数组如下所示：
[1]，范围 = 最大 - 最小 = 1 - 1 = 0
[3]，范围 = 3 - 3 = 0
[3]，范围 = 3 - 3 = 0
[1,3]，范围 = 3 - 1 = 2
[3,3]，范围 = 3 - 3 = 0
[1,3,3]，范围 = 3 - 1 = 2
所有范围的和是 0 + 0 + 0 + 2 + 0 + 2 = 4
示例 3：
输入：nums = [4,-2,-3,4,1]
输出：59
解释：nums 中所有子数组范围的和是 59

提示：
1 <= nums.length <= 1000
-109 <= nums[i] <= 109

进阶：你可以设计一种时间复杂度为 O(n) 的解决方案吗？
Hint 1: Can you get the max/min of a certain subarray by using the max/min of a smaller subarray within it?
Hint 2: Notice that the max of the subarray from index i to j is equal to max of (max of the subarray from index i to j-1) and nums[j].

```

## Description (English)

You are given an integer array `nums`. The **range** of a subarray of `nums` is the difference between the largest and smallest element in the subarray.

Return the **sum of all subarray ranges** of `nums`.

A subarray is a contiguous non-empty sequence of elements within an array.

Example 1:
Input: nums = [1,2,3]
Output: 4
Explanation: The 6 subarrays of nums are the following:
[1], range = largest - smallest = 1 - 1 = 0
[2], range = 2 - 2 = 0
[3], range = 3 - 3 = 0
[1,2], range = 2 - 1 = 1
[2,3], range = 3 - 2 = 1
[1,2,3], range = 3 - 1 = 2
So the sum of all ranges is 0 + 0 + 0 + 1 + 1 + 2 = 4.

Example 2:
Input: nums = [1,3,3]
Output: 4
Explanation: The 6 subarrays of nums are the following:
[1], range = largest - smallest = 1 - 1 = 0
[3], range = 3 - 3 = 0
[3], range = 3 - 3 = 0
[1,3], range = 3 - 1 = 2
[3,3], range = 3 - 3 = 0
[1,3,3], range = 3 - 1 = 2
So the sum of all ranges is 0 + 0 + 0 + 2 + 0 + 2 = 4.

Example 3:
Input: nums = [4,-2,-3,4,1]
Output: 59
Explanation: The sum of all subarray ranges of nums is 59.

Constraints:
1 <= nums.length <= 1000
-10^9 <= nums[i] <= 10^9

Follow-up: Could you find a solution with O(n) time complexity?

## 思路

**贡献法 + 单调栈，O(n)**。

所有子数组范围之和 = 所有子数组最大值之和 - 所有子数组最小值之和。分别用单调栈求每个元素作为「子数组最大值」和「子数组最小值」时的贡献。

对最大值：以 nums[i] 为最大值的子数组个数为 `(i - left) * (right - i)`，其中 `left` 是左边第一个 **严格大于** nums[i] 的下标，`right` 是右边第一个 **大于等于** nums[i] 的下标。一侧取严格、另一侧取非严格，保证重复元素（相同最大值）只被归属给其中一个位置，不重不漏。

- 单调栈从栈底到栈顶单调递减；遍历时若当前元素 >= 栈顶，弹出栈顶并结算其贡献。
- 右边界就是当前下标 i，左边界是弹出后新的栈顶（-1 表示无）。

最小值对称处理：`left` 是第一个严格小于的下标，`right` 是第一个小于等于的下标，比较方向取反。

注意数量级：n ≤ 1000，子数组总数约 5×10^5，元素绝对值 ≤ 10^9，总和约 5×10^14，在 JS Number 安全整数范围内。

## Solution

[SourceCode](./solution.js)
