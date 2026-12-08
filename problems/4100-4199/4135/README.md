# [4135] 到达目标单元格的最少步数

## Description


```md
https://leetcode.cn/problems/minimum-steps-to-target-cell/description/
* algorithms
* Medium (56.70%)
* Likes:    3
* Dislikes: -
* Testcase Example:  '[[3,12,0],[0,3,8]]\r\n[1,2]\r'
给你一个大小为 m × n 的二维整数数组 grid 和一个长度为 2 的整数数组 target，其中 target = [tr, tc] 表示目标单元格。
每个单元格 (r, c) 都有四个方向：上、下、左和右。开放方向表示可以穿过单元格在该方向上的边，封闭方向则无法通行。这些方向由一个 4 位整数掩码 grid[r][c] 定义，其中置位表示对应方向开放：


位下标
值
方向




0
1
上


1
2
右


2
4
下


3
8
左


你可以沿开放方向从一个单元格移动到相邻单元格。对于任意两个相邻单元格，它们的公共边在两个单元格中要么都开放，要么都封闭。
你只能从具有朝向网格外部的开放方向的边界单元格进入网格。进入网格或在相邻单元格之间移动一次，均计为 1 步。
返回到达单元格 target 所需的 最少 步数。如果无法到达，则返回 -1。

示例 1：
​​​​​​​
输入： grid = [[3,12,0],[0,3,8]], target = [1,2]
输出： 4
解释：
路径上相关单元格的开放方向如下：
grid[0][0] = 3 (0011) → 上、右。由于第 0 行位于网格的上边界，向上的开放方向朝向网格外部，因此可以从这里进入。
grid[0][1] = 12 (1100) → 下、左。
grid[1][1] = 3 (0011) → 上、右。
grid[1][2] = 8 (1000) → 左。
到达 target = [1, 2] 的最优路径如下：
从网格外部穿过单元格 (0, 0) 开放的上边进入该单元格（1 步）。
向右移动到单元格 (0, 1)（1 步）。
向下移动到单元格 (1, 1)（1 步）。
向右移动到单元格 (1, 2)（1 步）。
因此，答案为 4。
示例 2：
​​​​​​​
输入： grid = [[6,12],[3,9]], target = [1,1]
输出： -1
解释：
各单元格的开放方向如下：
grid[0][0] = 6 (0110) → 右、下。
grid[0][1] = 12 (1100) → 下、左。
grid[1][0] = 3 (0011) → 上、右。
grid[1][1] = 9 (1001) → 上、左。
所有开放方向都通向相邻单元格，没有任何开放方向朝向网格外部。由于没有合法的入口，无法到达目标单元格。
示例 3：
输入： grid = [[1]], target = [0,0]
输出： 1
解释：
单元格 (0, 0) 的值为 1（向上开放）。由于第 0 行位于网格的上边界，这个方向朝向网格外部。直接进入该单元格，只需 1 步即可到达目标。

提示：
1 <= m == grid.length, n == grid[i].length <= 1000
1 <= m * n <= 105
0 <= grid[r][c] <= 15
target = [tr, tc]
0 <= tr < m
0 <= tc < n
对于任意两个相邻单元格，它们的公共边在两个单元格中要么都开放，要么都封闭。
Hint 1: All connections between adjacent cells are bidirectional with weight equals to 1. Reverse the journey: start at target and find the shortest path outside the grid. (We could also run multi-source BFS)
Hint 2: Run BFS from target with distance 0, following the open directions indicated by each cell's bitmask.
Hint 3: When an open direction leads outside the grid, return the current distance plus 1. If BFS finishes without finding one, return -1.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an `m x n` 2D integer array `grid` and a 2-element integer array `target = [tr, tc]`.

Each cell `(r, c)` has four directions (up, right, down, left). An open direction means you may cross the cell's edge in that direction; a closed direction is impassable. Directions are defined by a 4-bit mask `grid[r][c]`, where a set bit means open:

| bit | value | direction |
|-----|-------|-----------|
| 0 | 1 | up |
| 1 | 2 | right |
| 2 | 4 | down |
| 3 | 8 | left |

You may move between adjacent cells along open directions. For any two adjacent cells, their shared edge is either open in both or closed in both.

You may only enter the grid through a boundary cell having an open direction facing outside. Entering the grid or moving between adjacent cells each costs 1 step.

Return the minimum number of steps to reach `target`, or `-1` if impossible.

**Examples:**

```
Input: grid = [[3,12,0],[0,3,8]], target = [1,2]  ->  Output: 4
Input: grid = [[6,12],[3,9]], target = [1,1]      ->  Output: -1
Input: grid = [[1]], target = [0,0]               ->  Output: 1
```

**Constraints:** `1 <= m, n <= 1000`, `1 <= m*n <= 10^5`, `0 <= grid[r][c] <= 15`

---

## Approach

逆向 BFS（等价于从所有合法入口出发的多源 BFS）：从 `target` 距离 0 出发，沿当前格掩码的开放方向外扩；扩展目标在网格内则入队距离 +1，指向网格外则「从外部进入该格」需 `dist + 1` 步。BFS 出队顺序距离非递减，首次遇到朝外开放边时的 `dist + 1` 即最小步数，直接返回；队列耗尽仍未遇到则 -1。

- 时间复杂度：O(m·n)。
- 空间复杂度：O(m·n)。
