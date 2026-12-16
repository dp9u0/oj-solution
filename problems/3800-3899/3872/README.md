# [3872] 替换最多一个元素后的最长等差子数组

## Description


```md
https://leetcode.cn/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/
* algorithms
* Medium (27.76%)
* Likes:    12
* Dislikes: -
* Testcase Example:  '[9,7,5,10,1]'
给你一个整数数组 nums。
如果子数组中相邻元素的差值是一个常数，那么这个子数组被称为 等差子数组。
你可以将 nums 中的 最多 一个元素替换为任意一个 整数。然后，从 nums 中选择一个等差子数组。
返回一个整数，该整数表示你可以选择的 最长 等差子数组的长度。
子数组 是数组中一段连续的元素序列。

示例 1：
输入： nums = [9,7,5,10,1]
输出： 5
解释：
将 nums[3] = 10 替换为 3，数组变为 [9, 7, 5, 3, 1]。
选择子数组 [9, 7, 5, 3, 1]，它是等差数组，相邻元素的公差为 -2。
示例 2：
输入： nums = [1,2,6,7]
输出： 3
解释：
将 nums[0] = 1 替换为 -2，数组变为 [-2, 2, 6, 7]。
选择子数组 [-2, 2, 6, 7]，它是等差数组，相邻元素的公差为 4。

提示：
4 <= nums.length <= 105
1 <= nums[i] <= 105
Hint 1: Precompute L[i] = length of longest arithmetic subarray ending at i using fixed differences.
Hint 2: Precompute R[i] = length of longest arithmetic subarray starting at i.
Hint 3: For each index i as the replaced element, check if neighbors allow a common difference d = (nums[i+1] - nums[i-1]) / 2 and combine L[i-1] and R[i+1].
Hint 4: Also consider extending only left or only right, and take the maximum over all positions.

```

## Description (English)

Given an integer array `nums`.

A subarray is called an **arithmetic subarray** if the difference between each pair of adjacent elements is constant.

You may replace **at most one** element of `nums` with **any** integer. Then, choose an arithmetic subarray from `nums`.

Return an integer representing the length of the **longest** arithmetic subarray you can choose.

A subarray is a contiguous, non-empty sequence of elements within an array.

Example 1:
Input: nums = [9,7,5,10,1]
Output: 5
Explanation: Replace nums[3] = 10 with 3, the array becomes [9, 7, 5, 3, 1]. Choose the subarray [9, 7, 5, 3, 1], which is an arithmetic array with common difference -2.

Example 2:
Input: nums = [1,2,6,7]
Output: 3
Explanation: Replace nums[0] = 1 with -2, the array becomes [-2, 2, 6, 7]. Choose the subarray [-2, 2, 6, 7], which is an arithmetic array with common difference 4.

Constraints:
- 4 <= nums.length <= 10^5
- 1 <= nums[i] <= 10^5

## Approach

O(n) prefix/suffix DP with a bridging check.

Let `delta[k] = nums[k] - nums[k-1]` (k >= 1). Precompute:

- `L[i]`: length of the longest arithmetic subarray **ending** at index `i` in the original array. `L[0] = 1`; `L[i] = (delta[i] == delta[i-1]) ? L[i-1] + 1 : 2`. Any arithmetic subarray of length >= 2 ending at `i` has difference exactly `delta[i]`, so when `delta[i-1] != delta[i]` the best is a pair (length 2).
- `R[i]`: length of the longest arithmetic subarray **starting** at index `i`. Symmetric, computed from the right: `R[n-1] = 1`; `R[n-2] = 2`; `R[i] = (delta[i+1] == delta[i+2]) ? R[i+1] + 1 : 2`.

Now take the maximum over all candidates:

1. **No replacement** (or replaced element not in the chosen subarray): `max(L)`.
2. **Replace index `i`, subarray ends at `i`** (extends left only): the only useful difference is `delta[i-1]`, giving `L[i-1] + 1` (valid for `i >= 1`).
3. **Replace index `i`, subarray starts at `i`** (extends right only): symmetric, `R[i+1] + 1` (valid for `i <= n-2`).
4. **Replace interior index `i`, subarray spans both sides** (`1 <= i <= n-2`): the replaced value `x` must satisfy `x - nums[i-1] = nums[i+1] - x = d`, so `d = (nums[i+1] - nums[i-1]) / 2` is forced and must be an integer. Then the left part is a run ending at `i-1` with difference `d` — which is `L[i-1]` if `i >= 2` and `delta[i-1] == d`, else just `1`; symmetrically the right part is `R[i+1]` if `i <= n-3` and `delta[i+1] == d`, else `1`. Candidate = leftPart + 1 + rightPart.

Answer = max of all candidates. Time O(n), space O(n).

## Solution

[SourceCode](./solution.js)
