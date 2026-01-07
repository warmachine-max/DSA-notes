
let grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]

let numIslands= (grid)=>{
  let m = grid.length;
  let n = grid[0].length;
  let count = 0;

  let tempGrid  = new Array(m).fill(false).map(() => new Array(n).fill(false));

  let direction = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  function dfs(grid, i, j) {
    if (i >= 0 && j >= 0 && i < m && j <n && grid[i][j] === '1' && tempGrid[i][j] === false) {
      tempGrid[i][j] = true;
        for(let [u,v] of direction){
            dfs(grid,i+u,j+v)
        }
    }
   // tempGrid[i][j] = true;
    // dfs(grid, i + 1, j);
    // dfs(grid, i - 1, j);
    // dfs(grid, i, j + 1);
    // dfs(grid, i, j - 1);
  }
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === '1' && tempGrid[i][j] === false) {
        count++;
        dfs(grid, i, j);
      }
    }
  }
  return count
 }



console.log(numIslands(grid));  