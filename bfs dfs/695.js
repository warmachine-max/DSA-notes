/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxAreaOfIsland = function(grid) {
    let r = grid.length
    let c = grid[0].length
    let result = 0
    let vis = Array.from({length:r},()=>new Array(c).fill(false))
    let dir = [[1,0],[0,1],[-1,0],[0,-1]]  
    function dfs(i,j){
        if(i<0||i>=r||j<0||j>=c||grid[i][j]===0||vis[i][j]) return 0
        vis[i][j] = true
        let area = 1
        for(let [dx,dy] of dir){
            area += dfs(i+dx,j+dy)
        }
        return area
    }
    for(let i =0;i<r;i++){
        for(let j =0;j<c;j++){
            if(grid[i][j]===1 && vis[i][j]===false){
                let area = dfs(i,j)
                result = Math.max(result, area)
            }
        }
    }

    return result
};