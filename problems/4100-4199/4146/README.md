# [4146] 切换和衰减惩罚下的最大得分 I

## Description


```md
https://leetcode.cn/problems/maximum-score-with-switching-and-decay-penalties-i/description/
* algorithms
* Medium (53.75%)
* Likes:    1
* Dislikes: -
* Testcase Example:  '[[9,2,1],[8,3,1],[2,7,1],[9,2,1]]\n[[0,1,6],[1,0,6],[6,6,0]]\n[4,1,1]'
给你一个大小为 n x 3 的二维整数数组 events，一个 3 x 3 的整数矩阵 transitionCost，以及一个长度为 3 的整数数组 decay。
一共有 n 个时间步骤，编号为 0 到 n - 1。在每一个步骤中，你 恰好处于 3 个状态中的一个，分别标记为 0、1 和 2。在步骤 i 处于状态 s 可以获得 events[i][s] 分。
步骤 0 的状态由你自由选择，且不需要支付任何代价。
对于从 1 到 n - 1 的每个步骤 i，设 prev 为步骤 i - 1 的状态，cur 为步骤 i 的状态。你必须在步骤 i 支付 恰好一种 惩罚：
如果 cur != prev，你需要支付 transitionCost[prev][cur]。
如果 cur == prev，你需要支付 decay[cur] * k，其中 k 是满足步骤 i - k 到步骤 i - 1 全部 处于状态 cur 的 最大 整数。
你的 得分 是获得的所有分数 减去 支付的所有 惩罚 的总和。
返回你能获得的 最大 得分。
请注意，transitionCost 不一定是 对称 的。

示例 1：
输入： events = [[9,2,1],[8,3,1],[2,7,1],[9,2,1]], transitionCost = [[0,1,6],[1,0,6],[6,6,0]], decay = [4,1,1]
输出： 27
解释：
选择状态 [0, 0, 1, 0]。


步骤
状态
得分
惩罚
累积得分




0
0
9
0 (免费)
9


1
0
8
4 (保持, k = 1)
13


2
1
7
1 (切换)
19


3
0
9
1 (切换)
27


因此，答案是 27。
示例 2：
输入： events = [[5,1,1],[1,8,1],[5,1,1]], transitionCost = [[0,2,9],[9,0,9],[9,9,0]], decay = [1,1,1]
输出： 11
解释：
选择状态 [0, 1, 1]。


步骤
状态
得分
惩罚
累积得分




0
0
5
0 (免费)
5


1
1
8
2 (切换)
11


2
1
1
1 (保持, k = 1)
11


因此，答案是 11。
示例 3：
输入： events = [[6,2,1],[6,2,1],[6,2,1]], transitionCost = [[0,9,9],[9,0,9],[9,9,0]], decay = [1,1,1]
输出： 15
解释：
选择状态 [0, 0, 0]。


步骤
状态
得分
惩罚
累积得分




0
0
6
0 (免费)
6


1
0
6
1 (保持, k = 1)
11


2
0
6
2 (保持, k = 2)
15


因此，答案是 15。
示例 4：
输入： events = [[-1,-4,-4],[-1,-4,-4]], transitionCost = [[0,5,5],[5,0,5],[5,5,0]], decay = [3,3,3]
输出： -5
解释：
选择状态 [0, 0]。


步骤
状态
得分
惩罚
累积得分




0
0
-1
0 (免费)
-1


1
0
-1
3 (保持, k = 1)
-5


因此，答案是 -5。

提示：
1 <= n == events.length <= 1000
events[i].length == 3
-105 <= events[i][j] <= 105
transitionCost.length == transitionCost[u].length == 3
0 <= transitionCost[u][v] <= 109
transitionCost[u][u] == 0
decay.length == 3
0 <= decay[s] <= 105
Hint 1: Maintain the maximum score after processing each step, considering the current state and the length of its consecutive streak.
Hint 2: Consider the two possible transitions: staying in the current state and switching to a different state.
Hint 3: Precompute the maximum score across all streak lengths for each state to optimize switching transitions.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an `n x 3` integer array `events`, a `3 x 3` matrix `transitionCost`, and an array `decay` of length 3.

There are `n` time steps (0 to n-1). At each step you are in exactly one of 3 states (0/1/2); being in state `s` at step `i` earns `events[i][s]` points. The state at step 0 is free to choose.

For each step `i ≥ 1` with previous state `prev` and current state `cur`, you pay exactly one penalty:
- If `cur != prev`: `transitionCost[prev][cur]`.
- If `cur == prev`: `decay[cur] * k`, where `k` is the largest integer such that steps `i-k .. i-1` are all in state `cur`.

Score = total points − total penalties. Return the maximum score.

**Examples:**

```
events = [[9,2,1],[8,3,1],[2,7,1],[9,2,1]], tc = [[0,1,6],[1,0,6],[6,6,0]], decay = [4,1,1]  ->  27
events = [[5,1,1],[1,8,1],[5,1,1]], tc = [[0,2,9],[9,0,9],[9,9,0]], decay = [1,1,1]        ->  11
events = [[6,2,1],[6,2,1],[6,2,1]], tc = [[0,9,9],[9,0,9],[9,9,0]], decay = [1,1,1]        ->  15
events = [[-1,-4,-4],[-1,-4,-4]], tc = [[0,5,5],[5,0,5],[5,5,0]], decay = [3,3,3]          ->  -5
```

**Constraints:** `1 <= n <= 1000`, `|events[i][j]| <= 10^5`, `0 <= transitionCost[u][v] <= 10^9`（对角为 0）, `0 <= decay[s] <= 10^5`

---

## Approach

**DP（状态 × 连续串长）**：`dp[s][k]` = 处理到当前步、处于状态 `s`、连续保持 `s` 共 `k` 步（含当前步）的最大得分（含当前步惩罚）。步 0：`dp[s][1] = events[0][s]`。

转移（步 i，由步 i-1）：
- **保持** `s`：惩罚 `decay[s] * k`（k 为步 i-1 的串长，即「i-k..i-1 全为 s」），新串长 `k+1`：`nxt[s][k+1] = dp[s][k] + events[i][s] - decay[s]*k`。
- **切换** `s→t`：惩罚 `transitionCost[s][t]`，新串长 1，用各状态的串长最大值 `best[s]` O(1) 转移。

滚动数组，时间 O(9n²)（n=1000 约 9×10⁶），空间 O(n)。
