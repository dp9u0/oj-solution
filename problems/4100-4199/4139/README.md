# [4139] 质数差的最长子序列 I

## Description


```md
https://leetcode.cn/problems/longest-subsequence-with-prime-differences-i/description/
* algorithms
* Easy (76.68%)
* Dislikes: -
* Testcase Example:  '[5,20,11]'
给你一个整数数组 nums。
如果 nums 的一个 子序列 中每一对 相邻 元素在原数组中的 下标 差值都是一个 质数 ，那么称它是一个好子序列。
换句话说，如果一个子序列是 [nums[i1], nums[i2], ..., nums[ik]]，其中 i1 < i2 < ... < ik，那么对于每个 2 <= j <= k，ij - ij-1 必须是质数。
仅包含单个元素的子序列总是被认为是好子序列。
返回 nums 的 最长好子序列 的长度。
注意：
子序列 是指从另一个数组中删除一些或不删除元素，且不改变其余元素顺序而衍生出来的数组。
质数 是指大于 1 的自然数，且只有 1 和它自身两个因数。

示例 1：
输入： nums = [5,20,11]
输出： 2
解释：
nums 的最长好子序列之一是 [5, 11]。
选中的元素下标分别为 0 和 2。
它们的下标差值为 2 - 0 = 2，这是一个质数。
因此，答案为 2。
示例 2：
输入： nums = [12,5,10,13,15,6]
输出： 3
解释：
nums 的最长好子序列之一是 [12, 13, 6]。
选中的元素下标分别为 0、3 和 5。
相邻元素之间的下标差值分别为 3 - 0 = 3 和 5 - 3 = 2，两者均为质数。
因此，答案为 3。

提示：
2 <= nums.length <= 100
1 <= nums[i] <= 100
Hint 1: Does the answer depend on the values of nums?
Hint 2: The smallest prime number is 2. Hence, the indices of any two adjacent elements in a good subsequence must differ by at least 2.
Hint 3: Can you achieve the maximum possible length by selecting every other element starting at index 0?

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums`.

A subsequence is **good** if every pair of adjacent elements has indices differing by a prime number in the original array. That is, for subsequence `[nums[i1], ..., nums[ik]]` with `i1 < i2 < ... < ik`, each gap `ij - ij-1` (for `2 <= j <= k`) must be prime.

A single-element subsequence is always good. Return the length of the longest good subsequence.

**Examples:**

```
Input: nums = [5,20,11]            ->  Output: 2   // indices 0,2 (gap 2)
Input: nums = [12,5,10,13,15,6]    ->  Output: 3   // indices 0,3,5 (gaps 3,2)
```

**Constraints:** `2 <= nums.length <= 100`, `1 <= nums[i] <= 100`

---

## Approach

答案与数组**值完全无关**，只与长度 n 有关：

- **上界**：质数最小为 2 → 好子序列相邻下标差 ≥ 2 → `i_k >= 2(k-1) <= n-1`，故 `k <= ceil(n/2)`。
- **可达**：取下标 0, 2, 4, ...，相邻差恒为 2（质数），恰好 `ceil(n/2)` 个。

答案 = `(n + 1) >> 1`。

- 时间复杂度：O(1)（不计读入）。
- 空间复杂度：O(1)。
