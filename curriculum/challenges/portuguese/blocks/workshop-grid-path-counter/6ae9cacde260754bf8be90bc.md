---
id: 6ae9cacde260754bf8be90bc
title: Passo 14
challengeType: 20
dashedName: step-14
---

# --description--

Sua função funciona, mas faz muito trabalho repetido.

Para ver isso em ação, adicione `print(row, col)` como a primeira linha do corpo da função e dê uma olhada no terminal.

# --hints--

Sua função `count_paths_top_down` deve ter `print(row, col)` como sua primeira linha.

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
