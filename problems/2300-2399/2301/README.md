# [2301] 替换字符后匹配

## Description


```md
https://leetcode.cn/problems/match-substring-after-replacement/description/
* algorithms
* Hard (47.23%)
* Likes:    23
* Dislikes: -
* Testcase Example:  '"fool3e7bar"\n"leet"\n[["e","3"],["t","7"],["t","8"]]'
给你两个字符串 s 和 sub 。同时给你一个二维字符数组 mappings ，其中 mappings[i] = [oldi, newi] 表示你可以将 sub 中任意数目的 oldi 字符替换为 newi 。sub 中每个字符 不能 被替换超过一次。
如果使用 mappings 替换 0 个或者若干个字符，可以将 sub 变成 s 的一个子字符串，请你返回 true，否则返回 false 。
一个 子字符串 是字符串中连续非空的字符序列。

示例 1：
输入：s = "fool3e7bar", sub = "leet", mappings = [["e","3"],["t","7"],["t","8"]]
输出：true
解释：将 sub 中第一个 'e' 用 '3' 替换，将 't' 用 '7' 替换。
现在 sub = "l3e7" ，它是 s 的子字符串，所以我们返回 true 。
示例 2：
输入：s = "fooleetbar", sub = "f00l", mappings = [["o","0"]]
输出：false
解释：字符串 "f00l" 不是 s 的子串且没有可以进行的修改。
注意我们不能用 'o' 替换 '0' 。
示例 3：
输入：s = "Fool33tbaR", sub = "leetd", mappings = [["e","3"],["t","7"],["t","8"],["d","b"],["p","b"]]
输出：true
解释：将 sub 里第一个和第二个 'e' 用 '3' 替换，用 'b' 替换 sub 里的 'd' 。
得到 sub = "l33tb" ，它是 s 的子字符串，所以我们返回 true 。

提示：
1 <= sub.length <= s.length <= 5000
0 <= mappings.length <= 1000
mappings[i].length == 2
oldi != newi
s 和 sub 只包含大写和小写英文字母和数字。
oldi 和 newi 是大写、小写字母或者是个数字。
Hint 1: Enumerate all substrings of s with the same length as sub, and compare each substring to sub for equality.
Hint 2: How can you quickly tell if a character of s can result from replacing the corresponding character in sub?

```

## Solution

[SourceCode](./solution.js)

## Description (English)

You are given two strings `s` and `sub`. You are also given a 2D character array `mappings` where `mappings[i] = [oldi, newi]` indicates that you may replace any number of the character `oldi` of `sub` with `newi`. Each character in `sub` cannot be replaced more than once.

Return `true` if it is possible to use `mappings` to replace 0 or some characters in `sub` such that `sub` becomes a substring of `s`, and `false` otherwise.

A substring is a contiguous non-empty sequence of characters within a string.

Example 1:
Input: s = "fool3e7bar", sub = "leet", mappings = [["e","3"],["t","7"],["t","8"]]
Output: true
Explanation: Replace the first 'e' in sub with '3' and 't' in sub with '7'. Now sub = "l3e7" which is a substring of s.

Example 2:
Input: s = "fooleetbar", sub = "f00l", mappings = [["o","0"]]
Output: false
Explanation: "f00l" is not a substring of s and no modification can be made. Note that we cannot replace '0' with 'o'.

Example 3:
Input: s = "Fool33tbaR", sub = "leetd", mappings = [["e","3"],["t","7"],["t","8"],["d","b"],["p","b"]]
Output: true
Explanation: Replace the first and second 'e' in sub with '3' and 'd' in sub with 'b'. Now sub = "l33tb" which is a substring of s.

Constraints:
- 1 <= sub.length <= s.length <= 5000
- 0 <= mappings.length <= 1000
- mappings[i].length == 2
- oldi != newi
- s and sub consist of only uppercase and lowercase English letters and digits.

## Approach: Shift-And 位并行匹配 (Bitset Parallel Matching)

**关键转化**：对 `sub` 中每个字符 `c`,它能匹配的 s 中字符集合是固定的：`matchable(c) = {c} ∪ {new : (c, new) ∈ mappings}`。字符集只有 62 种(大小写字母 + 数字)，因此问题退化为「带字符类通配的子串匹配」。

**暴力** O(n·m) = 25×10⁶ 次带位掩码比较，常数大；用 **Shift-And 位并行算法** 把同一对齐下的 m 个状态压缩进 bitset,复杂度降为 O(n·m/32):

1. **预处理字符类**：对每个模式位置 p(0..m-1),`sub[p]` 可匹配的字符集合 → 在矩阵 `M[c]` 的第 p 位置 1,`M[c]` 是「字符 c 能被哪些模式位置匹配」的位图，共 W = ⌈m/32⌉ 个 word。按模式字符分组批量填充，最坏 Σ|matchable|·occ ≈ 5×10⁶ 次置位，可接受。
2. **位并行扫描 s**:维护状态 bitset `D`(bit p = 1 表示 sub 的前缀 sub[0..p] 能匹配 s 中某个已结束于当前位置的子串)。对 s 的每个字符 `s[j]`:`D = ((D << 1) | 1) & M[s[j]]`,其中 carry 来自前一个 word 的最高位(高位 word → 低位 word 依次处理)，bit 0 的 `| 1` 允许匹配从 j 处重新开始。若 `s[j]` 不在任何字符类中，直接 `D` 清零。
3. **判定**：每步转移后立即检查 bit m-1 是否为 1,命中即提前返回 true——D 表示「结束于当前位置」的状态，会被后续字符的转移覆盖或清零，扫描结束后再查会漏掉已完成的对齐。

**复杂度**：时间 O(Σ置位 + n·⌈m/32⌉) ≈ O(n·m/32),空间 O(62·⌈m/32⌉ + 62·字符类)。
