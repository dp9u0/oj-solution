# [3884] 双端字符匹配

## Description


```md
https://leetcode.cn/problems/first-matching-character-from-both-ends/description/
* algorithms
* Easy (74.21%)
* Likes:    3
* Dislikes: -
* Testcase Example:  '"abcacbd"'
给你一个长度为 n 的字符串 s，其中只包含小写英文字母。
返回最小的下标 i，使得 s[i] == s[n - i - 1]。
如果不存在这样的下标，返回 -1。

示例 1：
输入： s = "abcacbd"
输出： 1
解释：
在下标 i = 1 处，s[1] 和 s[5] 的值均为 'b'。
没有更小的下标满足条件，因此答案是 1。
示例 2：
输入： s = "abc"
输出： 1
解释：
​​​​​​​在下标 i = 1 处，左右对应位置重合，因此字符均为 'b'。
没有更小的下标满足条件，因此答案是 1。
示例 3：
输入： s = "abcdab"
输出： -1
解释：
​​​​​​​对于每个下标 i，位置 i 和 n - i - 1 的字符均不相同。
因此，不存在有效下标，答案是 -1。

提示：
1 <= n == s.length <= 100
s 仅包含小写英文字母。
Hint 1: Use two pointers

```

## Description (English)

You are given a string `s` of length `n`, containing only lowercase English letters.

Return the smallest index `i` such that `s[i] == s[n - i - 1]`.

If no such index exists, return `-1`.

Example 1:
Input: s = "abcacbd"
Output: 1
Explanation:
At index i = 1, s[1] and s[5] are both 'b'.
No smaller index satisfies the condition, so the answer is 1.

Example 2:
Input: s = "abc"
Output: 1
Explanation:
At index i = 1, the left and right mirrored positions coincide, so both characters are 'b'.
No smaller index satisfies the condition, so the answer is 1.

Example 3:
Input: s = "abcdab"
Output: -1
Explanation:
For every index i, the characters at positions i and n - i - 1 differ.
Therefore no valid index exists, and the answer is -1.

Constraints:
1 <= n == s.length <= 100
s consists only of lowercase English letters.
Hint 1: Use two pointers

## Approach

对撞双指针：左指针 `i` 从 0 出发，右指针镜像位置为 `n - i - 1`。从小到大枚举 `i`（只需遍历到 `i <= n - 1 - i`，即前半段），遇到第一个 `s[i] == s[n - i - 1]` 的下标立即返回；由于 `i` 是递增枚举的，首个满足条件的即为最小下标。若遍历完仍无匹配，返回 `-1`。

注意：当 `i == n - i - 1`（奇数长度中点）时两位置重合，字符必然相等，返回该下标（如示例 2）。时间复杂度 O(n)，空间复杂度 O(1)。

## Solution

[SourceCode](./solution.js)
