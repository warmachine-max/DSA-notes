var largestClosedIsland = function(grid) {
    let m = grid.length, n = grid[0].length;

    // Step 1: Remove all lands touching border
    function dfs(i, j) {
        if (i<0 || j<0 || i>=m || j>=n || grid[i][j] === 1) return 0;
        grid[i][j] = 1; // mark as water
        dfs(i+1,j); dfs(i-1,j); dfs(i,j+1); dfs(i,j-1);
        return 0;
    }

    // flood fill borders
    for (let i = 0; i < m; i++) {
        if (grid[i][0] === 0) dfs(i,0);
        if (grid[i][n-1] === 0) dfs(i,n-1);
    }
    for (let j = 0; j < n; j++) {
        if (grid[0][j] === 0) dfs(0,j);
        if (grid[m-1][j] === 0) dfs(m-1,j);
    }

    // Step 2: For remaining 0s → compute island area
    function areaDfs(i, j) {
        if (i<0 || j<0 || i>=m || j>=n || grid[i][j] === 1) return 0;
        grid[i][j] = 1;
        return 1
            + areaDfs(i+1,j)
            + areaDfs(i-1,j)
            + areaDfs(i,j+1)
            + areaDfs(i,j-1);
    }

    let maxArea = 0;

    for (let i = 1; i < m-1; i++) {
        for (let j = 1; j < n-1; j++) {
            if (grid[i][j] === 0) {
                maxArea = Math.max(maxArea, areaDfs(i, j));
            }
        }
    }

    return maxArea;
};
