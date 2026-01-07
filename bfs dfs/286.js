let grid = [
  [2147483647, -1,           0,          2147483647],
  [2147483647, 2147483647, 2147483647,   -1],
  [2147483647, -1,         2147483647,   -1],
  [0,          -1,         2147483647, 2147483647]
]


let summa  = (grid)=>{
  let m = grid.length
  let n = grid[0].length

  let direction = [
    [1,0], [-1,0], [0,1], [0,-1]
  ]

  let stack = []

   for(let i = 0;i<m;i++){
    for(let j = 0;j<n;j++){
      if(grid[i][j] === 2147483647){
        grid[i][j] = Infinity
      }
    }
   }
   
   for(let i = 0;i<m;i++){
    for(let j = 0;j<n;j++){
       if(grid[i][j] === 0){
        for(let [u,v] of direction){
          let nr = u +i
          let nc  = v +j
          if(nr<0  || nc<0 || nr>=m || nc>=n) continue
          if(grid[nr][nc] === Infinity) {
            grid[nr][nc] = 1;
            stack.push([nr,nc])
          }
        }
       }
    }
   }
   
   while(stack.length){
    let [i,j] = stack.pop()
    let newDist  = grid[i][j] + 1
     for(let [u,v] of direction){
      let nr  = u +i
      let nc  = v +j
        if(nr<0  || nc<0 || nr>=m || nc>=n) continue

        if(grid[nr][nc]>newDist){
          grid[nr][nc] = newDist
          stack.push([nr,nc])
        }
     }
   }
   return grid
}



console.log(summa(grid))