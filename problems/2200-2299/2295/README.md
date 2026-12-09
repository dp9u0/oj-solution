# [2295] 替换数组中的元素

## Description


```md
https://leetcode.cn/problems/replace-elements-in-an-array/description/
* algorithms
* Medium (59.32%)
* Likes:    26
* Dislikes: -
* Testcase Example:  '[1,2,4,6]\n[[1,3],[4,7],[6,1]]'
给你一个下标从 0 开始的数组 nums ，它包含 n 个 互不相同 的正整数。请你对这个数组执行 m 个操作，在第 i 个操作中，你需要将数字 operations[i][0] 替换成 operations[i][1] 。
题目保证在第 i 个操作中：
operations[i][0] 在 nums 中存在。
operations[i][1] 在 nums 中不存在。
请你返回执行完所有操作后的数组。

示例 1：
输入：nums = [1,2,4,6], operations = [[1,3],[4,7],[6,1]]
输出：[3,2,7,1]
解释：我们对 nums 执行以下操作：
- 将数字 1 替换为 3 。nums 变为 [3,2,4,6] 。
- 将数字 4 替换为 7 。nums 变为 [3,2,7,6] 。
- 将数字 6 替换为 1 。nums 变为 [3,2,7,1] 。
返回最终数组 [3,2,7,1] 。
示例 2：
输入：nums = [1,2], operations = [[1,3],[2,1],[3,2]]
输出：[2,1]
解释：我们对 nums 执行以下操作：
- 将数字 1 替换为 3 。nums 变为 [3,2] 。
- 将数字 2 替换为 1 。nums 变为 [3,1] 。
- 将数字 3 替换为 2 。nums 变为 [2,1] 。
返回最终数组 [2,1] 。

提示：
n == nums.length
m == operations.length
1 <= n, m <= 105
nums 中所有数字 互不相同 。
operations[i].length == 2
1 <= nums[i], operations[i][0], operations[i][1] <= 106
在执行第 i 个操作时，operations[i][0] 在 nums 中存在。
在执行第 i 个操作时，operations[i][1] 在 nums 中不存在。
Hint 1: Can you think of a data structure that will allow you to store the position of each number?
Hint 2: Use that data structure to instantly replace a number with its new value.

```

## Description (English)

You are given a 0-indexed array `nums` that consists of `n` **distinct** positive integers. Apply `m` operations to this array, where in the `i`th operation you replace the number `operations[i][0]` with `operations[i][1]`.

It is guaranteed that in the `i`th operation:

- `operations[i][0]` exists in `nums`.
- `operations[i][1]` does not exist in `nums`.

Return the array obtained after applying all the operations.

Example 1:

```
Input: nums = [1,2,4,6], operations = [[1,3],[4,7],[6,1]]
Output: [3,2,7,1]
Explanation:
- Replace 1 with 3. nums becomes [3,2,4,6].
- Replace 4 with 7. nums becomes [3,2,7,6].
- Replace 6 with 1. nums becomes [3,2,7,1].
We return the final array [3,2,7,1].
```

Example 2:

```
Input: nums = [1,2], operations = [[1,3],[2,1],[3,2]]
Output: [2,1]
Explanation:
- Replace 1 with 3. nums becomes [3,2].
- Replace 2 with 1. nums becomes [3,1].
- Replace 3 with 2. nums becomes [2,1].
We return the final array [2,1].
```

Constraints:

- `n == nums.length`
- `m == operations.length`
- `1 <= n, m <= 10^5`
- All values in `nums` are distinct.
- `operations[i].length == 2`
- `1 <= nums[i], operations[i][0], operations[i][1] <= 10^6`
- When applying the `i`th operation, `operations[i][0]` exists in `nums`.
- When applying the `i`th operation, `operations[i][1]` does not exist in `nums`.

## Solution

[SourceCode](./solution.js)

### 思路

哈希表维护「值 → 下标」的映射。

由于所有元素互不相同，且每次操作保证旧值存在、新值不存在，替换是确定性的：

1. 初始化 `pos[nums[i]] = i`。
2. 对每个操作 `[oldVal, newVal]`：取出下标 `i = pos[oldVal]`，令 `nums[i] = newVal`，更新映射 `pos[newVal] = i`，删除 `pos[oldVal]`。

每个操作 O(1),总时间复杂度 O(n + m),空间复杂度 O(n)。朴素做法每个操作线性扫描数组是 O(n·m),会超时。
