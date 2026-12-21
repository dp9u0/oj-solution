# [3545] 不同字符数量最多为 K 时的最少删除数

## Description


```md
https://leetcode.cn/problems/minimum-deletions-for-at-most-k-distinct-characters/description/
* algorithms
* Easy (75.88%)
* Likes:    15
* Dislikes: -
* Testcase Example:  '"abc"\n2'
给你一个字符串 s（由小写英文字母组成）和一个整数 k。
你的任务是删除字符串中的一些字符（可以不删除任何字符），使得结果字符串中的 不同字符数量 最多为 k。
返回为达到上述目标所需删除的 最小 字符数量。

示例 1：
输入： s = "abc", k = 2
输出： 1
解释：
s 有三个不同的字符：'a'、'b' 和 'c'，每个字符的出现频率为 1。
由于最多只能有 k = 2 个不同字符，需要删除某一个字符的所有出现。
例如，删除所有 'c' 后，结果字符串中的不同字符数最多为 k。因此，答案是 1。
示例 2：
输入： s = "aabb", k = 2
输出： 0
解释：
s 有两个不同的字符（'a' 和 'b'），它们的出现频率分别为 2 和 2。
由于最多可以有 k = 2 个不同字符，不需要删除任何字符。因此，答案是 0。
示例 3：
输入： s = "yyyzz", k = 1
输出： 2
解释：
s 有两个不同的字符（'y' 和 'z'），它们的出现频率分别为 3 和 2。
由于最多只能有 k = 1 个不同字符，需要删除某一个字符的所有出现。
删除所有 'z' 后，结果字符串中的不同字符数最多为 k。因此，答案是 2。

提示：
1 <= s.length <= 16
1 <= k <= 16
s 仅由小写英文字母组成。
Hint 1: Compute the frequency of each character in s and collect these into a list counts.
Hint 2: Sort counts in ascending order.
Hint 3: Let d = (number of distinct characters) – k. If d <= 0, return 0.
Hint 4: Otherwise, the minimum deletions is the sum of the first d entries in counts (removing the d least-frequent characters).

```

## Description (English)

You are given a string `s` (consisting of lowercase English letters) and an integer `k`.

Your task is to delete some characters from the string (possibly deleting none) so that the number of **distinct** characters in the resulting string is at most `k`.

Return the **minimum** number of deletions required to achieve this.

Example 1:
Input: s = "abc", k = 2
Output: 1
Explanation: s has three distinct characters 'a', 'b', 'c', each with frequency 1. Since at most k = 2 distinct characters are allowed, all occurrences of one character must be deleted. E.g. deleting all 'c' leaves at most k distinct characters, so the answer is 1.

Example 2:
Input: s = "aabb", k = 2
Output: 0
Explanation: s has two distinct characters ('a' and 'b') with frequencies 2 and 2. Since at most k = 2 distinct characters may remain, no deletion is needed. The answer is 0.

Example 3:
Input: s = "yyyzz", k = 1
Output: 2
Explanation: s has two distinct characters ('y' and 'z') with frequencies 3 and 2. Since at most k = 1 distinct character is allowed, all occurrences of one character must be deleted. Deleting all 'z' leaves at most k distinct characters, so the answer is 2.

Constraints:
- 1 <= s.length <= 16
- 1 <= k <= 16
- s consists only of lowercase English letters.

## Approach

贪心：每个字符要么整个保留、要么整个删除（部分删除只会增加删除数而不减少不同字符数），因此最优策略是保留出现次数最多的 k 种字符，删掉其余字符的全部出现。

步骤：
1. 统计 26 个字母的出现频率，得到频率数组 counts（只含出现过的字符）。
2. 设 d = counts.length - k；若 d <= 0，说明不同字符数已不超过 k，返回 0。
3. 将 counts 升序排序，答案为前 d 个（出现次数最少）频率之和。

复杂度：O(n + 26·log26) 时间，O(26) 空间。

## Solution

[SourceCode](./solution.js)
