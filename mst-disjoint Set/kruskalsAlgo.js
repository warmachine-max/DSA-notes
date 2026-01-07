function makeSet(n) {
    const parent = new Array(n);
    const rank = new Array(n).fill(0);

    for (let i = 0; i < n; i++) parent[i] = i;

    function find(x) {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    }

    function union(a, b) {
        let pa = find(a);
        let pb = find(b);
        if (pa === pb) return false;

        if (rank[pa] < rank[pb]) {
            parent[pa] = pb;
        } else if (rank[pb] < rank[pa]) {
            parent[pb] = pa;
        } else {
            parent[pb] = pa;
            rank[pa]++;
        }
        return true;
    }

    return { parent, rank, find, union };
}

function kruskal(n, edges) {
    // edges = [u, v, w]

    // Step 1: sort edges by weight
    edges.sort((a, b) => a[2] - b[2]);

    const dsu = makeSet(n);

    let mstWeight = 0;
    let edgesUsed = 0;

    for (let [u, v, w] of edges) {
        // Step 2: choose edge only if it connects two diff components
        if (dsu.union(u, v)) {
            mstWeight += w;
            edgesUsed++;
        }
    }

    // If MST not formed (graph disconnected)
    if (edgesUsed !== n - 1) return -1;

    return mstWeight;
}
