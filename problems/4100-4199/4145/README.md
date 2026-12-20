# [4145] 统计恰好两端等值子数组数目

## Description


```md
https://leetcode.cn/problems/count-subarrays-with-exactly-two-equal-endpoints/description/
* algorithms
* Medium (53.35%)
* Dislikes: -
* Testcase Example:  '[1,2,1,2,1]'
给你一个整数数组 nums。
如果一个 子数组 的第一个元素和最后一个元素 相等，且该值在子数组中 恰好出现两次，则称该子数组为 有效的。
返回 nums 中 有效子数组 的数量。
子数组 是数组中连续且 非空 的元素序列。

示例 1：
输入： nums = [1,2,1,2,1]
输出： 3
解释：
子数组 nums[0..2] = [1, 2, 1]，nums[1..3] = [2, 1, 2]，以及 nums[2..4] = [1, 2, 1] 是有效子数组。
示例 2：
输入： nums = [2,2,2]
输出： 2
解释：
子数组 nums[0..1] = [2, 2] 以及 nums[1..2] = [2, 2] 是有效子数组。
示例 3：
输入： nums = [1,2,3]
输出： 0
解释：
不存在有效子数组。

提示：
1 <= nums.length <= 105
1 <= nums[i] <= 109

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums`.

A subarray is **valid** if its first and last elements are equal AND that value appears **exactly twice** within the subarray.

Return the number of valid subarrays.

**Examples:**

```
Input: nums = [1,2,1,2,1]  ->  3
Input: nums = [2,2,2]      ->  2
Input: nums = [1,2,3]      ->  0
```

**Constraints:** `1 <= nums.length <= 10^5`, `1 <= nums[i] <= 10^9`

---

## Approach

对值 v 出现位置 `p1 < p2 < ... < pm`：子数组 `[pA, pB]`（A < B）有效 ⟺ v 在其中恰好出现两次 ⟺ A、B 是**相邻**出现位置（非相邻则中间必含同值，出现次数 ≥ 3）。因此每个值贡献 `m - 1` 个有效子数组，答案 = `Σ(m_v - 1)`。一遍扫描，边计数边累加 `count - 1`。

- 时间复杂度：O(n)。
- 空间复杂度：O(n)。
