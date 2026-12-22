# [4149] 子数组极值比之和 III

## Description


```md
https://leetcode.cn/problems/sum-of-subarray-extremum-ratios-iii/description/
* algorithms
* Medium (54.48%)
* Dislikes: -
* Testcase Example:  '[2,2,5]\r'
给你一个整数数组 nums。
对于一个 子数组，记：
mn 为该子数组的 最小值。
mx 为该子数组的 最大值。
子数组的 极值比 定义为 mn / mx，其中除法结果 向下取整。例如，2 / 5 = 0，4 / 4 = 1。
返回 nums 的所有子数组的 极值比 之和。
子数组 是数组中一段连续且非空的元素序列。

示例 1：
输入： nums = [2,2,5]
输出： 4
解释：


子数组
元素
最小值
最大值
极值比


nums[0..0]
[2]
2
2
2 / 2 = 1


nums[0..1]
[2, 2]
2
2
2 / 2 = 1


nums[0..2]
[2, 2, 5]
2
5
2 / 5 = 0


nums[1..1]
[2]
2
2
2 / 2 = 1


nums[1..2]
[2, 5]
2
5
2 / 5 = 0


nums[2..2]
[5]
5
5
5 / 5 = 1


这 6 个子数组的极值比之和为 1 + 1 + 0 + 1 + 0 + 1 = 4。
示例 2：
输入： nums = [4,8]
输出： 2
解释：


子数组
元素
最小值
最大值
极值比


nums[0..0]
[4]
4
4
4 / 4 = 1


nums[0..1]
[4, 8]
4
8
4 / 8 = 0


nums[1..1]
[8]
8
8
8 / 8 = 1


这 3 个子数组的极值比之和为 1 + 0 + 1 = 2。
示例 3：
输入： nums = [1]
输出： 1
解释：
唯一的子数组是 [1]，其极值比为 1 / 1 = 1。因此，答案为 1。

提示：
1 <= nums.length <= 105
1 <= nums[i] <= 109
Hint 1: What are the possible values of the floor of the minimum divided by the maximum?
Hint 2: A subarray contributes to the answer only if all its elements are equal.
Hint 3: Partition the array into maximal runs of equal elements and calculate the number of subarrays within each run.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums`. For a subarray with minimum `mn` and maximum `mx`, its extremum ratio is `floor(mn / mx)`. Return the sum of extremum ratios over all subarrays.

**Examples:**

```
Input: nums = [2,2,5]  ->  4
Input: nums = [4,8]    ->  2
Input: nums = [1]      ->  1
```

**Constraints:** `1 <= nums.length <= 10^5`, `1 <= nums[i] <= 10^9`

---

## Approach

`mn ≤ mx` 恒成立 → `mn/mx ≤ 1` → 向下取整非零当且仅当 `mn == mx`（此时恰为 1），即子数组**所有元素相等**。把数组切成极大等值段，每段贡献 `len·(len+1)/2` 个子数组（段内任取皆全等）。

- 时间复杂度：O(n)。
- 空间复杂度：O(1)。
