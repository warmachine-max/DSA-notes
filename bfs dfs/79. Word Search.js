let board = [
  ["A","B","C","E"],
  ["S","F","C","S"],
  ["A","D","E","E"]
];

let word = "ABCCED";

let wordSearch = (board, word) => {
  let m = board.length;
  let n = board[0].length;

  let visited = Array.from({ length: m }, () => Array(n).fill(false));

  let direction = [
    [1,0], [-1,0], [0,1], [0,-1]
  ];

  function dfs(i, j, idx) {
    if (idx === word.length) return true;

    if (i < 0 || j < 0 || i >= m || j >= n) return false;

    if (visited[i][j]) return false;

    if (board[i][j] !== word[idx]) return false;

    visited[i][j] = true;

    for (let [dx, dy] of direction) {
      if (dfs(i + dx, j + dy, idx + 1)) {
        return true;
      }
    }

    visited[i][j] = false; // backtrack
    return false;
  }

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (dfs(i, j, 0)) {
        return true;
      }
    }
  }

  return false;
}

console.log(wordSearch(board, word));
