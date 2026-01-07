let grid = [[1,1,1,1,1,1,1,0],[1,0,0,0,0,1,1,0],[1,0,1,0,1,1,1,0],[1,0,0,0,0,1,0,1],[1,1,1,1,1,1,1,0]]

let summa = (grid) => {
  let m = grid.length
  let n = grid[0].length
  let count = 0
  let dirs = [[1,0],[-1,0],[0,1],[0,-1]]

  function dfs(r,c){
    grid[r][c] = 1
    for(let [dr,dc] of dirs){
      let nr = r+dr, nc = c+dc
      if(nr>=0 && nr<m && nc>=0 && nc<n && grid[nr][nc]===0){
        dfs(nr,nc)
      }
    }
  }

  for(let i=0;i<m;i++){
    if(grid[i][0]===0) dfs(i,0)
    if(grid[i][n-1]===0) dfs(i,n-1)
  }

  for(let j=0;j<n;j++){
    if(grid[0][j]===0) dfs(0,j)
    if(grid[m-1][j]===0) dfs(m-1,j)
  }

  for(let i=0;i<m;i++){
    for(let j=0;j<n;j++){
      if(grid[i][j]===0){
        count++
        dfs(i,j)
      }
    }
  }

  return count
}

console.log(summa(grid))
