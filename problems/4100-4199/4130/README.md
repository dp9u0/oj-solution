# [4130] 获得糖果需要的时间

## Description


```md
https://leetcode.cn/problems/time-needed-to-receive-candy/description/
* algorithms
* Medium (43.58%)
* Dislikes: -
* Testcase Example:  '9\r\n15\r'
给你两个整数 numAdults 和 numChildren。
一家糖果店有两个队列。成人队列里有 numAdults 个成人，而儿童队列里有 numChildren 个儿童，后面还跟着一个名叫 Bob 的孩子，总共有 numChildren + 1 个儿童。
每过 5 分钟（从时间 0 开始），糖果店会打开一袋装有 12 颗糖果的袋子，并立即将它们分发给队列最前面的人，每人分得一颗糖。每个人在收到糖果后会离开队列。
每袋糖果的分配规则如下：
8 颗糖果分给儿童队列，4 颗糖果分给成人队列。
如果任一队列的人数少于其分配的份额，多余的糖果将分配给另一个队列。
每个人在领到一颗糖果后离开队列。两条队列都为空后剩下的糖果则不再使用。
返回 Bob 收到糖果的时间（以分钟为单位）。

示例 1:
输入：numAdults = 9, numChildren = 15
输出：5
解释：
在 time = 0 时，第一袋糖果分发给了 4 个成人和 8 个儿童。
分发后，成人队列中还剩 5 个成人，儿童队列中在 Bob 之前还剩 7 个儿童，这使得他成为儿童队列中的第 8 个儿童。
在 time = 5 时，第二袋糖果被打开，Bob 收到了一颗糖果。因此，答案是 5。
示例 2:
输入：numAdults = 6, numChildren = 16
输出：5
解释：
在 time = 0 时，第一袋糖果分发给了 4 个成人和 8 个儿童。
分发后，成人队列中还剩 2 个成人，儿童队列中在 Bob 之前还剩 8 个儿童，这使得他成为儿童队列中的第 9 个儿童。
在 time = 5 时，第二袋糖果被打开。剩余的 2 个成人收到了糖果，留下 10 颗糖果分给儿童队列。因为 Bob 是队列中的第 9 个儿童，所以他收到了一颗糖果。因此，答案是 5。
示例 3：
输入：numAdults = 7, numChildren = 3
输出：0
解释：
在 time = 0 时，第一袋糖果被打开。共有 7 个成人和 4 个儿童（包括 Bob），总共 11 个人。
儿童队列用掉了8颗糖果中的4颗。剩余未使用的4颗糖果转给成人队列，使成人队列共有8颗糖果，足够分给全部7位成人。
每个人都领到了一颗糖果，包括Bob。因此，答案是0。

提示:
0 <= numAdults, numChildren <= 100
Hint 1: Simulate the candy distribution one bag at a time. Include Bob in the children's count.
Hint 2: Give each queue its allocated candies, then transfer any unused candies to the other queue.
Hint 3: Bob receives his candy when the children's queue becomes empty. The first bag is distributed at time 0.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given two integers `numAdults` and `numChildren`.

A candy store has two queues. The adults queue holds `numAdults` adults; the children queue holds `numChildren` children followed by a child named Bob — `numChildren + 1` children in total.

Every 5 minutes (starting at time 0), the store opens a bag of 12 candies and immediately distributes them to the people at the front of the queues, one candy each. Everyone leaves the queue after receiving a candy.

Distribution rules per bag:
- 8 candies go to the children queue, 4 to the adults queue.
- If either queue has fewer people than its allocated share, the leftover candies go to the other queue.
- Candies remaining when both queues are empty go unused.

Return the time (in minutes) when Bob receives his candy.

**Examples:**

```
Input: numAdults = 9, numChildren = 15  ->  Output: 5
Input: numAdults = 6, numChildren = 16  ->  Output: 5
Input: numAdults = 7, numChildren = 3   ->  Output: 0
```

**Constraints:** `0 <= numAdults, numChildren <= 100`

---

## Approach

直接按袋模拟（ Hint 的做法，数据规模 ≤ 100，模拟精确且最优）：

- 儿童队人数 = `numChildren + 1`（含队尾的 Bob）。
- 每袋（t = 0, 5, 10, ...）：儿童队取 `min(儿童数, 8)`，成人队取 `min(成人数, 4)`；两个空额分别转给对方队列（人数不足时该队列必已为空，故转移顺序不影响结果）。
- Bob 在儿童队队尾：某袋开始时儿童队有 `c` 人、该袋共发出 `c` 颗给儿童队（含空额转来的），即 Bob 在该袋领到糖，返回当前时刻。

- 时间复杂度：O((numChildren + numAdults) / 12)。
- 空间复杂度：O(1)。
