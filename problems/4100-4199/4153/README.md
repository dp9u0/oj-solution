# [4153] 最大可达等级

## Description


```md
https://leetcode.cn/problems/maximum-reachable-level/description/
* algorithms
* Easy (52.39%)
* Dislikes: -
* Testcase Example:  '68\n2\n5\n9'
给你四个整数 x、fastRate、slowRate 和 t，其中 x 是当前等级，t 是可用总时间（分钟）。
从任意等级 p 升到等级 p + 1 遵循以下规则：
如果 p < 70，需要 fastRate 分钟。
如果 p >= 70，需要 slowRate 分钟。
只有经过 完整的所需时间 后，等级才会提升。
等级不能超过 100。
返回 t 分钟内能达到的 最大 等级。

示例 1：
输入： x = 68, fastRate = 2, slowRate = 5, t = 9
输出： 71
解释：
从等级 68 升到等级 70 需要 2 + 2 = 4 分钟。
从等级 70 升到等级 71 又需要 5 分钟，总计 4 + 5 = 9 分钟。
9 分钟已全部用完，因此无法再提升等级。
所以，最大可达等级是 71。
示例 2：
输入： x = 70, fastRate = 2, slowRate = 5, t = 12
输出： 72
解释：
从等级 70 升到等级 71 需要 5 分钟。
从等级 71 升到等级 72 又需要 5 分钟，总计 5 + 5 = 10 分钟。
剩余 2 分钟不足以达到等级 73。
所以，最大可达等级是 72。

提示：
1 <= x <= 100
1 <= fastRate <= slowRate <= 100
1 <= t <= 1000
Hint 1: Simulate advancing one level at a time, starting from x.
Hint 2: Determine the time required for the next level based on whether the current level is below 70.
Hint 3: Stop when the remaining time is insufficient or the current level reaches 100.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given four integers `x`, `fastRate`, `slowRate` and `t`, where `x` is the current level and `t` is the total available time (minutes).

Leveling from `p` to `p + 1` follows these rules:
- If `p < 70`, it takes `fastRate` minutes.
- If `p >= 70`, it takes `slowRate` minutes.
- The level increases only after the full required time is spent.
- Levels cannot exceed 100.

Return the maximum reachable level within `t` minutes.

**Examples:**

```
Input: x = 68, fastRate = 2, slowRate = 5, t = 9   ->  71
Input: x = 70, fastRate = 2, slowRate = 5, t = 12  ->  72
```

**Constraints:** `1 <= x <= 100`, `1 <= fastRate <= slowRate <= 100`, `1 <= t <= 1000`

---

## Approach

直接模拟：当前等级 `p < 70` 时每级耗时 `fastRate`，否则 `slowRate`；时间足够就升级，直到时间不足或到达 100 级。

- 时间复杂度：O(100)。
- 空间复杂度：O(1)。
