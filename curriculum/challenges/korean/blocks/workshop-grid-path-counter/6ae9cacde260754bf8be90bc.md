---
id: 6ae9cacde260754bf8be90bc
title: 14단계
challengeType: 20
dashedName: step-14
---

# --description--

함수가 작동하지만, 많은 반복 작업을 수행하고 있습니다.

이를 확인하려면 함수 본문의 첫 줄에 `print(row, col)`을 추가하고 터미널을 확인하세요.

# --hints--

당신의 `count_paths_top_down` 함수는 첫 줄에 `print(row, col)`을 포함해야 합니다.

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
