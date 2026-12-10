# [3983] 一次替换后的子序列

## Description


```md
https://leetcode.cn/problems/subsequence-after-one-replacement/description/
* algorithms
* Medium (29.16%)
* Likes:    6
* Dislikes: -
* Testcase Example:  '"cat"\n"chat"'
给你两个由小写英文字母组成的字符串 s 和 t。
你最多可以选择 s 中的一个下标，并将该下标处的字符 替换 为任意小写英文字母。
如果可以使 s 成为 t 的一个 子序列，则返回 true；否则返回 false。
子序列 是指通过删除另一个字符串中的某些字符或不删除任何字符，并且不改变剩余字符相对顺序后得到的字符串。

示例 1：
输入： s = "cat", t = "chat"
输出： true
解释：
将 s[1] 从 'a' 替换为 'h'，得到字符串 "cht"。
"cht" 是 "chat" 的子序列，因为可以按顺序匹配 'c'、'h' 和 't'。
示例 2：
输入： s = "plane", t = "apple"
输出： false
解释：
字符 'p'、'l' 和 'e' 可以在 t 中匹配，但其余字符无法在保持所需顺序的前提下匹配。
即使替换 s 中的任意一个字符，也无法使 s 成为 t 的子序列。

提示：
1 <= s.length, t.length <= 105
s 和 t 仅由小写英文字母组成。
Hint 1: If s.length > t.length, the answer is false.
Hint 2: First check whether s is already a subsequence of t.
Hint 3: For each index i in s, compute the earliest position in t after matching s[0..i-1], and the latest position in t before matching s[i+1..s.length - 1].
Hint 4: Try each index i of s as the character to replace. The characters before i and after i must still be matchable in order inside t, with at least one unused position between them for the replaced character.

```

## Description (English)

You are given two strings `s` and `t` consisting of lowercase English letters.

You may choose **at most one** index in `s` and replace the character at that index with any lowercase English letter.

Return `true` if `s` can be made a **subsequence** of `t`, or `false` otherwise.

A subsequence is a string that can be derived from another string by deleting some or no characters without changing the order of the remaining characters.

Example 1: s = "cat", t = "chat" → true (replace s[1] 'a' with 'h' to get "cht", which is a subsequence of "chat").
Example 2: s = "plane", t = "apple" → false.

Constraints:
- 1 <= s.length, t.length <= 10^5
- s and t consist only of lowercase English letters.

## Approach

贪心 + 前后缀匹配，O(n + m)。

1. 若 `s.length > t.length`，直接返回 false（子序列长度不可能超过原串）。
2. 预处理两组位置：
   - `pre[i]`：贪心匹配 `s` 的前 `i` 个字符（`s[0..i-1]`）在 `t` 中占用的**最早**结束位置（`pre[0] = -1`，越早结束留给后面的空间越大）。
   - `suf[i]`：贪心从右往左匹配 `s[i..n-1]` 在 `t` 中的**最晚**开始位置（`suf[n] = m`，越晚开始留给前面的空间越大）。
3. 若 `pre[n]` 存在，说明 `s` 本身已是 `t` 的子序列，返回 true（"最多替换一次"允许不替换）。
4. 枚举被替换的下标 `i`：替换后的字符可以是任意小写字母，因此只需 `s[0..i-1]` 与 `s[i+1..n-1]` 都能匹配，且中间至少剩一个空闲位置 `j` 放置替换字符，即 `pre[i] < j < suf[i+1]`，也就是 `suf[i+1] - pre[i] >= 2`。任一 `i` 满足即返回 true。
5. 所有 `i` 都不满足则返回 false。

正确性关键：贪心得到的 `pre[i]` 最小、`suf[i+1]` 最大，中间空隙最大化，因此该判定条件是充要的。

复杂度：时间 O(n + m)，空间 O(n + m)。

## Solution

[SourceCode](./solution.js)
