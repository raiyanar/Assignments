def square_root_bisection(number, tolerance=1e-7, max_iterations=100):
    # Reject negatives
    if number < 0:
        raise ValueError(
            "Square root of negative number is not defined in real numbers"
        )

    # 0 and 1 are their own square roots — special case
    if number == 0 or number == 1:
        print(f"The square root of {number} is {number}")
        return number

    # The answer is trapped between low and high
    low = 0
    high = max(
        1, number
    )  # max(1, ...) keeps small numbers (like 0.001) inside the trap

    for _ in range(max_iterations):
        mid = (low + high) / 2

        # Converged? The trap is small enough → mid is our answer
        if high - low <= tolerance:
            print(f"The square root of {number} is approximately {mid}")
            return mid

        # Self-check: is mid too small or too big?
        if mid * mid < number:
            low = mid  # too small → raise the floor
        else:
            high = mid  # too big → lower the ceiling

    # Ran out of guesses without shrinking the trap enough
    print(f"Failed to converge within {max_iterations} iterations")
    return None
