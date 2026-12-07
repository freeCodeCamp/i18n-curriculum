---
id: 6ae9cacde260754bf8be90bc
title: 第 14 步
challengeType: 20
dashedName: step-14
---

# --description--

你的函式（程式）可以正常運作，但它做了很多重複的工作。

要看到這個運作情況，請在函式主體的第一行加入 `print(row, col)`，然後查看終端機。

# --hints--

你的 `count_paths_top_down` 函式（程式）應該在第一行有 `print(row, col)`。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("count_paths_top_down").find_body()[0].is_equivalent("print(row, col)")
  `)
})
```

# --seed--

## --seed-contents--

```py
warehouse = [
    [0, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 0, 1],
    [1, 0, 0, 0],
]

open_floor = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
]

def count_paths_top_down(grid, row, col):
    --fcc-editable-region--

    --fcc-editable-region--
    if row < 0 or col < 0 or grid[row][col] == 1:
        return 0

    if row == 0 and col == 0:
        return 1

    from_above = count_paths_top_down(grid, row - 1, col)
    from_left = count_paths_top_down(grid, row, col - 1)

    return from_above + from_left

print(count_paths_top_down(warehouse, 3, 3))
print(count_paths_top_down(open_floor, 3, 3))
```
