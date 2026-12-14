# [1992] 找到所有的农场组

## Description


```md
https://leetcode.cn/problems/find-all-groups-of-farmland/description/
* algorithms
* Medium (63.82%)
* Likes:    31
* Dislikes: -
* Testcase Example:  '[[1,0,0],[0,1,1],[0,1,1]]'
给你一个下标从 0 开始，大小为 m x n 的二进制矩阵 land ，其中 0 表示一单位的森林土地，1 表示一单位的农场土地。
为了让农场保持有序，农场土地之间以矩形的 农场组 的形式存在。每一个农场组都 仅 包含农场土地。且题目保证不会有两个农场组相邻，也就是说一个农场组中的任何一块土地都 不会 与另一个农场组的任何一块土地在四个方向上相邻。
land 可以用坐标系统表示，其中 land 左上角坐标为 (0, 0) ，右下角坐标为 (m-1, n-1) 。请你找到所有 农场组 最左上角和最右下角的坐标。一个左上角坐标为 (r1, c1) 且右下角坐标为 (r2, c2) 的 农场组 用长度为 4 的数组 [r1, c1, r2, c2] 表示。
请你返回一个二维数组，它包含若干个长度为 4 的子数组，每个子数组表示 land 中的一个 农场组 。如果没有任何农场组，请你返回一个空数组。可以以 任意顺序 返回所有农场组。
示例 1：
输入：land = [[1,0,0],[0,1,1],[0,1,1]]
输出：[[0,0,0,0],[1,1,2,2]]
解释：
第一个农场组的左上角为 land[0][0] ，右下角为 land[0][0] 。
第二个农场组的左上角为 land[1][1] ，右下角为 land[2][2] 。
示例 2：
输入：land = [[1,1],[1,1]]
输出：[[0,0,1,1]]
解释：
第一个农场组左上角为 land[0][0] ，右下角为 land[1][1] 。
示例 3：
输入：land = [[0]]
输出：[]
解释：
没有任何农场组。

提示：
m == land.length
n == land[i].length
1 <= m, n <= 300
land 只包含 0 和 1 。
农场组都是 矩形 的形状。
Hint 1: Since every group of farmland is rectangular, the top left corner of each group will have the smallest x-coordinate and y-coordinate of any farmland in the group.
Hint 2: Similarly, the bottom right corner of each group will have the largest x-coordinate and y-coordinate of any farmland in the group.
Hint 3: Use DFS to traverse through different groups of farmlands and keep track of the smallest and largest x-coordinate and y-coordinates you have seen in each group.

```

## Description (English)

You are given a 0-indexed m x n binary matrix `land` where 0 represents a unit of forest land and 1 represents a unit of farmland.

To keep the farms organized, farmland is arranged in rectangular **groups** of farmland. Each group consists entirely of farmland, and no two groups are adjacent — no piece of land in one group is 4-directionally adjacent to any piece in another group.

Find the coordinates of the top-left and bottom-right corner of every group. A group with top-left corner (r1, c1) and bottom-right corner (r2, c2) is represented by the 4-length array [r1, c1, r2, c2]. Return a 2D array containing these groups in any order; return an empty array if there are no groups.

Examples:
- land = [[1,0,0],[0,1,1],[0,1,1]] → [[0,0,0,0],[1,1,2,2]]
- land = [[1,1],[1,1]] → [[0,0,1,1]]
- land = [[0]] → []

Constraints: 1 <= m, n <= 300; land contains only 0 and 1; groups are rectangular.

## Solution

思路：利用「农场组是矩形且互不相邻」的性质，无需 DFS/BFS 标记访问，一次扫描即可。

1. 矩形组的左上角 (r1, c1) 是唯一满足 `land[r][c] == 1` 且上方、左方邻居均为 0（或越界）的格子。扫描中遇到这样的格子即可确定一个新组的起点，同时天然避免重复计数（组内其他格子的上方或左方必为 1）。
2. 从起点向右沿第 r1 行扩展，直到 `land[r1][c2+1] == 0` 得到右边界 c2；向下沿第 c1 列扩展，直到 `land[r2+1][c1] == 0` 得到下边界 r2。由于组是矩形且互不相邻，这个扩张是精确的。
3. 记录 [r1, c1, r2, c2]，继续扫描。已扫过的组内部格子不会再次满足左上角条件，因此无需 visited 数组。

复杂度：每个格子最多被主扫描和一次扩张触及，时间 O(m·n)；除输出外额外空间 O(1)。

[SourceCode](./solution.js)
