/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var shortestPath = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const directions = [[0, 1], [1, 0], [-1, 0], [0, -1]];
    const visited = Array.from({ length: m }, () => Array(n).fill(-1));
    const queue = [[0, 0, 0, grid[0][0] === 1 ? k - 1 : k]];

    visited[0][0] = k;

    while (queue.length) {
        let [row, col, path, k] = queue.shift();

        if (row === m - 1 && col === n - 1 && k >= 0) return path;

        for(let i = 0; i < directions.length; i++) {
            const [dx, dy] = directions[i];

            const x = row + dx;
            const y = col + dy;

            if (x < 0 || x >= m || y < 0 || y >= n) continue;

            const dk = k - grid[x][y];

            if (dk >= 0 && (visited[x][y] === -1 || dk > visited[x][y])) {
                queue.push([x, y, path + 1, dk]);
                visited[x][y] = dk;
            }
        }
    }

    return -1;
};