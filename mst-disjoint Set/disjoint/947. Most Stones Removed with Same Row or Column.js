/**
 * @param {number[][]} stones
 * @return {number}
 */
var removeStones = function(stones) {
    const parent = {};
    const rank = {};
    let componentCount = 0;

    // 1. Find function with Path Compression & Auto-Init
    function find(x) {
        if (!(x in parent)) {
            parent[x] = x;
            rank[x] = 0;
            componentCount++; // New independent node
        }
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    // 2. Your Standard Union by Rank function
    function union(x, y) {
        let px = find(x);
        let py = find(y);

        if (px === py) return false; // Already same component

        // Union by Rank logic
        if (rank[px] < rank[py]) {
            parent[px] = py;
        } else if (rank[py] < rank[px]) {
            parent[py] = px;
        } else {
            parent[py] = px;
            rank[px]++;
        }
        
        componentCount--; // Successfully merged two groups
        return true;
    }

    // 3. Main Loop: Treat rows and cols as nodes in a graph
    for (let [r, c] of stones) {
        // Offset col to keep row and col indices distinct
        union(r, c + 10001);
    }

    // Result: Total stones minus the number of "islands" (components)
    return stones.length - componentCount;
};