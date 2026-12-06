function main(input) {
  const tokens = input.trim().split(/\s+/).map(Number);
  if (tokens.length < 2) return;

  const target = tokens[1];
  const arr = tokens.slice(2);

  const dp = new Array(target + 1).fill(false);
  dp[0] = true;

  for (const num of arr) {
    for (let i = target; i >= num; i--) {
      if (dp[i - num]) {
        dp[i] = true;
      }
    }
  }

  console.log(dp[target] ? "Yes" : "No");
}

/* 5 11
10 8 14 3 10 */
