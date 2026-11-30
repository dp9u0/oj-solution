# [1201] 丑数 III

## Description


```md
https://leetcode.cn/problems/ugly-number-iii/description/
* algorithms
* Medium (31.02%)
* Likes:    178
* Dislikes: -
* Testcase Example:  '3\n2\n3\n5'
丑数是可以被 a 或 b 或 c 整除的 正整数 。
给你四个整数：n 、a 、b 、c ，请你设计一个算法来找出第 n 个丑数。

示例 1：
输入：n = 3, a = 2, b = 3, c = 5
输出：4
解释：丑数序列为 2, 3, 4, 5, 6, 8, 9, 10... 其中第 3 个是 4。
示例 2：
输入：n = 4, a = 2, b = 3, c = 4
输出：6
解释：丑数序列为 2, 3, 4, 6, 8, 9, 10, 12... 其中第 4 个是 6。
示例 3：
输入：n = 5, a = 2, b = 11, c = 13
输出：10
解释：丑数序列为 2, 4, 6, 8, 10, 11, 12, 13... 其中第 5 个是 10。

提示：
1 <= n, a, b, c <= 109
1 <= a * b * c <= 1018
本题结果在 [1, 2 * 109] 的范围内
Hint 1: Write a function f(k) to determine how many ugly numbers smaller than k. As f(k) is non-decreasing, try binary search.
Hint 2: Find all ugly numbers in [1, LCM(a, b, c)] (LCM is Least Common Multiple). Use inclusion-exclusion principle to expand the result.

```

## Description (English)

An ugly number is a positive integer that is divisible by `a`, `b`, or `c`.

Given four integers `n`, `a`, `b`, and `c`, return the `n`-th ugly number.

Example 1:
Input: n = 3, a = 2, b = 3, c = 5
Output: 4
Explanation: The ugly numbers are 2, 3, 4, 5, 6, 8, 9, 10... the 3rd is 4.

Example 2:
Input: n = 4, a = 2, b = 3, c = 4
Output: 6
Explanation: The ugly numbers are 2, 3, 4, 6, 8, 9, 10, 12... the 4th is 6.

Example 3:
Input: n = 5, a = 2, b = 11, c = 13
Output: 10
Explanation: The ugly numbers are 2, 4, 6, 8, 10, 11, 12, 13... the 5th is 10.

Constraints:
- 1 <= n, a, b, c <= 10^9
- 1 <= a * b * c <= 10^18
- The result is in the range [1, 2 * 10^9].

## Approach

二分答案 + 容斥原理。

1. 定义 `f(x)` = `[1, x]` 中丑数的个数。由容斥原理：
   `f(x) = ⌊x/a⌋ + ⌊x/b⌋ + ⌊x/c⌋ − ⌊x/lcm(a,b)⌋ − ⌊x/lcm(a,c)⌋ − ⌊x/lcm(b,c)⌋ + ⌊x/lcm(a,b,c)⌋`
2. `f(x)` 单调不减，因此二分查找最小的 `x ∈ [1, 2·10⁹]` 满足 `f(x) >= n`，即为第 n 个丑数。
   由于 `f` 只在丑数处跳变，该最小值本身必是丑数。
3. `lcm(a,b,c)` 最大可达 10^18，超出 JS 安全整数范围，用 `BigInt` 计算 LCM 与整除。

复杂度：时间 O(log(2·10⁹))，空间 O(1)。

## Solution

[SourceCode](./solution.js)
