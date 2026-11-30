# [4126] 统计有效的 K 距离字符串数目

## Description


```md
https://leetcode.cn/problems/count-valid-k-distance-strings/description/
* algorithms
* Medium (64.81%)
* Dislikes: -
* Testcase Example:  '3\n1'
给你两个整数 n 和 k。
对于一个由小写英文字母组成、长度为 n 的字符串 s，如果对于每个满足 0 <= i < n - k 的下标 i，s[i] 和 s[i + k] 都 不同，则称 s 是 有效 字符串。
返回长度为 n 的有效字符串的 数量 对 109 + 7 取模 的结果。

示例 1：
输入： n = 3, k = 1
输出： 16250
解释：
下标 0 处可以选择从 'a' 到 'z' 的任意字母，共有 26 种选择。
下标 1 处可以选择从 'a' 到 'z' 中除下标 0 处字符以外的任意字母，共有 25 种选择。
下标 2 处可以选择从 'a' 到 'z' 中除下标 1 处字符以外的任意字母，共有 25 种选择。
有效字符串的总数为 26 * 25 * 25 = 16250。
示例 2：
输入： n = 3, k = 2
输出： 16900
解释：
下标 0 处可以选择从 'a' 到 'z' 的任意字母，共有 26 种选择。
下标 1 处可以选择从 'a' 到 'z' 的任意字母，共有 26 种选择。
下标 2 处的字符必须与下标 0 处的字符不同，因此共有 25 种选择。
有效字符串的总数为 26 * 26 * 25 = 16900。

提示：
2 <= n <= 105
1 <= k < n
Hint 1: Build the string from left to right. Which earlier character restricts the choice at index i?
Hint 2: The first k characters each have 26 choices. Every remaining character has 25 choices because it must differ from the character k positions earlier.
Hint 3: Compute 26^k * 25^(n - k) modulo 10^9 + 7.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given two integers `n` and `k`.

A string `s` of length `n` consisting of lowercase English letters is **valid** if for every index `i` where `0 <= i < n - k`, `s[i]` and `s[i + k]` are **different**.

Return the number of valid strings of length `n`, modulo `10^9 + 7`.

**Example 1:**

```
Input: n = 3, k = 1
Output: 16250
Explanation:
Index 0 can be any letter from 'a' to 'z': 26 choices.
Index 1 can be any letter except the one at index 0: 25 choices.
Index 2 can be any letter except the one at index 1: 25 choices.
Total: 26 * 25 * 25 = 16250.
```

**Example 2:**

```
Input: n = 3, k = 2
Output: 16900
Explanation:
Index 0: 26 choices, index 1: 26 choices.
Index 2 must differ from index 0: 25 choices.
Total: 26 * 26 * 25 = 16900.
```

**Constraints:**

- `2 <= n <= 10^5`
- `1 <= k < n`

---

## Approach

约束 `s[i] ≠ s[i+k]` 只连接下标 `i` 与 `i+k`，因此下标按 `i mod k` 分成 k 条互不相干的链，链内相邻位置必须不同。长度为 L 的链，第一个位置 26 种选择，之后每个位置 25 种，即 `26 · 25^(L-1)`。

k 条链的首位共 `26^k`，其余 `n - k` 个位置共 `25^(n-k)`，答案为 `26^k · 25^(n-k) mod 10^9+7`，用快速幂计算。

注意：`(10^9+7)^2 ≈ 10^18 > 2^53`，JavaScript 的 Number 直接相乘会丢精度，模乘用 BigInt 实现。

- 时间复杂度：O(log n)。
- 空间复杂度：O(1)。
