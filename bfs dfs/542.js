let summa  = (mat) =>{
  let m  = mat.length
  let n = mat[0].length

  console.log(mat)
  for(let i = 0;i<m;i++){
    for(let j = 0;j<n;j++){
      if(mat[i][j] === 1){
        mat[i][j] = Infinity
      }
    }
  }
  let direction  = [
     [1,0], [-1,0], [0,1], [0,-1]
  ]

  let stack =[]

  for(let i = 0;i<m;i++){
    for(let j = 0;j<n;j++){
      if(mat[i][j] === 0){
        for(let [u,v] of direction){
          let nr = u +i
          let nc  = v +j
          if(nr<0  || nc<0 || nr>=m || nc>=n) continue
          if(mat[nr][nc] === Infinity) {
            mat[nr][nc] = 1;
            stack.push([nr,nc])
          }
        }
      }
    }
  }

 while (stack.length) {
  let [i, j] = stack.pop();

  for (let [u, v] of direction) {
    let nr = i + u;
    let nc = j + v;

    if (nr < 0 || nc < 0 || nr >= m || nc >= n) continue;

    let newDist = mat[i][j] + 1;

    // Update if it was Infinity OR if newDist is smaller
    if (mat[nr][nc] > newDist) {
      mat[nr][nc] = newDist;
      stack.push([nr, nc]);
    }
  }
}

  return mat
}



console.log(summa(
  [[0,0,0],[0,1,0],[1,1,1]]
))