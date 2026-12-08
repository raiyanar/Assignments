def selection_sort(arr):
    n = len(arr)

    for i in range(n):
        min_idx = i  # assume smallest is at start of messy part
        for j in range(i + 1, n):  # scan the rest of the messy part
            if arr[j] < arr[min_idx]:
                min_idx = j  # found a new smallest → remember where it is

        if min_idx != i:  # only swap if it's actually somewhere else
            arr[i], arr[min_idx] = arr[min_idx], arr[i]

    return arr


print(selection_sort([5, 16, 99, 12, 567, 23, 15, 72, 3]))
print(
    selection_sort([1, 4, 2, 8, 345, 123, 43, 32, 5643, 63, 123, 43, 2, 55, 1, 234, 92])
)
