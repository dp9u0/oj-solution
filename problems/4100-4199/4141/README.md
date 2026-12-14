# [4141] 质数差的最长子序列 II

## Description


```md
https://leetcode.cn/problems/longest-subsequence-with-prime-differences-ii/description/
* algorithms
* Medium (38.42%)
* Likes:    2
* Dislikes: -
* Testcase Example:  '[1,4,6,10]\r'
给你一个整数数组 nums。
如果 nums 的一个 子序列 中每一对 相邻 元素之间的 绝对 差值都是一个 质数 ，那么称它为 好的 。
换句话说，如果一个子序列是 [nums[i1], nums[i2], ..., nums[ik]]，其中 i1 < i2 < ... < ik，那么对于每个 2 <= j <= k，abs(nums[ij] - nums[ij-1]) 必须是质数。
仅包含单个元素的子序列总是被认为是好子序列。
返回 nums 的 最长好子序列 的长度。
注意：
子序列 是指从另一个数组中删除一些或不删除元素，且不改变其余元素顺序而衍生出来的数组。
质数 是指大于 1 的自然数，且只有 1 和它自身两个因数。
这里，abs(x - y) 表示 x 与 y 之间的绝对差值。

示例 1：
输入： nums = [1,4,6,10]
输出： 3
解释：
nums 的最长好子序列之一是 [1, 4, 6]。
相邻元素之间的绝对差值分别为 abs(4 - 1) = 3 和 abs(6 - 4) = 2。3 和 2 都是质数。
因此，答案为 3。
示例 2：
输入： nums = [1,4,10,9,6]
输出： 4
解释：
nums 的最长好子序列之一是 [1, 4, 9, 6]。
相邻元素之间的绝对差值分别为 abs(4 - 1) = 3、abs(9 - 4) = 5 和 abs(6 - 9) = 3。它们全部都是质数。
因此，答案为 4。

提示：
2 <= nums.length <= 1000
1 <= nums[i] <= 107
Hint 1: Use the Sieve of Eratosthenes to precompute primality up to max(nums).
Hint 2: Let dp[i] be the length of the longest good subsequence ending at index i. Initialize every entry to 1.
Hint 3: For each j < i, if abs(nums[i] - nums[j]) is prime, update dp[i] = max(dp[i], dp[j] + 1).
Hint 4: Return the maximum value in dp.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums`.

A subsequence is **good** if every pair of adjacent elements differs by a prime number in absolute value: for subsequence `[nums[i1], ..., nums[ik]]` with `i1 < i2 < ... < ik`, each `abs(nums[ij] - nums[ij-1])` must be prime.

A single-element subsequence is always good. Return the length of the longest good subsequence.

**Examples:**

```
Input: nums = [1,4,6,10]     ->  Output: 3   // [1,4,6]: diffs 3,2
Input: nums = [1,4,10,9,6]   ->  Output: 4   // [1,4,9,6]: diffs 3,5,3
```

**Constraints:** `2 <= nums.length <= 1000`, `1 <= nums[i] <= 10^7`

---

## Approach

筛法预计算 `≤ max(nums)` 的素性表，然后经典子序列 DP：`dp[i]` = 以 `i` 结尾的最长好子序列，`dp[i] = max(dp[j] + 1)`（`j < i` 且 `|nums[i] - nums[j]|` 为质数），答案为 `max(dp)`。n² = 10^6 对，每对 O(1) 查表。

- 时间复杂度：O(V log log V + n²)，V = max(nums) ≤ 10^7。
- 空间复杂度：O(V + n)。
