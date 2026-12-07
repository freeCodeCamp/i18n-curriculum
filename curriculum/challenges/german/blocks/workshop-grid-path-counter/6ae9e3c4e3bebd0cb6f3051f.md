---
id: 6ae9e3c4e3bebd0cb6f3051f
title: Schritt 24
challengeType: 20
dashedName: step-24
---

# --description--

Jetzt ist es Zeit, die `table` zu füllen.

Fügen Sie zwischen der `table`-Zuweisung und der `return`-Anweisung eine `for`-Schleife hinzu, die `r` verwendet, um über `range(row + 1)` zu iterieren. Fügen Sie vorerst `pass` in ihren Körper ein.

# --hints--

Sie sollten eine `for`-Schleife mit `r` als Schleifenvariable haben.

```js
({
  test: () =>
    runPython(`
    assert any(loop.find_for_vars().is_equivalent("r") for loop in _Node(_code).find_function("count_paths_bottom_up").find_for_loops())
  `)
})
```

Ihre `for`-Schleife sollte über `range(row + 1)` iterieren.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("count_paths_bottom_up").find_for("r", "range(row + 1)").is_empty()
  `)
})
```

Ihre `for`-Schleife sollte nach der `table`-Zuweisung und vor der `return`-Anweisung stehen.

```js
({
  test: () =>
    runPython(`
    body = _Node(_code).find_function("count_paths_bottom_up").find_body()
    assert body[0].is_equivalent("table = [[0] * (col + 1) for _ in range(row + 1)]")
    assert body[-1].is_equivalent("return table[row][col]")
    assert not body.find_for("r", "range(row + 1)").is_empty()
  `)
})
```

Sie sollten `pass` in den Körper Ihrer `for`-Schleife einfügen.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("count_paths_bottom_up").find_for("r", "range(row + 1)").find_bodies()[0].has_pass()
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

def count_paths_top_down(grid, row, col, memo=None):
    if memo is None:
        memo = {}

    if row < 0 or col < 0 or grid[row][col] == 1:
        return 0

    if row == 0 and col == 0:
        return 1

    if (row, col) in memo:
       return memo[(row, col)]

    from_above = count_paths_top_down(grid, row - 1, col, memo)
    from_left = count_paths_top_down(grid, row, col - 1, memo)

    memo[(row, col)] = from_above + from_left
    return memo[(row, col)]

def count_paths_bottom_up(grid, row, col):
    table = [[0] * (col + 1) for _ in range(row + 1)]
--fcc-editable-region--
    
--fcc-editable-region--

    return table[row][col]

print(count_paths_top_down(warehouse, 3, 3))
print(count_paths_top_down(open_floor, 3, 3))
```
