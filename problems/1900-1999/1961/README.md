# [1961] 检查字符串是否为数组前缀

## Description


```md
https://leetcode.cn/problems/check-if-string-is-a-prefix-of-array/description/
* algorithms
* Easy (54.01%)
* Likes:    30
* Dislikes: -
* Testcase Example:  '"iloveleetcode"\n["i","love","leetcode","apples"]'
给你一个字符串 s 和一个字符串数组 words ，请你判断 s 是否为 words 的 前缀字符串 。
字符串 s 要成为 words 的 前缀字符串 ，需要满足：s 可以由 words 中的前 k（k 为 正数 ）个字符串按顺序相连得到，且 k 不超过 words.length 。
如果 s 是 words 的 前缀字符串 ，返回 true ；否则，返回 false 。

示例 1：
输入：s = "iloveleetcode", words = ["i","love","leetcode","apples"]
输出：true
解释：
s 可以由 "i"、"love" 和 "leetcode" 相连得到。
示例 2：
输入：s = "iloveleetcode", words = ["apples","i","love","leetcode"]
输出：false
解释：
数组的前缀相连无法得到 s 。

提示：
1 <= words.length <= 100
1 <= words[i].length <= 20
1 <= s.length <= 1000
words[i] 和 s 仅由小写英文字母组成
Hint 1: There are only words.length prefix strings.
Hint 2: Create all of them and see if s is one of them.

```

## Description (English)

You are given a string `s` and an array of strings `words`. Determine whether `s` is a **prefix string** of `words`.

A string `s` is a prefix string of `words` if `s` can be made by concatenating the first `k` strings in `words` in order, for some positive `k` no greater than `words.length`.

Return `true` if `s` is a prefix string of `words`, or `false` otherwise.

Example 1:
Input: s = "iloveleetcode", words = ["i","love","leetcode","apples"]
Output: true
Explanation: s can be made by concatenating "i", "love", and "leetcode" together.

Example 2:
Input: s = "iloveleetcode", words = ["apples","i","love","leetcode"]
Output: false
Explanation: Concatenating the prefix of words cannot yield s.

Constraints:
- 1 <= words.length <= 100
- 1 <= words[i].length <= 20
- 1 <= s.length <= 1000
- words[i] and s consist of only lowercase English letters.

## Solution

思路：顺序遍历 words，用一个指针 pos 表示已拼接部分在 s 中匹配到的位置（即已消耗的 s 的长度）：

1. 对每个 word，逐字符与 s 从 pos 开始比较；若不匹配或 pos 超出 s 长度，返回 false。
2. 每匹配完一个 word，pos 前进 word.length。
3. 当 pos === s.length 时，说明前 k 个 word 恰好拼成 s，返回 true（k 为正数自动满足，因为遍历从第一个 word 开始）。
4. 遍历结束仍未达到 s.length，返回 false。

复杂度：时间 O(L)，L 为所有参与比较的字符总数（≤ 总字符数 2000）；空间 O(1)，不需要真正拼接字符串。

## Solution

[SourceCode](./solution.js)
