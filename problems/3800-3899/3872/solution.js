/*
 * @lc app=leetcode.cn id=3872 lang=javascript
 *
 * [3872] 替换最多一个元素后的最长等差子数组
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function(nums) {
    const n = nums.length;
    // delta[k] = nums[k] - nums[k-1]
    const delta = new Array(n);
    for (let k = 1; k < n; k++) delta[k] = nums[k] - nums[k - 1];

    // L[i]: longest arithmetic subarray ending at i
    const L = new Array(n);
    L[0] = 1;
    for (let i = 1; i < n; i++) {
        L[i] = delta[i] === delta[i - 1] ? L[i - 1] + 1 : 2;
    }
    // R[i]: longest arithmetic subarray starting at i
    const R = new Array(n);
    R[n - 1] = 1;
    if (n >= 2) R[n - 2] = 2;
    for (let i = n - 3; i >= 0; i--) {
        R[i] = delta[i + 1] === delta[i + 2] ? R[i + 1] + 1 : 2;
    }

    let ans = 0;
    for (let i = 0; i < n; i++) {
        // no replacement: subarray ends anywhere
        if (L[i] > ans) ans = L[i];
        // replace i, extend left only (subarray ends at i)
        if (i >= 1 && L[i - 1] + 1 > ans) ans = L[i - 1] + 1;
        // replace i, extend right only (subarray starts at i)
        if (i <= n - 2 && R[i + 1] + 1 > ans) ans = R[i + 1] + 1;
        // replace interior i, bridge both sides
        if (i >= 1 && i <= n - 2) {
            const gap = nums[i + 1] - nums[i - 1];
            if (gap % 2 === 0) {
                const d = gap / 2;
                const leftPart = i >= 2 && delta[i - 1] === d ? L[i - 1] : 1;
                const rightPart = i <= n - 3 && delta[i + 2] === d ? R[i + 1] : 1;
                if (leftPart + 1 + rightPart > ans) ans = leftPart + 1 + rightPart;
            }
        }
    }
    return ans;
};
// @lc code=end

// TEST:
const { LOG } = process.env;
const assert = (actual, expected, msg) => {
    if (actual !== expected) {
        console.log(`FAIL ${msg}: expected ${expected}, got ${actual}`);
        process.exitCode = 1;
    } else if (LOG) {
        console.log(`PASS ${msg}: ${actual}`);
    }
};

assert(longestArithmetic([9, 7, 5, 10, 1]), 5, 'example1');
assert(longestArithmetic([1, 2, 6, 7]), 3, 'example2');
assert(longestArithmetic([5, 5, 5, 5]), 4, 'all equal');
assert(longestArithmetic([1, 2, 4, 6, 8]), 5, 'replace first to extend right run');
assert(longestArithmetic([1, 3, 5, 7, 2, 4, 6, 8]), 5, 'two runs, odd bridge');
assert(longestArithmetic([1, 4, 7, 10, 13]), 5, 'already arithmetic');
assert(longestArithmetic([10, 1, 2, 3, 100]), 4, 'replace boundary to extend middle run');
assert(longestArithmetic([1, 100, 3, 5, 7]), 4, 'replace outlier to join right run');
assert(longestArithmetic([1, 1, 3, 4]), 4, 'bridge left single + right run');
