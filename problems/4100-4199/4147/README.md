# [4147] 子数组极值比之和 II

## Description


```md
https://leetcode.cn/problems/sum-of-subarray-extremum-ratios-ii/description/
* algorithms
* Hard (32.30%)
* Dislikes: -
* Testcase Example:  '[1,3,2]\r'
给你一个整数数组 nums。
对于一个 子数组，设：
mx 为子数组的 最大值。
mn 为子数组的 最小值。
子数组的 极值比 定义为 mx / mn，其中除法是 精确 执行的，不进行四舍五入。例如，3 / 2 = 1.5 且 7 / 4 = 1.75。
返回 nums 所有子数组的 极值比 之和。
与真实答案误差在 10-5 以内的答案将被接受。标准的 64 位浮点数类型（如 C++ 和 Java 中的 double，JavaScript 中的 Number，以及 Python 中的 float）具有足够的精度来满足此误差范围。
子数组 是数组中连续且非空的元素序列。

示例 1：
输入： nums = [1,3,2]
输出： 10.50000
解释：


子数组
元素
最大值
最小值
极值比


nums[0..0]
[1]
1
1
1 / 1 = 1


nums[0..1]
[1, 3]
3
1
3 / 1 = 3


nums[0..2]
[1, 3, 2]
3
1
3 / 1 = 3


nums[1..1]
[3]
3
3
3 / 3 = 1


nums[1..2]
[3, 2]
3
2
3 / 2 = 1.5


nums[2..2]
[2]
2
2
2 / 2 = 1


所有 6 个子数组的极值比之和为 1 + 3 + 3 + 1 + 1.5 + 1 = 10.5。
示例 2：
输入： nums = [3,7]
输出： 4.33333
解释：


子数组
元素
最大值
最小值
极值比


nums[0..0]
[3]
3
3
3 / 3 = 1


nums[0..1]
[3, 7]
7
3
7 / 3 ≈ 2.33333


nums[1..1]
[7]
7
7
7 / 7 = 1


所有 3 个子数组的极值比之和为 1 + 7 / 3 + 1 ≈ 4.33333。
示例 3：
输入： nums = [6,6,6,6,6]
输出： 15.00000
解释：

所有 15 个子数组的最大值均为 6，最小值也均为 6。因此，每个子数组的极值比为 6 / 6 = 1。


因此，所有子数组的极值比之和为 15。


提示：
1 <= nums.length <= 5 * 104
1 <= nums[i] <= 5 * 104
Hint 1: 1a. (Monotonic stacks and segment tree) Process the right endpoints of subarrays from left to right.
Hint 2: 1b. (Monotonic stacks and segment tree) Use two monotonic stacks to identify the ranges of left endpoints whose minimum or maximum changes when a new element is added.
Hint 3: 1c. (Monotonic stacks and segment tree) Maintain the sum of maximums, the sum of reciprocals of minimums, and the sum of their products in a lazy segment tree.
Hint 4: 1d. (Monotonic stacks and segment tree) Use range assignments to update the affected minimums and maximums and obtain the contribution of every right endpoint.
Hint 5: 2a. (Divide and conquer) Divide the array into two halves and recursively calculate the answer for each half.
Hint 6: 2b. (Divide and conquer) For subarrays crossing the midpoint, precompute the minimum and maximum of every suffix of the left half and every prefix of the right half.
Hint 7: 2c. (Divide and conquer) Classify crossing subarrays according to which half contains their minimum and maximum.
Hint 8: 2d. (Divide and conquer) Exploit the monotonicity of the precomputed extrema and use prefix sums and two pointers to aggregate each case efficiently.

```

## Solution

[SourceCode](./solution.js)

---

## Description (English)

Same as 4144 (sum of mx/mn over all subarrays) but with `n <= 5 * 10^4`, `nums[i] <= 5 * 10^4` — O(n²) is too slow.

---

## Approach

**单调栈 + 懒标记线段树**，扫描右端点 r，维护每个左端点 `l ≤ r` 的 `mx(l) = max nums[l..r]`、`mn(l) = min nums[l..r]`，答案累加 `Σ_l mx(l)·(1/mn(l))`：

- 新元素 `x = nums[r]` 进入：`mx(l)` 中所有 `< x` 的位置（单调递减栈顶部连续段）被赋值为 `x`；`mn(l)` 中所有 `> x` 的位置同理。两个栈各维护若干 `(value, [lo, hi])` 段，弹出段做**区间赋值**，摊还 O(n) 次。
- 线段树节点维护三个和：`Σmx`、`Σ(1/mn)`、`Σ(mx/mn)`，两套区间赋值懒标记：
  - 赋 `mx = V`：`Σmx = V·len`，`Σ(mx/mn) = V·Σ(1/mn)`；
  - 赋 `mn = W`：`Σ(1/mn) = len/W`，`Σ(mx/mn) = Σmx/W`。
  两标记组合顺序无关（均为绝对赋值），下推时依次施加。
- 每步先点激活 `l = r`（`mx = mn = nums[r]`），栈弹出后答案加根节点 `Σ(mx/mn)`。

- 时间复杂度：O(n log n)。
- 空间复杂度：O(n)。
