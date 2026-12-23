# [319] 灯泡开关

## Description


```md
https://leetcode.cn/problems/bulb-switcher/description/
* algorithms
* Medium (58.16%)
* Likes:    416
* Dislikes: -
* Testcase Example:  '3'
初始时有 n 个灯泡处于关闭状态。第一轮，你将会打开所有灯泡。接下来的第二轮，你将会每两个灯泡关闭第二个。
第三轮，你每三个灯泡就切换第三个灯泡的开关（即，打开变关闭，关闭变打开）。第 i 轮，你每 i 个灯泡就切换第 i 个灯泡的开关。直到第 n 轮，你只需要切换最后一个灯泡的开关。
找出并返回 n 轮后有多少个亮着的灯泡。

示例 1：
输入：n = 3
输出：1
解释：
初始时, 灯泡状态 [关闭, 关闭, 关闭].
第一轮后, 灯泡状态 [开启, 开启, 开启].
第二轮后, 灯泡状态 [开启, 关闭, 开启].
第三轮后, 灯泡状态 [开启, 关闭, 关闭].
你应该返回 1，因为只有一个灯泡还亮着。
示例 2：
输入：n = 0
输出：0
示例 3：
输入：n = 1
输出：1

提示：
0 <= n <= 109

```

## Description (English)

There are `n` bulbs that are initially off. In the first round, you turn on **all** bulbs. In the second round, you turn off every second bulb. In the third round, you toggle every third bulb (turning on if it's off, or turning off if it's on). For the i-th round, you toggle every `i`-th bulb. For the n-th round, you only toggle the last bulb.

Return the number of bulbs that are on after `n` rounds.

Example 1:
Input: n = 3
Output: 1
Explanation: Initially bulbs are [off, off, off]. After round 1: [on, on, on]. After round 2: [on, off, on]. After round 3: [on, off, off]. So return 1.

Example 2:
Input: n = 0
Output: 0

Example 3:
Input: n = 1
Output: 1

Constraints:
0 <= n <= 10^9

## 思路

数学题。灯泡 `i` 在第 `k` 轮会被切换，当且仅当 `k` 整除 `i`，所以灯泡 `i` 被切换的次数就是它的约数个数。

- 约数总是成对出现 `(d, i/d)`，成对出现意味着切换偶数次，最终熄灭。
- 唯一出现单次切换的情况是 `d == i/d`，即 `i` 是完全平方数，此时 `i` 有奇数个约数，最终亮着。

因此 n 轮后亮着的灯泡数 = `≤ n` 的完全平方数个数 = `floor(sqrt(n))`。

复杂度：时间 O(1)（一次开方），空间 O(1)。注意浮点精度（n ≤ 1e9 远在 double 精确范围内，`Math.sqrt` 足够安全）。

## Solution

[SourceCode](./solution.js)
