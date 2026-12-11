def solve_n_queens(n):
    if n < 1:
        return []

    solutions = []
    board = []

    def is_safe(row, col):
        for prev_row, prev_col in enumerate(board):
            if prev_col == col or abs(row - prev_row) == abs(row - prev_row) == abs(
                col - prev_col
            ):
                return False

        return True

    def backtrack(row):
        if row == n:
            solutions.append(board.copy())
            return

        for col in range(n):
            if is_safe(row, col):
                board.append(col)
                backtrack(row + 1)
                board.pop()

    backtrack(0)
    return solutions


print(solve_n_queens(1))
print(solve_n_queens(4))

print(len(solve_n_queens(5)))
print(len(solve_n_queens(8)))
