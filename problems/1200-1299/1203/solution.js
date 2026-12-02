/*
 * @lc app=leetcode.cn id=1203 lang=javascript
 *
 * [1203] 项目管理
 */

// @lc code=start
/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} group
 * @param {number[][]} beforeItems
 * @return {number[]}
 */
var sortItems = function(n, m, group, beforeItems) {
  const totalGroups = m + n;
  // Assign each ungrouped item its own exclusive group id.
  for (let i = 0; i < n; i++) {
    if (group[i] === -1) group[i] = m + i;
  }

  const itemAdj = Array.from({ length: n }, () => []);
  const itemIndeg = new Array(n).fill(0);
  const groupAdj = Array.from({ length: totalGroups }, () => []);
  const groupIndeg = new Array(totalGroups).fill(0);
  const groupEdges = new Set();

  for (let i = 0; i < n; i++) {
    for (const before of beforeItems[i]) {
      const g1 = group[before];
      const g2 = group[i];
      if (g1 === g2) {
        // Intra-group edge: handled by the item-level sort.
        itemAdj[before].push(i);
        itemIndeg[i]++;
      } else {
        // Cross-group edge: handled by the group-level sort.
        const key = g1 * totalGroups + g2;
        if (!groupEdges.has(key)) {
          groupEdges.add(key);
          groupAdj[g1].push(g2);
          groupIndeg[g2]++;
        }
      }
    }
  }

  // Kahn's topological sort over nodes of a graph; returns null on cycle.
  const topoSort = (nodes, adj, indeg) => {
    const queue = [];
    for (const v of nodes) {
      if (indeg[v] === 0) queue.push(v);
    }
    const order = [];
    for (let head = 0; head < queue.length; head++) {
      const v = queue[head];
      order.push(v);
      for (const next of adj[v]) {
        if (--indeg[next] === 0) queue.push(next);
      }
    }
    return order.length === nodes.length ? order : null;
  };

  const allGroups = [];
  for (let g = 0; g < totalGroups; g++) allGroups.push(g);
  const groupOrder = topoSort(allGroups, groupAdj, groupIndeg);
  if (groupOrder === null) return [];

  const itemsByGroup = Array.from({ length: totalGroups }, () => []);
  for (let i = 0; i < n; i++) itemsByGroup[group[i]].push(i);

  const result = [];
  for (const g of groupOrder) {
    if (itemsByGroup[g].length === 0) continue;
    const order = topoSort(itemsByGroup[g], itemAdj, itemIndeg);
    if (order === null) return [];
    result.push(...order);
  }
  return result;
};
// @lc code=end

// TEST:
console.log(sortItems(8, 2, [-1, -1, 1, 0, 0, 1, 0, -1], [[], [6], [5], [6], [3, 6], [], [], []]));
console.log(sortItems(8, 2, [-1, -1, 1, 0, 0, 1, 0, -1], [[], [6], [5], [6], [3], [], [4], []]));
console.log(sortItems(1, 1, [-1], [[]]));
console.log(sortItems(5, 2, [-1, 0, 1, -1, 1], [[], [], [], [], []]));
console.log(sortItems(4, 1, [0, 0, 0, 0], [[3], [0], [1], []]));
console.log(sortItems(3, 1, [0, 0, 0], [[1], [2], [0]]));
