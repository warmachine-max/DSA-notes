/**
 * @param {number[][]} grid
 * @return {number}
 */
var shortestPathBinaryMatrix = function (grid) {
     let m = grid.length
   let n = grid[0].length

   if(m === 1 && n === 1 && grid[0][0] === 0) return 1
   
     let directions = [[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]

   if(!(grid[0][0] === 0) || !(grid[m-1][n-1] === 0)) return -1

   let visited = Array.from({length:m} ,()=>Array(n).fill(false))

   let shortPathGrid  = Array.from({length:m} ,()=>Array(n).fill(Infinity))
    for(let i = 0;i<m;i++){
      for(let j = 0;j<n;j++){
         if(grid[i][j] === 0){
            shortPathGrid[i][j] = 0
         }
      }
    }
    let stack  = []
     stack.push([0,0,0])
     visited[0][0] =  true
 
   while(stack.length){
      let [dist,r,c] = stack.shift()

       for(let [or,oc] of directions){
         let nr  = or + r
         let nc  = oc + c
          if(nr>=0 && nr<m && nc>=0 && nc<n && (visited[nr][nc] === false) && (grid[nr][nc] === 0) ){
             visited[nr][nc] = true
             shortPathGrid[nr][nc] =shortPathGrid[r][c] + 1
             stack.push([dist+1,nr,nc])
          }
       }

   }

   if(shortPathGrid[m-1][n-1]  === Infinity){
      return -1
   }else if(shortPathGrid[m-1][n-1] === 0){
      return -1
   }else{
      return shortPathGrid[m-1][n-1] + 1
   }
};