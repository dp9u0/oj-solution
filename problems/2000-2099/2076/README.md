# [2076] 处理含限制条件的好友请求

## Description


```md
https://leetcode.cn/problems/process-restricted-friend-requests/description/
* algorithms
* Hard (57.20%)
* Likes:    50
* Dislikes: -
* Testcase Example:  '3\n[[0,1]]\n[[0,2],[2,1]]'
给你一个整数 n ，表示网络上的用户数目。每个用户按从 0 到 n - 1 进行编号。
给你一个下标从 0 开始的二维整数数组 restrictions ，其中 restrictions[i] = [xi, yi] 意味着用户 xi 和用户 yi 不能 成为 朋友 ，不管是 直接 还是通过其他用户 间接 。
最初，用户里没有人是其他用户的朋友。给你一个下标从 0 开始的二维整数数组 requests 表示好友请求的列表，其中 requests[j] = [uj, vj] 是用户 uj 和用户 vj 之间的一条好友请求。
如果 uj 和 vj 可以成为 朋友 ，那么好友请求将会 成功 。每个好友请求都会按列表中给出的顺序进行处理（即，requests[j] 会在 requests[j + 1] 前）。一旦请求成功，那么对所有未来的好友请求而言， uj 和 vj 将会 成为直接朋友 。
返回一个 布尔数组 result ，其中元素遵循此规则：如果第 j 个好友请求 成功 ，那么 result[j] 就是 true ；否则，为 false 。
注意：如果 uj 和 vj 已经是直接朋友，那么他们之间的请求将仍然 成功 。

示例 1：
输入：n = 3, restrictions = [[0,1]], requests = [[0,2],[2,1]]
输出：[true,false]
解释：
请求 0 ：用户 0 和 用户 2 可以成为朋友，所以他们成为直接朋友。
请求 1 ：用户 2 和 用户 1 不能成为朋友，因为这会使 用户 0 和 用户 1 成为间接朋友 (1--2--0) 。
示例 2：
输入：n = 3, restrictions = [[0,1]], requests = [[1,2],[0,2]]
输出：[true,false]
解释：
请求 0 ：用户 1 和 用户 2 可以成为朋友，所以他们成为直接朋友。
请求 1 ：用户 0 和 用户 2 不能成为朋友，因为这会使 用户 0 和 用户 1 成为间接朋友 (0--2--1) 。
示例 3：
输入：n = 5, restrictions = [[0,1],[1,2],[2,3]], requests = [[0,4],[1,2],[3,1],[3,4]]
输出：[true,false,true,false]
解释：
请求 0 ：用户 0 和 用户 4 可以成为朋友，所以他们成为直接朋友。
请求 1 ：用户 1 和 用户 2 不能成为朋友，因为他们之间存在限制。
请求 2 ：用户 3 和 用户 1 可以成为朋友，所以他们成为直接朋友。
请求 3 ：用户 3 和 用户 4 不能成为朋友，因为这会使 用户 0 和 用户 1 成为间接朋友 (0--4--3--1) 。

提示：
2 <= n <= 1000
0 <= restrictions.length <= 1000
restrictions[i].length == 2
0 <= xi, yi <= n - 1
xi != yi
1 <= requests.length <= 1000
requests[j].length == 2
0 <= uj, vj <= n - 1
uj != vj
Hint 1: For each request, we could loop through all restrictions. Can you think of doing a check-in close to O(1)?
Hint 2: Could you use Union Find?

```

## Description (English)

You are given an integer `n` representing the number of users on a network. Users are numbered from `0` to `n - 1`.

You are given a 0-indexed 2D integer array `restrictions`, where `restrictions[i] = [xi, yi]` means that user `xi` and user `yi` **cannot** become friends, either directly or indirectly through other users.

Initially, no user is friends with any other user. You are also given a 0-indexed 2D integer array `requests` representing a list of friend requests, where `requests[j] = [uj, vj]` is a friend request between user `uj` and user `vj`.

If `uj` and `vj` can become friends, the friend request **succeeds**. Each friend request is processed in the order given in the list (i.e., `requests[j]` is processed before `requests[j + 1]`). Once a request succeeds, `uj` and `vj` become direct friends for all future friend requests.

Return a boolean array `result`, where `result[j]` is `true` if the `j`-th friend request **succeeds**, and `false` otherwise.

Note: If `uj` and `vj` are already direct friends, the request between them will still succeed.

## Approach

**Union-Find (并查集) + 逐请求校验限制。**

核心观察：朋友关系具有传递性，"直接或间接朋友" 正好对应并查集中的连通分量。限制条件 `(x, y)` 被违反，当且仅当某次合并后 `x` 与 `y` 落入同一分量。

处理第 `j` 个请求 `(u, v)` 时：

1. 求 `ru = find(u)`，`rv = find(v)`。
2. 遍历所有限制 `(x, y)`，若 `(find(x), find(y))` 恰好等于 `(ru, rv)` 或 `(rv, ru)`，说明合并 `ru` 与 `rv` 会使 `x`、`y` 间接连通，请求必须拒绝。
3. 无任何限制被触碰：合并 `ru` 与 `rv`，结果记 `true`；否则不合并，记 `false`。
4. 特例：若 `u`、`v` 已在同一分量（`ru == rv`），按题意请求依然成功，直接记 `true`（无需检查限制，因为状态未变化）。

复杂度：设 R = restrictions.length, K = requests.length，预处理 O(n)，每个请求 O(R·α(n)) 校验，总计 O(n + K·R·α(n)) ≈ 10^6 次操作（n, R, K ≤ 1000），轻松通过。

数据规模下这就是最优实用解法；若限制数更大，可将 `(root_x, root_y)` 对哈希到集合中，使每次校验近似 O(1)。
