function topoSort(edges) {
  let adj = new Map();
  let indegree = new Map();

  // Create entries for all nodes
  for (let [u, v] of edges) {
    if (!adj.has(u)) adj.set(u, []);
    if (!adj.has(v)) adj.set(v, []);
    if (!indegree.has(u)) indegree.set(u, 0);
    if (!indegree.has(v)) indegree.set(v, 0);
  }

  // Build graph and indegree
  for (let [u, v] of edges) {
    adj.get(u).push(v);
    indegree.set(v, indegree.get(v) + 1);
  }

  // Queue for nodes with indegree 0
  let queue = [];
  for (let [node, deg] of indegree) {
    if (deg === 0) queue.push(node);
  }

  // Topo BFS
  let result = [];
  while (queue.length) {
    let node = queue.shift();
    result.push(node);

    for (let nei of adj.get(node)) {
      indegree.set(nei, indegree.get(nei) - 1);
      if (indegree.get(nei) === 0) queue.push(nei);
    }
  }

  if(result.length !== indegree.size) {
    return console.log("There is a cycle in the graph")
  }else{
    return console.log("There is no cycle in the graph")
  }

  return result;
}

console.log(
  topoSort([
    [1, 0],
    [2, 0],
    [3, 1],
    [3, 2],
]))