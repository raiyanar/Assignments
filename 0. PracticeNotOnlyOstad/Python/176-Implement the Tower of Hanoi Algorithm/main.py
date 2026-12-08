def hanoi_solver(n):
    # Three rods. Rod 0 has all disks, biggest at bottom (index 0), smallest at top (last index).
    rods = [list(range(n, 0, -1)), [], []]
    moves = []

    def record():
        moves.append(" ".join(str(rod) for rod in rods))

    def move(count, source, target, helper):
        if count == 0:
            return
        # Step 1: move count-1 disks from source to helper
        move(count - 1, source, helper, target)
        # Step 2: move the biggest remaining disk from source to target
        disk = rods[source].pop()
        rods[target].append(disk)
        record()
        # Step 3: move count-1 disks from helper to target
        move(count - 1, helper, target, source)

    record()  # starting arrangement
    move(n, 0, 2, 1)  # solve: rod 0 → rod 2, using rod 1
    return "\n".join(moves)


print(hanoi_solver(5))
