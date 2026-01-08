var largestIsland = function(grid) {
    let n = grid.length;
    let size = new Array(n * n).fill(1);
    let parent = new Array(n * n);

    for (let i = 0; i < n * n; i++) {
        parent[i] = i;
    }

    function findParent(x) {
        if (parent[x] !== x) {
            parent[x] = findParent(parent[x]); // FIXED: call on parent[x]
        }
        return parent[x];
    }

    function findUnionBySize(x, y) {
        let px = findParent(x);
        let py = findParent(y);
        if (px === py) return;

        if (size[px] > size[py]) {
            parent[py] = px;
            size[px] += size[py];
        } else {
            parent[px] = py;
            size[py] += size[px];
        }
    }

    let direction = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    // Step 1: Union Phase
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1) {
                let oneD = i * n + j; // FIXED: use i
                for (let [dr, dc] of direction) {
                    let nr = i + dr;
                    let nc = j + dc;
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 1) {
                        findUnionBySize(oneD, nr * n + nc); // FIXED: use nc
                    }
                }
            }
        }
    }

    let result = 0;

    // Step 2: Flip Phase
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 0) {
                let uniqueParents = new Set();
                let currentMaxArea = 1;
                for (let [dr, dc] of direction) {
                    let nr = i + dr;
                    let nc = j + dc;
                    if (nr >= 0 && nc >= 0 && nr < n && nc < n && grid[nr][nc] === 1) {
                        let root = findParent(nr * n + nc);
                        if (!uniqueParents.has(root)) {
                            uniqueParents.add(root);
                            currentMaxArea += size[root];
                        }
                    }
                }
                result = Math.max(result, currentMaxArea);
            }
        }
    }

    // Step 3: Check for "All Land" scenario
    let finalMax = result;
    for (let i = 0; i < n * n; i++) {
        if (parent[i] === i && grid[Math.floor(i / n)][i % n] === 1) {
            finalMax = Math.max(finalMax, size[i]);
        }
    }
    return finalMax;
};