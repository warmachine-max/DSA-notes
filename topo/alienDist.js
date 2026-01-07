var alienOrder = function(words) {

    // STEP 1 — Create Graph Nodes for All Unique Characters
    let adj = new Map();       // char → [neighbors]
    let indegree = new Map();  // char → count

    for (let word of words) {
        for (let ch of word) {
            if (!adj.has(ch)) adj.set(ch, []);
            if (!indegree.has(ch)) indegree.set(ch, 0);
        }
    }

    // STEP 2 — Build Graph Using First Mismatch Rule
    for (let i = 0; i < words.length - 1; i++) {
        let w1 = words[i];
        let w2 = words[i+1];

        // INVALID CASE: prefix conflict → ["abc", "ab"]
        if (w1.length > w2.length && w1.startsWith(w2)) {
            return "";
        }

        let len = Math.min(w1.length, w2.length);
        for (let j = 0; j < len; j++) {
            if (w1[j] !== w2[j]) {        // First mismatch gives correct ordering
                adj.get(w1[j]).push(w2[j]);
                indegree.set(w2[j], indegree.get(w2[j]) + 1);
                break;
            }
        }
    }

    // STEP 3 — Kahn's Topological Sort (BFS)
    let queue = [];
    for (let [ch, deg] of indegree) {
        if (deg === 0) queue.push(ch);
    }

    let result = "";

    while (queue.length > 0) {
        let ch = queue.shift();
        result += ch;

        for (let nei of adj.get(ch)) {
            indegree.set(nei, indegree.get(nei) - 1);

            if (indegree.get(nei) === 0) {
                queue.push(nei);
            }
        }
    }

    // STEP 4 — Cycle Check
    if (result.length !== indegree.size) return "";

    return result;
};
