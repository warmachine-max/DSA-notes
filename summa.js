var numOfIslands = function(n, m, operators) {
    let parent = {}
    let rank   = {}

    let arr  = Array.from({length: n}, () => Array(m).fill(0))
    let res  = []
    let count = 0

     function findParent  (x){
        if(x !== parent[x]){
            parent[x] = findParent(parent[x])
        }
        return parent[x]
     } 

      function findUnion (x,y){
        let px  = findParent(x)
        let py  = findParent(y)

        if(px === py) return 
         if(px !== py){
            if(rank[px]>rank[y])       parent[py] = px
            else if(rank[px]<rank[py]) parent[px] = py
            else if(rank[px] === rank[py]){
                parent[py] = px 
                rank[px] ++
                count --
                return 
            }
         }
      }

      for(let [u,v] of operators){
        let originIdx = u * m + v

        arr[originIdx] = 1
        rank[originIdx] = 0
        parent[originIdx] = originIdx
        count++

         let direction = [[0,1],[1,0],[-1,0],[0,-1]]

          for(let [r,c] of direction){
            let nr  = u + r
            let nc = v+c
            let directionIdx = nr * m + nc
             if(nr>=0 && nr<n && nc>=0 && nc<m && arr[directionIdx] === 1){
                findUnion(originIdx, directionIdx)
             }
          }
          res.push(count)
      }
      return res
}


console.log(numOfIslands(3, 3, [[0,0],[0,1],[1,2],[2,1]])); // [1,1,2,3]