# [2262] 字符串的总引力

## Description


```md
https://leetcode.cn/problems/total-appeal-of-a-string/description/
* algorithms
* Hard (62.17%)
* Likes:    103
* Dislikes: -
* Testcase Example:  '"abbca"'
字符串的 引力 定义为：字符串中 不同 字符的数量。
例如，"abbca" 的引力为 3 ，因为其中有 3 个不同字符 'a'、'b' 和 'c' 。
给你一个字符串 s ，返回 其所有子字符串的总引力 。
子字符串 定义为：字符串中的一个连续字符序列。

示例 1：
输入：s = "abbca"
输出：28
解释："abbca" 的子字符串有：
- 长度为 1 的子字符串："a"、"b"、"b"、"c"、"a" 的引力分别为 1、1、1、1、1，总和为 5 。
- 长度为 2 的子字符串："ab"、"bb"、"bc"、"ca" 的引力分别为 2、1、2、2 ，总和为 7 。
- 长度为 3 的子字符串："abb"、"bbc"、"bca" 的引力分别为 2、2、3 ，总和为 7 。
- 长度为 4 的子字符串："abbc"、"bbca" 的引力分别为 3、3 ，总和为 6 。
- 长度为 5 的子字符串："abbca" 的引力为 3 ，总和为 3 。
引力总和为 5 + 7 + 7 + 6 + 3 = 28 。
示例 2：
输入：s = "code"
输出：20
解释："code" 的子字符串有：
- 长度为 1 的子字符串："c"、"o"、"d"、"e" 的引力分别为 1、1、1、1 ，总和为 4 。
- 长度为 2 的子字符串："co"、"od"、"de" 的引力分别为 2、2、2 ，总和为 6 。
- 长度为 3 的子字符串："cod"、"ode" 的引力分别为 3、3 ，总和为 6 。
- 长度为 4 的子字符串："code" 的引力为 4 ，总和为 4 。
引力总和为 4 + 6 + 6 + 4 = 20 。

提示：
1 <= s.length <= 105
s 由小写英文字母组成
Hint 1: Consider the set of substrings that end at a certain index i. Then, consider a specific alphabetic character. How do you count the number of substrings ending at index i that contain that character?
Hint 2: The number of substrings that contain the alphabetic character is equivalent to 1 plus the index of the last occurrence of the character before index i + 1.
Hint 3: The total appeal of all substrings ending at index i is the total sum of the number of substrings that contain each alphabetic character.
Hint 4: To find the total appeal of all substrings, we simply sum up the total appeal for each index.

```

## Description (English)

The **appeal** of a string is the number of **distinct** characters found in the string.

- For example, `"abbca"` has appeal `3` because it has 3 distinct characters: `'a'`, `'b'`, and `'c'`.

Given a string `s`, return the total sum of **appeal** of all of its **substrings**.

A substring is a contiguous sequence of characters within a string.

Example 1:

Input: s = "abbca"
Output: 28
Explanation: The substrings of "abbca" and their appeals are listed; the total is 5 + 7 + 7 + 6 + 3 = 28.

Example 2:

Input: s = "code"
Output: 20
Explanation: The substrings of "code" and their appeals are listed; the total is 4 + 6 + 6 + 4 = 20.

Constraints:

1 <= s.length <= 10^5
s consists of lowercase English letters.

## Approach

**Contribution counting with DP over ending positions.**

Define `f(i)` = sum of appeal over all substrings ending at index `i`.

Key observation: for a substring ending at `i`, it contains character `c` if and only if it starts at position ≤ `last[c]` (the last occurrence of `c` at or before `i`). So `c` contributes exactly `last[c] + 1` to `f(i)`, hence `f(i) = Σ (last[c] + 1)` over distinct `c` in `s[0..i]`.

Transition: appending `s[i]` only changes the last occurrence of character `s[i]` itself, from its previous occurrence `p` (or `-1` if none) to `i`. Its contribution changes from `p + 1` to `i + 1`, so:

```
f(i) = f(i-1) + (i - p)
```

Answer = `Σ f(i)` over all `i`. One pass, O(n) time, O(26) space.

Verification with `"abbca"`: f = 1, 3, 4, 8, 12 → total 28 ✓; with `"code"`: f = 1, 3, 6, 10 → total 20 ✓.

## Solution

[SourceCode](./solution.js)
