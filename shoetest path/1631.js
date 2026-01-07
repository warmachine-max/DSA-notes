var minimumEffortPath = function(heights) {
    let m = heights.length;
    let n = heights[0].length;

    const dirs = [[1,0], [-1,0], [0,1], [0,-1]];
    
    // effort[i][j] = minimum effort needed to reach cell (i,j)
    let effort = Array.from({ length: m }, () => Array(n).fill(Infinity));
    effort[0][0] = 0;

    // Min-heap simulated using array + sort (fine for constraints)
    let pq = [];
    pq.push([0, 0, 0]);  // effort, row, col

    while (pq.length) {
        pq.sort((a, b) => a[0] - b[0]); // pop min
        let [currEff, r, c] = pq.shift();

        // If we reached destination, this is minimum
        if (r === m - 1 && c === n - 1){
            console.log(pq)
          console.log(effort)
          return currEff;

          //when we have multiple queue states that point to the last cell…
          // the priority queue ensures the smallest-effort one is popped first…
          // so we return immediately…
          // even though the queue is not empty…
          // because no future path can beat this effort.
        } 

        for (let [dr, dc] of dirs) {
            let nr = r + dr;
            let nc = c + dc;

            if (nr >= 0 && nr < m && nc >= 0 && nc < n) {
                let diff = Math.abs(heights[nr][nc] - heights[r][c]);
                let newEffort = Math.max(currEff, diff);

                if (newEffort < effort[nr][nc]) {
                    effort[nr][nc] = newEffort;
                    pq.push([newEffort, nr, nc]);
                }
            }
        }
    }

   

    return effort[m - 1][n - 1];
};


console.log(minimumEffortPath([[1,2,2],[3,8,2],[5,3,5]]))