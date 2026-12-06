function main(input) {
  const tokens = input.trim().split(/\s+/).map(Number);
  if (tokens.length === 0) return;

  let idx = 0;
  const t = tokens[idx++];

  for (let tc = 0; tc < t; tc++) {
    const n = tokens[idx++];
    const m = tokens[idx++];

    const dp = new Array(m).fill(0);

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < m; c++) {
        const cell = tokens[idx++];

        if (cell === 1) {
          dp[c] = 0;
        } else if (r === 0 && c === 0) {
          dp[c] = 1;
        } else {
          const fromTop = dp[c];
          const fromLeft = c > 0 ? dp[c - 1] : 0;
          dp[c] = fromTop + fromLeft;
        }
      }
    }

    console.log(dp[m - 1]);
  }
}
