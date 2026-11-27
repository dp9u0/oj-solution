# [3947] 购买最多物品数目 II

## Description


```md
https://leetcode.cn/problems/maximum-number-of-items-from-sale-ii/description/
* algorithms
* Medium (49.91%)
* Likes:    4
* Dislikes: -
* Testcase Example:  '[[1,6],[2,4],[3,5]]\n19'
给你一个二维整数数组 items，其中 items[i] = [factori, pricei] 表示下标为 i 的物品。同时给你一个整数 budget。
每种物品都有无限个可供购买。你可以购买任意数量的任意物品，但购买物品的总花费最多为 budget。
购买物品后，你可以根据以下规则获得免费的物品：
购买的每一份物品 i 最多 可以让你获得 一份 免费的其他物品 j。
免费物品必须满足 i != j 且 factori 可以整除 factorj。
对于每个有序对 (i, j)，无论你购买了多少个物品 i，你从物品 i 的购买中 最多只能一次 免费获得物品 j。
如果免费物品 j 是通过购买不同种类的物品获得的，那么同一种物品 j 可以被免费获得多次。
返回你在购买物品花费最多为 budget 的前提下，能够获得的 物品最大总数 ，包括购买的物品和免费的物品。

示例 1：
输入： items = [[1,6],[2,4],[3,5]], budget = 19
输出： 5
解释：
你可以购买 2 个物品 0 和 1 个物品 1，总花费为 2 * 6 + 4 = 16，不超过 budget = 19。
购买的其中 1 个物品 0 可以免费获得 1 个物品 1，因为 factor0 = 1 可以整除 factor1 = 2。
购买的另一个物品 0 可以免费获得 1 个物品 2，因为 factor0 = 1 可以整除 factor2 = 3。
你最终拥有 3 个购买的物品和 2 个免费物品，总共 5 个物品。
示例 2：
输入： items = [[2,8],[1,10],[6,6],[4,12],[5,20],[5,17]], budget = 35
输出： 7
解释：
你可以购买 2 个物品 0、1 个物品 1 以及 1 个物品 2，总花费为 2 * 8 + 10 + 6 = 32，不超过 budget = 35。
购买的其中 1 个物品 0 可以免费获得 1 个物品 2，因为 factor0 = 2 可以整除 factor2 = 6。
购买的另一个物品 0 可以免费获得 1 个物品 3，因为 factor0 = 2 可以整除 factor3 = 4。
购买的 1 个物品 1 可以免费获得 1 个物品 2，因为 factor1 = 1 可以整除 factor2 = 6。
购买物品 2 没有获得免费物品，因为 factor2 = 6 不能整除任何其他物品的 factor。
你最终拥有 4 个购买的物品和 3 个免费物品，总共 7 个物品。

提示：
1 <= items.length <= 105
items[i] = [factori, pricei]
1 <= factori <= items.length
1 <= pricei <= 109
1 <= budget <= 109
Hint 1: For each item i, compute gain[i] = number of other items j such that factor[i] divides factor[j]. This can be done by counting factors and iterating over multiples.
Hint 2: If you buy c copies of item i, it contributes
c + min(c, gain[i]) total copies, because only the first gain[i] purchased copies can be matched to distinct free items.
Hint 3: View purchases as marginal units: for item i, the first gain[i] copies have value 2 each, and all later copies have value 1 each.
Hint 4: Since extra value-1 copies should always be bought from the cheapest item, the main task is to choose the cheapest useful value-2 marginal units. Sort item types by price and process their gain[i] boosted copies in batches rather than expanding them one by one.

```

## Solution

[SourceCode](./solution.js)

## Description (English)

You are given a 2D integer array `items` where `items[i] = [factor_i, price_i]` represents the i-th item, and an integer `budget`.

Each item has infinitely many copies available for purchase. You may buy any number of copies of any items, as long as the total cost of purchases does not exceed `budget`.

After purchasing, you obtain free items according to the following rules:

