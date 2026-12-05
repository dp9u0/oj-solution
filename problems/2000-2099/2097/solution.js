/*
 * @lc app=leetcode.cn id=2097 lang=javascript
 *
 * [2097] 合法重新排列数对
 */

// @lc code=start
/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function(pairs) {
  const adj = new Map(); // node -> 出边邻接点列表（尾部 pop 取边，O(1)）
  const out = new Map(); // 出度
  const inDeg = new Map(); // 入度

  for (const [u, v] of pairs) {
    if (!adj.has(u)) adj.set(u, []);
    adj.get(u).push(v);
    out.set(u, (out.get(u) || 0) + 1);
    inDeg.set(v, (inDeg.get(v) || 0) + 1);
  }

  // 起点：出度 - 入度 == 1 的节点；全部平衡则为欧拉回路，任取起点
  let start = pairs[0][0];
  for (const [node, o] of out) {
    if (o - (inDeg.get(node) || 0) === 1) {
      start = node;
      break;
    }
  }

  // 迭代 Hierholzer：无出边时弹栈记录，最终得到逆序欧拉路径
  const stack = [start];
  const path = [];
  while (stack.length) {
    const node = stack[stack.length - 1];
    const neighbors = adj.get(node);
    if (neighbors && neighbors.length) {
      stack.push(neighbors.pop());
    } else {
      path.push(stack.pop());
    }
  }

  path.reverse();
  const result = [];
  for (let i = 0; i + 1 < path.length; i++) {
    result.push([path[i], path[i + 1]]);
  }
  return result;
};
// @lc code=end

// TEST:
const assert = (actual, expected) => {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? 'PASS' : `FAIL: got ${JSON.stringify(actual)}, want ${JSON.stringify(expected)}`);
};

assert(validArrangement([[5, 1], [4, 5], [11, 9], [9, 4]]), [[11, 9], [9, 4], [4, 5], [5, 1]]);
assert(validArrangement([[1, 3], [3, 2], [2, 1]]), [[1, 3], [3, 2], [2, 1]]);
assert(validArrangement([[1, 2], [1, 3], [2, 1]]), [[1, 2], [2, 1], [1, 3]]);
assert(validArrangement([[1, 2]]), [[1, 2]]);
assert(validArrangement([[3, 4], [4, 5], [5, 3], [1, 2], [2, 3]]), [[1, 2], [2, 3], [3, 4], [4, 5], [5, 3]]);
