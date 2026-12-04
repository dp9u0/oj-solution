# [3561] 移除相邻字符

## Description


```md
https://leetcode.cn/problems/resulting-string-after-adjacent-removals/description/
* algorithms
* Medium (65.96%)
* Likes:    8
* Dislikes: -
* Testcase Example:  '"abc"'
给你一个由小写英文字母组成的字符串 s。
你 必须 在字符串 s 中至少存在两个 连续 字符时，反复执行以下操作：
移除字符串中 最左边 的一对按照字母表 连续 的相邻字符（无论是按顺序还是逆序，例如 'a' 和 'b'，或 'b' 和 'a'）。
将剩余字符向左移动以填补空隙。
当无法再执行任何操作时，返回最终的字符串。
注意：字母表是循环的，因此 'a' 和 'z' 也视为连续。

示例 1：
输入: s = "abc"
输出: "c"
解释:
从字符串中移除 "ab"，剩下 "c"。
无法进行进一步操作。因此，所有可能移除操作后的最终字符串为 "c"。
示例 2：
输入: s = "adcb"
输出: ""
解释:
从字符串中移除 "dc"，剩下 "ab"。
从字符串中移除 "ab"，剩下 ""。
无法进行进一步操作。因此，所有可能移除操作后的最终字符串为 ""。
示例 3：
输入: s = "zadb"
输出: "db"
解释:
从字符串中移除 "za"，剩下 "db"。
无法进行进一步操作。因此，所有可能移除操作后的最终字符串为 "db"。

提示:
1 <= s.length <= 105
s 仅由小写英文字母组成。
Hint 1: Traverse the string from left to right and use a stack to perform the removals.

```

## Description (English)

You are given a string `s` consisting of lowercase English letters.

While `s` contains at least two consecutive characters, you **must** repeatedly perform the following operation:

- Remove the **leftmost** pair of **adjacent** characters that are **consecutive** in the alphabet (either in order or in reverse, e.g. `'a'` and `'b'`, or `'b'` and `'a'`).
- Shift the remaining characters to the left to fill the gap.

Once no operation can be performed anymore, return the resulting string.

Note: the alphabet is cyclic, so `'a'` and `'z'` are also considered consecutive.

Example 1: `s = "abc"` → `"c"` (remove "ab").
Example 2: `s = "adcb"` → `""` (remove "dc", then "ab").
Example 3: `s = "zadb"` → `"db"` (remove "za").

Constraints:
- `1 <= s.length <= 10^5`
- `s` consists only of lowercase English letters.

## Approach

**Stack simulation, O(n).**

Key observation: the final string is independent of the removal order. The rewrite rules only delete an adjacent unordered pair `{x, y}` of cyclic-consecutive characters. Two redexes are either disjoint (removals trivially commute) or overlapping (e.g. `"xyz"` — removing `xy` leaves `z`, removing `yz` leaves `x`; any overlap collapses the same way), and the system obviously terminates. By Newman's lemma the reduction is confluent, so greedily canceling pairs left to right yields the same irreducible string as always removing the leftmost pair.

Algorithm:
1. Traverse `s` left to right with a stack.
2. For each character, if it is cyclic-consecutive with the stack top, pop the top (this pair annihilates); otherwise push it.
3. Join the stack contents — that is the answer.

Adjacency check: `|a - b| == 1` (e.g. `a/b`) or `|a - b| == 25` (cyclic `a/z`).

Time: O(n). Space: O(n) for the stack.

## Solution

[SourceCode](./solution.js)
