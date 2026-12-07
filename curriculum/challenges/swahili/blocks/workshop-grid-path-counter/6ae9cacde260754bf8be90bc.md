---
id: 6ae9cacde260754bf8be90bc
title: Hatua 14
challengeType: 20
dashedName: step-14
---

# --description--

Kitendakazi chako kinafanya kazi, lakini hufanya kazi nyingi zinazojirudia.

Ili kuona hilo likifanyika, ongeza `print(row, col)` kama mstari wa kwanza wa mwili wa kitendakazi na tazama kwenye terminali.

# --hints--

Kitendakazi chako cha `count_paths_top_down` kinapaswa kuwa na `print(row, col)` kama mstari wake wa kwanza.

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
