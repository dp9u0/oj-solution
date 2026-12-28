# [4154] 两个字符串的排列差 II

## Description


```md
https://leetcode.cn/problems/permutation-difference-between-two-strings-ii/description/
* algorithms
* Medium (70.56%)
* Likes:    1
* Dislikes: -
* Testcase Example:  '"abc"\n"bac"'
给你两个长度相同的字符串 s 和 t，仅由小写英文字母组成，其中 t 是 s 的一个 字母异位词。
如果 s 的每个下标 i 都与 t 中 恰好一个 下标 j 配对，满足 s[i] == t[j]，且 t 的每个下标都 恰好使用一次，则称该配对是 有效的。
一个配对的排列差是所有配对 (i, j) 的
i - j
之和，其中
i - j
表示 i 和 j 的 绝对 差。
返回所有有效配对中 最小 的 排列差。
如果字符串 t 可以由字符串 s 重新排列字符得到，且每个原始字符都 恰好使用一次，则称 t 是 s 的 字母异位词。

示例 1：
输入： s = "abc", t = "bac"
输出： 2
解释：
每个字符恰好出现一次，因此只有一种配对方式：


字符
在 s 中的下标
在 t 中的下标
选择的配对
代价




'a'
0
1
(0, 1)

0 - 1
= 1


'b'
1
0
(1, 0)

1 - 0
= 1


'c'
2
2
(2, 2)

2 - 2
= 0


排列差为 1 + 1 + 0 = 2。
示例 2：
输入： s = "aab", t = "aba"
输出： 2
解释：
字符 'a' 出现两次，因此它的两次出现有两种配对方式。最优配对如下：


字符
在 s 中的下标
在 t 中的下标
选择的配对
代价




'a'
0, 1
0, 2
(0, 0), (1, 2)

0 - 0
+
1 - 2
= 1


'b'
2
1
(2, 1)

2 - 1
= 1


最小排列差为 1 + 1 = 2。
示例 3：
输入： s = "abba", t = "baab"
输出： 4
解释：
两个字符都各出现两次，因此每个字符都有两种配对方式。最优配对如下：


字符
在 s 中的下标
在 t 中的下标
选择的配对
代价




'a'
0, 3
1, 2
(0, 1), (3, 2)

0 - 1
+
3 - 2
= 2


'b'
1, 2
0, 3
(1, 0), (2, 3)

1 - 0
+
2 - 3
= 2


最小排列差为 2 + 2 = 4。

提示：
1 <= s.length == t.length <= 5 * 105
s 和 t 仅由小写英文字母组成。
t 是 s 的字母异位词。
Hint 1: 1a. (Greedy matching) Consider each character independently. Store its occurrence indices in both strings in increasing order.
Hint 2: 1b. (Greedy matching) For a <= b and c <= d, observe that
a - c
+
b - d
<=
a - d
+
b - c
.
Hint 3: 1c. (Greedy matching) Therefore, matching the k-th occurrence of each character in s with its k-th occurrence in t is optimal.
Hint 4: 2a. (Prefix differences) Think of the distance between two matched indices as the number of boundaries between consecutive positions that the pair crosses.
Hint 5: 2b. (Prefix differences) For each character, how many pairs must cross a boundary if its frequencies in the two prefixes differ?
Hint 6: 2c. (Prefix differences) Sum the absolute differences between the prefix frequencies of each character over all boundaries.

```

## Solution

[SourceCode](./solution.js)

## Description (English)

You are given two strings `s` and `t` of the same length, consisting only of lowercase English letters, where `t` is an anagram of `s`.

A pairing is called valid if every index `i` of `s` is paired with exactly one index `j` of `t` such that `s[i] == t[j]`, and every index of `t` is used exactly once.

The permutation difference of a pairing is the sum of `|i - j|` (absolute difference) over all pairs `(i, j)`.

Return the minimum permutation difference over all valid pairings.

Example 1: s = "abc", t = "bac" → output 2 (pairs (0,1),(1,0),(2,2) give 1+1+0).
Example 2: s = "aab", t = "aba" → output 2 (match k-th occurrence of 'a' to k-th occurrence of 'a').
Example 3: s = "abba", t = "baab" → output 4.

Constraints: 1 <= s.length == t.length <= 5 * 10^5; lowercase English letters only; t is an anagram of s.

## Approach

**Greedy order-preserving matching + prefix-count differences, O(n).**

1. For each character, match its k-th occurrence in `s` with its k-th occurrence in `t` (order-preserving). Exchange argument: for `a <= b` and `c <= d`, `|a-c| + |b-d| <= |a-d| + |b-c|`, so crossing matchings never help.

2. Reformulate the cost: `|i - j|` equals the number of boundaries between consecutive positions that the pair straddles. Summing over all pairs, the answer equals
   `sum over k = 1..n of sum over chars c of |prefixCount_s(k, c) - prefixCount_t(k, c)|`.
   With order-preserving matching, the k-th pair of char `c` straddles boundary `k'` iff exactly one of its two endpoints lies in the prefix, and the count of such pairs is exactly the difference of the two prefix counts.

3. Maintain `diff[c]` (s-count minus t-count) and `sumAbs = sum of |diff[c]|` incrementally: when `diff[c]` changes by ±1, `|diff[c]|` changes by exactly ±1, so each position costs O(1). Add `sumAbs` to the answer after each position.

Total O(n + 26) time, O(26) space. Answer may exceed 32-bit but fits in a JS number (≤ ~n²/2 ≈ 1.25e11).
