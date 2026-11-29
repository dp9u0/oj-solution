# [1357] 每隔 n 个顾客打折

## Description


```md
https://leetcode.cn/problems/apply-discount-every-n-orders/description/
* algorithms
* Medium (58.33%)
* Likes:    21
* Dislikes: -
* Testcase Example:  '["Cashier","getBill","getBill","getBill","getBill","getBill","getBill","getBill"]\n' +
'[[3,50,[1,2,3,4,5,6,7],[100,200,300,400,300,200,100]],[[1,2],[1,2]],[[3,7],[10,10]],[[1,2,3,4,5,6,7],[1,1,1,1,1,1,1]],[[4],[10]],[[7,3],[10,10]],[[7,5,3,1,6,4,2],[10,10,10,9,9,9,7]],[[2,3,5],[5,3,2]]]'
超市里正在举行打折活动，每隔 n 个顾客会得到 discount 的折扣。
超市里有一些商品，第 i 种商品为 products[i] 且每件单品的价格为 prices[i] 。
结账系统会统计顾客的数目，每隔 n 个顾客结账时，该顾客的账单都会打折，折扣为 discount （也就是如果原本账单为 x ，那么实际金额会变成 x - (discount * x) / 100 ），然后系统会重新开始计数。
顾客会购买一些商品， product[i] 是顾客购买的第 i 种商品， amount[i] 是对应的购买该种商品的数目。
请你实现 Cashier 类：
Cashier(int n, int discount, int[] products, int[] prices) 初始化实例对象，参数分别为打折频率 n ，折扣大小 discount ，超市里的商品列表 products 和它们的价格 prices 。
double getBill(int[] product, int[] amount) 返回账单的实际金额（如果有打折，请返回打折后的结果）。返回结果与标准答案误差在 10^-5 以内都视为正确结果。

示例 1：
输入
["Cashier","getBill","getBill","getBill","getBill","getBill","getBill","getBill"]
[[3,50,[1,2,3,4,5,6,7],[100,200,300,400,300,200,100]],[[1,2],[1,2]],[[3,7],[10,10]],[[1,2,3,4,5,6,7],[1,1,1,1,1,1,1]],[[4],[10]],[[7,3],[10,10]],[[7,5,3,1,6,4,2],[10,10,10,9,9,9,7]],[[2,3,5],[5,3,2]]]
输出
[null,500.0,4000.0,800.0,4000.0,4000.0,7350.0,2500.0]
解释
Cashier cashier = new Cashier(3,50,[1,2,3,4,5,6,7],[100,200,300,400,300,200,100]);
cashier.getBill([1,2],[1,2]);                        // 返回 500.0, 账单金额为 = 1 * 100 + 2 * 200 = 500.
cashier.getBill([3,7],[10,10]);                      // 返回 4000.0
cashier.getBill([1,2,3,4,5,6,7],[1,1,1,1,1,1,1]);    // 返回 800.0 ，账单原本为 1600.0 ，但由于该顾客是第三位顾客，他将得到 50% 的折扣，所以实际金额为 1600 - 1600 * (50 / 100) = 800 。
cashier.getBill([4],[10]);                           // 返回 4000.0
cashier.getBill([7,3],[10,10]);                      // 返回 4000.0
cashier.getBill([7,5,3,1,6,4,2],[10,10,10,9,9,9,7]); // 返回 7350.0 ，账单原本为 14700.0 ，但由于系统计数再次达到三，该顾客将得到 50% 的折扣，实际金额为 7350.0 。
cashier.getBill([2,3,5],[5,3,2]);                    // 返回 2500.0

提示：
1 <= n <= 10^4
0 <= discount <= 100
1 <= products.length <= 200
1 <= products[i] <= 200
products 列表中 不会 有重复的元素。
prices.length == products.length
1 <= prices[i] <= 1000
1 <= product.length <= products.length
product[i] 在 products 出现过。
amount.length == product.length
1 <= amount[i] <= 1000
最多有 1000 次对 getBill 函数的调用。
返回结果与标准答案误差在 10^-5 以内都视为正确结果。
Hint 1: Keep track of the count of the customers.
Hint 2: Check if the count of the customers is divisible by n then apply the discount formula.

```

## Description (English)

A supermarket is running a sale: every n-th customer gets a `discount`.

The supermarket sells some products; the i-th product is `products[i]` and its unit price is `prices[i]`.

The checkout system counts customers. Every n-th customer's bill gets discounted by `discount` percent (i.e., if the bill is x, the actual amount becomes x - (discount * x) / 100), and then the system restarts counting.

A customer buys some products: `product[i]` is the i-th product purchased and `amount[i]` is the quantity purchased of it.

Implement the `Cashier` class:

- `Cashier(int n, int discount, int[] products, int[] prices)` initializes the object with the discount frequency n, the discount size discount, the product list products and their prices prices.
- `double getBill(int[] product, int[] amount)` returns the actual amount of the bill (apply the discount if due). Answers within 10^-5 of the true value are accepted.

Constraints:

- 1 <= n <= 10^4
- 0 <= discount <= 100
- 1 <= products.length <= 200, products has no duplicates, 1 <= products[i] <= 200
- prices.length == products.length, 1 <= prices[i] <= 1000
- 1 <= product.length <= products.length; every product[i] appeared in products
- amount.length == product.length, 1 <= amount[i] <= 1000
- At most 1000 calls to getBill

## Solution

模拟 + 哈希表（设计题）：

1. 构造函数中用哈希表 `priceMap` 记录 商品编号 → 单价，并初始化顾客计数器 `count = 0`。
2. 每次 `getBill` 时先 `count++`，遍历 product/amount 累加账单总额 bill。
3. 若 `count % n === 0`，该顾客享受折扣：`bill -= bill * discount / 100`（等价于 `bill * (1 - discount / 100)`）。
4. 返回 bill。

复杂度：构造 O(M)（M 为商品数），每次 getBill O(K)（K 为本次购买商品种数）。

[SourceCode](./solution.js)
