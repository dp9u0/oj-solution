# [1203] 项目管理

## Description


```md
https://leetcode.cn/problems/sort-items-by-groups-respecting-dependencies/description/
* algorithms
* Hard (60.19%)
* Likes:    260
* Dislikes: -
* Testcase Example:  '8\n2\n[-1,-1,1,0,0,1,0,-1]\n[[],[6],[5],[6],[3,6],[],[],[]]'
有 n 个项目，每个项目或者不属于任何小组，或者属于 m 个小组之一。group[i] 表示第 i 个项目所属的小组，如果第 i 个项目不属于任何小组，则 group[i] 等于 -1。项目和小组都是从零开始编号的。可能存在小组不负责任何项目，即没有任何项目属于这个小组。
请你帮忙按要求安排这些项目的进度，并返回排序后的项目列表：
同一小组的项目，排序后在列表中彼此相邻。
项目之间存在一定的依赖关系，我们用一个列表 beforeItems 来表示，其中 beforeItems[i] 表示在进行第 i 个项目前（位于第 i 个项目左侧）应该完成的所有项目。
如果存在多个解决方案，只需要返回其中任意一个即可。如果没有合适的解决方案，就请返回一个 空列表 。

示例 1：
输入：n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3,6],[],[],[]]
输出：[6,3,4,1,5,2,0,7]
示例 2：
输入：n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3],[],[4],[]]
输出：[]
解释：与示例 1 大致相同，但是在排序后的列表中，4 必须放在 6 的前面。

提示：
1 <= m <= n <= 3 * 104
group.length == beforeItems.length == n
-1 <= group[i] <= m - 1
0 <= beforeItems[i].length <= n - 1
0 <= beforeItems[i][j] <= n - 1
i != beforeItems[i][j]
beforeItems[i] 不含重复元素
Hint 1: Think of it as a graph problem.
Hint 2: We need to find a topological order on the dependency graph.
Hint 3: Build two graphs, one for the groups and another for the items.

```

## Solution

[SourceCode](./solution.js)

## Description (English)

There are `n` items, each belonging to one of `m` groups or to no group. `group[i]` is the group that item `i` belongs to; if item `i` belongs to no group, `group[i] == -1`. Items and groups are zero-indexed. A group may own no items.

Arrange the items so that:

- Items of the same group appear next to each other in the resulting list.
- There are dependencies between items given by `beforeItems`, where `beforeItems[i]` is the list of items that must be completed (placed to the left of item `i`) before item `i`.

Return any valid ordering, or an empty list if no solution exists.

Example 1:
Input: n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3,6],[],[],[]]
Output: [6,3,4,1,5,2,0,7]

Example 2:
Input: n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3],[],[4],[]]
Output: []
Explanation: Same as example 1, but here 4 must be somewhere to the left of 6.

Constraints:
- 1 <= m <= n <= 3 * 10^4
- group.length == beforeItems.length == n
- -1 <= group[i] <= m - 1
- 0 <= beforeItems[i].length <= n - 1
- 0 <= beforeItems[i][j] <= n - 1
- i != beforeItems[i][j]
- beforeItems[i] contains no duplicates

## 思路

两级拓扑排序（组级 + 项目级）：

1. **重编号**：把 `group[i] == -1` 的项目分配一个独占的新组号（`m + i`），这样每个"无组"项目自成一个组，保证它们彼此不相邻也没有组间约束。
2. **建两张图**：
   - 项目图：对每条依赖 `before -> i` 建边 `before -> i`，维护项目入度。
   - 组图：对每条依赖 `before -> i`，若 `group[before] != group[i]`，建边 `group[before] -> group[i]`（去重，避免重复入度），维护组入度。
3. **组级拓扑排序**（Kahn）：若存在环则无解，返回 `[]`。
4. **组内项目拓扑排序**：按组拓扑序遍历每个组，对组内项目只使用组内边跑 Kahn 排序。跨组依赖自动满足：组拓扑序保证 `group[before]` 的全部项目排在 `group[i]` 之前。若某组内出现环则无解，返回 `[]`。
5. 依次拼接各组的项目顺序即为答案。

复杂度：时间 `O(n + E)`（E 为依赖边数），空间 `O(n + E)`。
