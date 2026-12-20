# [4142] 最小平衡分割点

## Description


```md
https://leetcode.cn/problems/smallest-balanced-split-queries/description/
* algorithms
* Hard (64.48%)
* Likes:    3
* Dislikes: -
* Testcase Example:  '"abcba"\n["ac","aa","bb","yz"]'
给你一个长度为 n 且仅由小写英文字母组成的字符串 s，以及一个字符串数组 queries，其中 queries[j] = "cjdj" 是一个由两个字符组成的字符串，满足 cj <= dj。
对于一次查询 queries[j]，只统计落在区间 cj 到 dj 之内（包含边界）的字母。s 中的其他所有字母都将被 忽略 。
如果一个下标 i （0 <= i < n - 1）满足 子串 s[0..i] 中 不同 字母的数量 等于 s[i + 1..n - 1] 中 不同 字母的数量， 那么称它为该查询的 平衡分割点 。
返回一个整数数组 ans，其中 ans[j] 是对应于 queries[j] 的 最小 平衡分割点下标，如果不存在，则为 -1。

示例 1：
输入： s = "abcba", queries = ["ac","aa","bb","yz"]
输出： [-1,0,1,0]
解释：
被忽略的字母用 _ 表示。


查询
下标 i
s[0..i]
左侧计数
s[i + 1..n - 1]
右侧计数
答案




"ac"
0
"a"
1
"bcba"
3
-1


1
"ab"
2
"cba"
3


2
"abc"
3
"ba"
2


3
"abcb"
3
"a"
1


"aa"
0
"a"
1
"___a"
1
0


"bb"
1
"_b"
1
"_b_"
1
1


"yz"
0
"_"
0
"____"
0
0


因此，ans = [-1, 0, 1, 0]。
示例 2：
输入： s = "aabbc", queries = ["ac","ab","cc","dz"]
输出： [2,1,-1,0]
解释：


查询
下标 i
s[0..i]
左侧计数
s[i + 1..n - 1]
右侧计数
答案




"ac"
2
"aab"
2
"bc"
2
2


"ab"
1
"aa"
1
"bb_"
1
1


"cc"
0
"_"
0
"___c"
1
-1


1
"__"
0
"__c"
1


2
"___"
0
"_c"
1


3
"____"
0
"c"
1


"dz"
0
"_"
0
"____"
0
0


因此，ans = [2, 1, -1, 0]。
示例 3：
输入： s = "ab", queries = ["ab","aa","yz"]
输出： [0,-1,0]
解释：


查询
下标 i
s[0..i]
左侧计数
s[i + 1..n - 1]
右侧计数
答案




"ab"
0
"a"
1
"b"
1
0


"aa"
0
"a"
1
"_"
0
-1


"yz"
0
"_"
0
"_"
0
0


因此，ans = [0, -1, 0]。

提示：
2 <= n == s.length <= 105
s 仅由小写英文字母组成。
1 <= queries.length <= 105
queries[j].length == 2
queries[j] 仅包含小写英文字母。
queries[j][0] <= queries[j][1]
Hint 1: 1a. (Binary search) Precompute the first and last occurrence of each letter in s.
Hint 2: 1b. (Binary search) A letter appears on the left of a split at index i if its first occurrence is at most i. It appears on the right if its last occurrence is greater than i.
Hint 3: 1c. (Binary search) As i increases, the number of distinct letters on the left never decreases, while the number on the right never increases.
Hint 4: 1d. (Binary search) Binary search for the smallest valid index where the left count is at least the right count. Check whether the counts are equal at that index.
Hint 5: 1e. (Binary search) There are only 351 possible queries. Precompute or cache their answers.
Hint 6: 2a. (Sorting endpoints) For each query, collect the first and last occurrence of every eligible letter present in s. Include both occurrences even if they are equal.
Hint 7: 2b. (Sorting endpoints) Let k be the number of such distinct letters. If k == 0, the answer is 0.
Hint 8: 2c. (Sorting endpoints) Initially, the left count minus the right count is -k. Each collected occurrence increases this difference by 1 as the split passes it.
Hint 9: 2d. (Sorting endpoints) Sort the collected indices into an array a. The answer is a[k - 1] if a[k - 1] < a[k], and -1 otherwise.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given a string `s` of length `n` (lowercase English letters) and a string array `queries`, where `queries[j] = "cj dj"` consists of two characters with `cj <= dj`.

For query `queries[j]`, only letters falling within the range `cj` to `dj` (inclusive) are counted; all other letters of `s` are ignored.

An index `i` (`0 <= i < n - 1`) is a **balanced split** for the query if the number of distinct (in-range) letters in `s[0..i]` equals that in `s[i + 1..n - 1]`.

Return an array `ans` where `ans[j]` is the smallest balanced split for `queries[j]`, or `-1` if none exists.

**Examples:**

```
Input: s = "abcba", queries = ["ac","aa","bb","yz"]   ->  [-1,0,1,0]
Input: s = "aabbc", queries = ["ac","ab","cc","dz"]   ->  [2,1,-1,0]
Input: s = "ab", queries = ["ab","aa","yz"]           ->  [0,-1,0]
```

**Constraints:** `2 <= n <= 10^5`, `1 <= queries.length <= 10^5`（不同查询至多 26×26 种）

---

## Approach

预处理每个字母的首次/末次出现位置 `first[v]` / `last[v]`。对查询 `[c, d]`：取值域内出现过字母的集合（k 个），每个字母贡献两个事件——`first`（下标到达时该字母**进入左半**，diff +1）、`last`（到达时**离开右半**，diff +1）。定义 `diff(i) = 左侧不同字母数 - 右侧不同字母数`，`diff(-1) = -k`，随事件单调 +1，最终到 +k。

平衡 ⟺ `diff(i) = 0` ⟺ 恰好累计 k 个事件。把 2k 个事件排序为 `a`：若 `a[k-1] < a[k]`，则第 k 个事件位置处累计恰好为 k（之后的事件都在更右侧），答案 `a[k-1]`；若 `a[k-1] == a[k]`，diff 在该位置一次越过 0（累计 ≥ k+1），无解返回 -1。k = 0 时任意分割都平衡，返回 0。查询结果按字符串缓存（至多 351 种）。

- 时间复杂度：O(n + q·Σ log Σ)，Σ = 26。
- 空间复杂度：O(n + Σ)。
