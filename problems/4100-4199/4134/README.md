# [4134] K 步数组模拟

## Description


```md
https://leetcode.cn/problems/k-step-array-simulation/description/
* algorithms
* Easy (66.16%)
* Dislikes: -
* Testcase Example:  '[3,1,2,4,2]\n1'
给你一个长度为 n 的整数数组 nums 和一个整数 k。
初始时，updated 是 nums 的一个副本。
每一步都根据 nums 修改 updated。对于每个下标 i，分别应用以下规则：
如果 i > 0 且 nums[i] > nums[i - 1]，则将 updated[i] 加 1。
如果 i < n - 1 且 nums[i] <= nums[i + 1]，则将 updated[i] 减 1。
所有更新都 同时 进行，每一处的变化都仅根据当前数组 nums 中的值确定。
计算出当前步骤的 updated 数组后，令 nums = updated，供下一步使用。
返回 恰好 执行 k 步后的 nums。

示例 1：
输入： nums = [3,1,2,4,2], k = 1
输出： [3,0,2,5,2]
解释：
初始时，updated = nums = [3, 1, 2, 4, 2]。第 1 步的更新如下：


i
nums[i]
nums[i] > nums[i - 1]
nums[i] <= nums[i + 1]
变化量
updated[i]


0
3
无左侧相邻元素
False
0
3


1
1
False
True
-1
0


2
2
True
True
(+1) + (-1) = 0
2


3
4
True
False
+1
5


4
2
False
无右侧相邻元素
0
2


第 1 步结束后，nums = updated = [3, 0, 2, 5, 2]。由于 k = 1，返回 [3, 0, 2, 5, 2]。
示例 2：
输入： nums = [1,1,2,2], k = 2
输出： [-1,-1,2,2]
解释：
初始时，updated = nums = [1, 1, 2, 2]。第 1 步的更新如下：


i
nums[i]
nums[i] > nums[i - 1]
nums[i] <= nums[i + 1]
变化量
updated[i]


0
1
无左侧相邻元素
True
-1
0


1
1
False
True
-1
0


2
2
True
True
(+1) + (-1) = 0
2


3
2
False
无右侧相邻元素
0
2


第 1 步结束后，nums = updated = [0, 0, 2, 2]。第 2 步的更新如下：


i
nums[i]
nums[i] > nums[i - 1]
nums[i] <= nums[i + 1]
变化量
updated[i]


0
0
无左侧相邻元素
True
-1
-1


1
0
False
True
-1
-1


2
2
True
True
(+1) + (-1) = 0
2


3
2
False
无右侧相邻元素
0
2


第 2 步结束后，nums = updated = [-1, -1, 2, 2]。由于 k = 2，返回 [-1, -1, 2, 2]。

提示：
2 <= n == nums.length <= 100
1 <= nums[i] <= 100
1 <= k <= 100
Hint 1: The constraints allow you to simulate all k steps directly.
Hint 2: For each step, copy nums into updated. Check both conditions independently using nums, and apply their changes to updated.
Hint 3: Replace nums with updated only after processing every index.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

You are given an integer array `nums` of length `n` and an integer `k`.

Initially `updated` is a copy of `nums`. Each step modifies `updated` based on `nums`. For every index `i`:

- If `i > 0` and `nums[i] > nums[i - 1]`, add 1 to `updated[i]`.
- If `i < n - 1` and `nums[i] <= nums[i + 1]`, subtract 1 from `updated[i]`.

All updates happen simultaneously, using only values from the current `nums`. After computing `updated` for the step, set `nums = updated` for the next step.

Return `nums` after exactly `k` steps.

**Example 1:** `nums = [3,1,2,4,2], k = 1` → `[3,0,2,5,2]`

**Example 2:** `nums = [1,1,2,2], k = 2` → `[-1,-1,2,2]`

**Constraints:** `2 <= n <= 100`, `1 <= nums[i] <= 100`, `1 <= k <= 100`

---

## Approach

数据规模极小（100×100），直接按定义逐步模拟：每步基于当前数组快照计算每个下标的增量（两条规则独立判定、可叠加），同步应用到新数组，k 步后返回。注意不修改入参。

- 时间复杂度：O(n·k)。
- 空间复杂度：O(n)。
