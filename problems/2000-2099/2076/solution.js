/*
 * @lc app=leetcode.cn id=2076 lang=javascript
 *
 * [2076] 处理含限制条件的好友请求
 */

// @lc code=start
/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function(n, restrictions, requests) {
    const parent = new Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;

    function find(x) {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    const result = new Array(requests.length);
    for (let j = 0; j < requests.length; j++) {
        const ru = find(requests[j][0]);
        const rv = find(requests[j][1]);
        if (ru === rv) {
            result[j] = true;
            continue;
        }
        let blocked = false;
        for (const [x, y] of restrictions) {
            const rx = find(x);
            const ry = find(y);
            if ((rx === ru && ry === rv) || (rx === rv && ry === ru)) {
                blocked = true;
                break;
            }
        }
        if (blocked) {
            result[j] = false;
        } else {
            parent[ru] = rv;
            result[j] = true;
        }
    }
    return result;
};
// @lc code=end

// TEST:
console.log(friendRequests(3, [[0, 1]], [[0, 2], [2, 1]])); // [true, false]
console.log(friendRequests(3, [[0, 1]], [[1, 2], [0, 2]])); // [true, false]
console.log(friendRequests(5, [[0, 1], [1, 2], [2, 3]], [[0, 4], [1, 2], [3, 1], [3, 4]])); // [true, false, true, false]
console.log(friendRequests(2, [], [[0, 1]])); // [true]
console.log(friendRequests(4, [[0, 2], [1, 3]], [[0, 1], [2, 3], [0, 3], [1, 2]])); // [true, true, false, false]
console.log(friendRequests(6, [[0, 3], [1, 4]], [[0, 1], [3, 4], [1, 3], [0, 4], [2, 5]])); // [true, true, false, false, true]