- Each purchased copy of item `i` can grant at most one free copy of another item `j`.
- A free item `j` must satisfy `j != i` and `factor_i` divides `factor_j`.
- For each ordered pair `(i, j)`, no matter how many copies of item `i` you buy, you can obtain item `j` for free at most once from purchases of item `i`.
- If free copies of item `j` come from purchases of different kinds of items, then item `j` can be obtained for free multiple times (once per distinct purchased kind).

Return the maximum total number of items you can obtain (purchased plus free) given that the total cost of purchases is at most `budget`.

Example 1:

```
Input: items = [[1,6],[2,4],[3,5]], budget = 19
Output: 5
Explanation: Buy 2 copies of item 0 and 1 copy of item 1, total cost 2*6+4 = 16 <= 19.
One purchased copy of item 0 grants a free copy of item 1 (1 divides 2), the other grants a free copy of item 2 (1 divides 3).
Total: 3 purchased + 2 free = 5 items.
```

Example 2:

```
Input: items = [[2,8],[1,10],[6,6],[4,12],[5,20],[5,17]], budget = 35
Output: 7
Explanation: Buy 2 of item 0, 1 of item 1, 1 of item 2, cost 32 <= 35.
Purchases of item 0 grant free copies of items 2 and 3; purchase of item 1 grants a free copy of item 2.
Total: 4 purchased + 3 free = 7 items.
```

Constraints:

- `1 <= items.length <= 10^5`
- `items[i] = [factor_i, price_i]`
- `1 <= factor_i <= items.length`
- `1 <= price_i <= 10^9`
- `1 <= budget <= 10^9`

## Approach

**Key observations:**

1. 与第 I 版不同，免费物品按有序对 `(i, j)` 限购一次：买 `c` 份物品 `i`，最多匹配 `min(c, gain_i)` 个免费物品，其中 `gain_i = #{ j != i : factor_i 整除 factor_j }`（同因子的其他物品也算）。所以买 `c` 份物品 `i` 贡献 `c + min(c, gain_i)` 个物品。
2. 边际价值视角：物品 `i` 的前 `gain_i` 份拷贝每份价值 2（自身 + 1 免费），之后的拷贝每份只价值 1。
3. 交换论证：价值 1 的多余拷贝总是从最便宜 `pMin` 的物品买（换成更便宜的只会不亏）。于是方案形如「若干价值 2 的份额 + 剩余预算按 `pMin` 买价值 1 的拷贝」：`ans = 2K + floor((budget - C) / pMin)`，其中 `K` 为选的价值 2 份额数，`C` 为其总花费。
4. 固定 `K` 时份额越便宜越好；固定 `K` 每增一份价值 2 份额的增量 ∈ `{2 - floor(c/pMin), 2 - floor(c/pMin) - 1}`，故价格 `< 2*pMin`（floor=1）的份额增量 ≥ 0 应全拿，价格 ≥ `2*pMin` 的增量 ≤ 0 不拿。按价格排序批量取，直到 `c >= 2*pMin` 或预算放不下。

**Algorithm:**

1. 因子计数 + 倍数筛（`factor_i <= n`）：`cnt[f]` 后对每个出现过的 `f` 累加 `cnt[f] + cnt[2f] + ...` 减 1 得 `gain`，调和级数 `O(n log n)`。
2. 按 `gain > 0` 的物品把 `(price, gain)` 聚合成批次（同一价格合并 gain，避免逐份展开），价格升序遍历：`t = min(g, floor((budget - C) / price))`，`t == 0` 或 `price >= 2*pMin` 时停止。
3. 答案 `= 2K + floor((budget - C) / pMin)`。

**Complexity:** 预处理 `O(n log n)`，排序 `O(n log n)`，贪心 `O(n)`。空间 `O(n)`。已用 `n <= 5`、`budget <= 80` 的暴力枚举对拍 20000 组随机数据验证贪心正确性。
