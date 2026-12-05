# [2097] 合法重新排列数对

## Description


```md
https://leetcode.cn/problems/valid-arrangement-of-pairs/description/
* algorithms
* Hard (44.01%)
* Likes:    64
* Dislikes: -
* Testcase Example:  '[[5,1],[4,5],[11,9],[9,4]]'
给你一个下标从 0 开始的二维整数数组 pairs ，其中 pairs[i] = [starti, endi] 。如果 pairs 的一个重新排列，满足对每一个下标 i （ 1 <= i < pairs.length ）都有 endi-1 == starti ，那么我们就认为这个重新排列是 pairs 的一个 合法重新排列 。
请你返回 任意一个 pairs 的合法重新排列。
注意：数据保证至少存在一个 pairs 的合法重新排列。

示例 1：
输入：pairs = [[5,1],[4,5],[11,9],[9,4]]
输出：[[11,9],[9,4],[4,5],[5,1]]
解释：
输出的是一个合法重新排列，因为每一个 endi-1 都等于 starti 。
end0 = 9 == 9 = start1
end1 = 4 == 4 = start2
end2 = 5 == 5 = start3
示例 2：
输入：pairs = [[1,3],[3,2],[2,1]]
输出：[[1,3],[3,2],[2,1]]
解释：
输出的是一个合法重新排列，因为每一个 endi-1 都等于 starti 。
end0 = 3 == 3 = start1
end1 = 2 == 2 = start2
重新排列后的数组 [[2,1],[1,3],[3,2]] 和 [[3,2],[2,1],[1,3]] 都是合法的。
示例 3：
输入：pairs = [[1,2],[1,3],[2,1]]
输出：[[1,2],[2,1],[1,3]]
解释：
输出的是一个合法重新排列，因为每一个 endi-1 都等于 starti 。
end0 = 2 == 2 = start1
end1 = 1 == 1 = start2

提示：
1 <= pairs.length <= 105
pairs[i].length == 2
0 <= starti, endi <= 109
starti != endi
pairs 中不存在一模一样的数对。
至少 存在 一个合法的 pairs 重新排列。
Hint 1: Could you convert this into a graph problem?
Hint 2: Consider the pairs as edges and each number as a node.
Hint 3: We have to find an Eulerian path of this graph. Hierholzer’s algorithm can be used.

```

## Description (English)

You are given a 0-indexed 2D integer array `pairs` where `pairs[i] = [starti, endi]`. An arrangement of `pairs` is valid if for every index `i` where `1 <= i < pairs.length`, we have `endi-1 == starti`.

Return any valid arrangement of `pairs`.

Note: The data guarantees that at least one valid arrangement of `pairs` exists.

Example 1:
Input: pairs = [[5,1],[4,5],[11,9],[9,4]]
Output: [[11,9],[9,4],[4,5],[5,1]]
Explanation: end0 = 9 == 9 = start1, end1 = 4 == 4 = start2, end2 = 5 == 5 = start3.

Example 2:
Input: pairs = [[1,3],[3,2],[2,1]]
Output: [[1,3],[3,2],[2,1]]
Explanation: end0 = 3 == 3 = start1, end1 = 2 == 2 = start2.

Example 3:
Input: pairs = [[1,2],[1,3],[2,1]]
Output: [[1,2],[2,1],[1,3]]
Explanation: end0 = 2 == 2 = start1, end1 = 1 == 1 = start2.

Constraints:
- 1 <= pairs.length <= 10^5
- pairs[i].length == 2
- 0 <= starti, endi <= 10^9
- starti != endi
- No two pairs are identical.
- At least one valid arrangement exists.

## Approach

把每个数看作图的节点，每个数对 `[u, v]` 看作一条从 `u` 指向 `v` 的有向边。「合法重新排列」等价于：依次走过所有边，且前一条边的终点是后一条边的起点 —— 即求这个有向图的**欧拉路径**（数据保证存在）。

用 **Hierholzer 算法**（迭代版，避免 10^5 规模下的递归爆栈）：

1. 建图：`adj[u]` 存所有 `u` 的出边邻接点（用数组从尾部 pop，O(1) 取边）；同时统计每个节点的入度 `in` 与出度 `out`。
2. 确定起点：
   - 存在某节点 `out - in == 1`，该节点是欧拉路径的唯一起点；
   - 若所有节点 `in == out`，图存在欧拉回路，从任意节点（如 `pairs[0][0]`）出发。
3. 迭代 Hierholzer：栈顶节点若还有未用出边，取出一条边压入下一节点；否则弹栈并记录节点到 `path`。
4. `path` 反转后得到欧拉路径的节点序列，相邻节点组成答案数对 `[path[i], path[i+1]]`。

复杂度：时间 O(n)（n 为数对数，建图与遍历各一遍）；空间 O(n)。

## Solution

[SourceCode](./solution.js)
