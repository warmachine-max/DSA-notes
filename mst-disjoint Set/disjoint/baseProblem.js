// create DSU for n nodes
function makeSet(n) {
    const parent = new Array(n);
    const rank = new Array(n).fill(0);

    for (let i = 0; i < n; i++) {
        parent[i] = i;   // each node is leader of itself
    }
    console.log(parent);

    // find function (with path compression)
    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    // union function (merge components of x and y)
    function union(x, y) {
        let px = find(x);
        let py = find(y);

        if (px === py) return; // already same component

        // union by rank
        if (rank[px] < rank[py]) {
            parent[px] = py;
        } else if (rank[py] < rank[px]) {
            parent[py] = px;
        } else {
            parent[py] = px;
            rank[px]++;
        }
    }

    return { parent, rank,  };
}

const dsu = makeSet(5);

dsu.union(0, 1);
dsu.union(1, 2);

console.log(dsu.find(2)); // leader of component
console.log(dsu.find(0)); // same leader

dsu.union(3, 4);
console.log(dsu.find(4)); // separate component

dsu.union(2, 4); // merge two components

console.log(dsu.find(2)); // leader of merged component
