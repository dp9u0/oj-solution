# [1202] 交换字符串中的元素

## Description


```md
https://leetcode.cn/problems/smallest-string-with-swaps/description/
* algorithms
* Medium (53.82%)
* Likes:    361
* Dislikes: -
* Testcase Example:  '"dcab"\n[[0,3],[1,2]]'
给你一个字符串 s，以及该字符串中的一些「索引对」数组 pairs，其中 pairs[i] = [a, b] 表示字符串中的两个索引（编号从 0 开始）。
你可以 任意多次交换 在 pairs 中任意一对索引处的字符。
返回在经过若干次交换后，s 可以变成的按字典序最小的字符串。

示例 1:
输入：s = "dcab", pairs = [[0,3],[1,2]]
输出："bacd"
解释：
交换 s[0] 和 s[3], s = "bcad"
交换 s[1] 和 s[2], s = "bacd"
示例 2：
输入：s = "dcab", pairs = [[0,3],[1,2],[0,2]]
输出："abcd"
解释：
交换 s[0] 和 s[3], s = "bcad"
交换 s[0] 和 s[2], s = "acbd"
交换 s[1] 和 s[2], s = "abcd"
示例 3：
输入：s = "cba", pairs = [[0,1],[1,2]]
输出："abc"
解释：
交换 s[0] 和 s[1], s = "bca"
交换 s[1] 和 s[2], s = "bac"
交换 s[0] 和 s[1], s = "abc"

提示：
1 <= s.length <= 10^5
0 <= pairs.length <= 10^5
0 <= pairs[i][0], pairs[i][1] < s.length
s 中只含有小写英文字母
Hint 1: Think of it as a graph problem.
Hint 2: Consider the pairs as connected nodes in the graph, what can you do with a connected component of indices ?
Hint 3: We can sort each connected component alone to get the lexicographically minimum string.

```

## Description (English)

You are given a string `s` and an array of pairs of indices `pairs` where `pairs[i] = [a, b]` indicates two indices (0-indexed) of the string.

You can swap the characters at any of these pairs of indices any number of times.

Return the lexicographically smallest string that `s` can be changed to after applying the swaps.

Example 1:
Input: s = "dcab", pairs = [[0,3],[1,2]]
Output: "bacd"
Explanation:
Swap s[0] and s[3], s = "bcad"
Swap s[1] and s[2], s = "bacd"

Example 2:
Input: s = "dcab", pairs = [[0,3],[1,2],[0,2]]
Output: "abcd"
Explanation:
Swap s[0] and s[3], s = "bcad"
Swap s[0] and s[2], s = "acbd"
Swap s[1] and s[2], s = "abcd"

Example 3:
Input: s = "cba", pairs = [[0,1],[1,2]]
Output: "abc"
Explanation:
Swap s[0] and s[1], s = "bca"
Swap s[1] and s[2], s = "bac"
Swap s[0] and s[1], s = "abc"

Constraints:
1 <= s.length <= 10^5
0 <= pairs.length <= 10^5
0 <= pairs[i][0], pairs[i][1] < s.length
s consists of lowercase English letters only.

## Approach

关键观察：交换操作满足传递性。若索引 a 与 b 可交换、b 与 c 可交换，则通过若干次交换，同一连通分量内的字符可以任意重排（交换生成对称群）。因此：

1. 用并查集（Union-Find，路径压缩 + 按大小合并）把所有 pairs 中的索引对合并，得到若干连通分量。
2. 按根节点把索引分组。
3. 对每个分量：将索引升序排序、将对应字符升序排序，然后把排序后的字符依次放回排序后的索引位置。这样每个分量内部达到字典序最小，且分量之间互不影响，全局即为字典序最小字符串。

复杂度：时间 O((n + m)·α(n) + n·log n)（n 为字符串长度，m 为 pairs 数量，排序占主导）；空间 O(n)。

## Solution

[SourceCode](./solution.js)
