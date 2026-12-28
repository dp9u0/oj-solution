# [4155] 按位与等于 GCD 的子数组数目 I

## Description


```md
https://leetcode.cn/problems/number-of-subarrays-with-bitwise-and-equal-to-gcd-i/description/
* algorithms
* Medium (51.67%)
* Likes:    1
* Dislikes: -
* Testcase Example:  '[2,6,3]'
给你一个整数数组 nums。
返回 nums 的 子数组 a 的数目，其中 a 中所有元素的 按位与等于 gcd(a)。
如果两个子数组的起始或结束索引不同，则它们是 不同 的。

示例 1：
输入： nums = [2,6,3]
输出： 4
解释：
以下子数组的按位与与最大公约数相等：


子数组
按位与
最大公约数




[2]
2
2


[6]
6
6


[3]
3
3


[2, 6]
2
2


因此，答案是 4。
示例 2：
输入： nums = [1,3,7]
输出： 5
解释：
以下子数组的按位与与最大公约数相等：


子数组
按位与
最大公约数




[1]
1
1


[3]
3
3


[7]
7
7


[1, 3]
1
1


[1, 3, 7]
1
1


因此，答案是 5。
示例 3：
输入： nums = [4,4,4]
输出： 6
解释：
由于所有元素都相等，每个子数组的按位与和最大公约数都为 4。因此，答案是 6。

提示：
1 <= nums.length <= 105
1 <= nums[i] <= 109
Hint 1: 1a. (State compression) Fix the right endpoint of a subarray and consider moving its left endpoint backwards. How many times can its bitwise AND and GCD change?
Hint 2: 1b. (State compression) Each change in the bitwise AND removes at least one set bit. Each change in the GCD reduces it to at most half its previous value.
Hint 3: 1c. (State compression) Maintain the distinct pairs of bitwise AND and GCD for all subarrays ending at the previous index, together with their frequencies.
Hint 4: 1d. (State compression) Extend each pair using the current element, include the single-element subarray, and merge identical pairs. Add the frequencies of pairs whose two values are equal to the answer.
Hint 5: 2a. (Sparse table) Build sparse tables supporting range bitwise AND and range GCD queries.
Hint 6: 2b. (Sparse table) Fix a left endpoint. For each right endpoint, use binary search to find the farthest endpoint for which both values remain unchanged.
Hint 7: 2c. (Sparse table) Count the entire interval of endpoints if the two values are equal, then jump to the beginning of the next interval.

```

## Solution

[SourceCode](./solution.js)

## Description (English)

You are given an integer array `nums`.

Return the number of subarrays `a` of `nums` such that the bitwise AND of all elements in `a` equals `gcd(a)` (the GCD of all elements in `a`).

Two subarrays are different if they have different start or end indices.

Example 1: nums = [2,6,3] → 4 ([2], [6], [3], [2,6]).
Example 2: nums = [1,3,7] → 5 ([1], [3], [7], [1,3], [1,3,7]).
Example 3: nums = [4,4,4] → 6 (every subarray qualifies).

Constraints: 1 <= nums.length <= 10^5; 1 <= nums[i] <= 10^9.

## Approach

**Distinct (AND, GCD) states per right endpoint — O(n · B²), B ≈ 30.**

1. Fix the right endpoint `r`. As the left endpoint moves leftwards, both the range AND and the range GCD are non-increasing step functions: each AND change clears at least one set bit (≤ B changes), each GCD change halves the value at least (≤ B changes). Hence the set of distinct `(and, gcd)` pairs over all subarrays ending at `r` has at most ~2B+1 states.

2. Maintain a map `a → (g → count of subarrays with this AND and GCD)`. Transition to `r+1` with element `x`: every state `(a, g, c)` becomes `(a & x, gcd(g, x), c)`; plus the single-element subarray `(x, x, 1)`. Merge identical pairs by accumulating counts in the new map.

3. For each state at each `r` with `a == g`, add its count to the answer.

Total time O(n · B²) worst case (in practice far fewer states), space O(B²).
