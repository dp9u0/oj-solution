# [2086] 喂食仓鼠的最小食物桶数

## Description


```md
https://leetcode.cn/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/
* algorithms
* Medium (49.91%)
* Likes:    51
* Dislikes: -
* Testcase Example:  '"H..H"'
给你一个下标从 0 开始的字符串 hamsters ，其中 hamsters[i]  要么是：
'H' 表示有一个仓鼠在下标 i ，或者
'.' 表示下标 i 是空的。
你将要在空的位置上添加一定数量的食物桶来喂养仓鼠。如果仓鼠的左边或右边至少有一个食物桶，就可以喂食它。更正式地说，如果你在位置 i - 1 或者 i + 1 放置一个食物桶，就可以喂养位置为 i 处的仓鼠。
在 空的位置 放置食物桶以喂养所有仓鼠的前提下，请你返回需要的 最少 食物桶数。如果无解请返回 -1 。

示例 1：
输入：hamsters = "H..H"
输出：2
解释：
我们可以在下标为 1 和 2 处放食物桶。
可以发现如果我们只放置 1 个食物桶，其中一只仓鼠将得不到喂养。
示例 2：
输入：street = ".H.H."
输出：1
解释：
我们可以在下标为 2 处放置一个食物桶。
示例 3：
输入：street = ".HHH."
输出：-1
解释：
如果我们如图那样在每个空位放置食物桶，下标 2 处的仓鼠将吃不到食物。

提示：
1 <= hamsters.length <= 105
hamsters[i] 要么是 'H' ，要么是 '.' 。
Hint 1: When is it impossible to feed all the hamsters?
Hint 2: When one or more hamsters do not have an empty space adjacent to it.
Hint 3: Assuming all previous hamsters are fed. If there is a hamster at index i and you are able to place a bucket at index i - 1 or i + 1, where should you put it?
Hint 4: It is always better to place a bucket at index i + 1 because it can feed the next hamster as well.

```

## Description (English)

You are given a 0-indexed string `hamsters` where `hamsters[i]` is either:

- `'H'` indicating that a hamster is at index `i`, or
- `'.'` indicating that index `i` is empty.

You will add some number of food buckets at the empty positions to feed the hamsters. A hamster can be fed if there is at least one food bucket to its left or to its right. More formally, if you place a food bucket at position `i - 1` or at position `i + 1`, the hamster at position `i` can be fed.

Return the minimum number of food buckets required to feed all the hamsters, or `-1` if it is impossible.

Example 1:
Input: hamsters = "H..H"
Output: 2
Explanation: We can place food buckets at indices 1 and 2. Any single bucket would leave one hamster unfed.

Example 2:
Input: hamsters = ".H.H."
Output: 1
Explanation: We can place a food bucket at index 2.

Example 3:
Input: hamsters = ".HHH."
Output: -1
Explanation: The hamster at index 2 can never be fed because both of its neighbors are hamsters.

Constraints:
- 1 <= hamsters.length <= 10^5
- hamsters[i] is either 'H' or '.'.

## Approach

Greedy, scan left to right:

- For each hamster at index `i`, first check if it is already fed by a bucket placed at `i - 1` (marked while handling the hamster at `i - 2`); if so, skip.
- Otherwise, prefer placing a bucket at `i + 1` if that position is empty and in bounds — a bucket to the right can also feed the next hamster (`i + 2`), so it is never worse than one to the left.
- If `i + 1` is unavailable, fall back to placing a bucket at `i - 1` (empty and in bounds). This never hurts earlier hamsters: if a hamster existed at `i - 1`, this position would not be empty.
- If neither side can host a bucket, the hamster is unfed — return `-1` (e.g. any `HH` / `HHH` adjacency).

Placed buckets are marked `'B'` on a char array so later hamsters see them.

Complexity: O(n) time, O(n) space for the working array.

## Solution

[SourceCode](./solution.js)
