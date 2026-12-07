---
id: 6ae8a44f6bba235d1fc5ad4d
title: 第 9 步
challengeType: 20
dashedName: step-9
---

# --description--

同一行中，數字也不能出現兩次。

創建一個 `for` 迴圈，使用 `r` 作為迴圈變數，迭代 `range(9)`。在迴圈內，檢查 `board[r][col]` 是否相等於 `num`，如果是，則傳回 `False`。

# --hints--

你應該在 `is_valid` 裡有一個 `for` 迴圈，使用 `r` 作為迴圈變數，迭代 `range(9)`。

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("is_valid").find_for("r", "range(9)").is_empty()
  `)
})
```

你應該在 `for` 迴圈內有一個 `if` 述語，檢查 `board[r][col] == num`。

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("is_valid").find_for("r", "range(9)").find_bodies()[0].find_if("board[r][col] == num").is_empty()
  `)
})
```

你應該在你的 `if` 述語中傳回 `False`。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("is_valid").find_for("r", "range(9)").find_bodies()[0].find_if("board[r][col] == num").find_bodies()[0].is_equivalent("return False")
  `)
})
```

# --seed--

## --seed-contents--

```py
puzzle = [
    [0, 0, 2, 0, 0, 8, 0, 0, 0],
    [0, 0, 0, 0, 0, 3, 7, 6, 2],
    [4, 3, 0, 0, 0, 0, 8, 0, 0],
    [0, 5, 0, 0, 3, 0, 0, 9, 0],
    [0, 4, 0, 0, 0, 0, 0, 2, 6],
    [0, 0, 0, 4, 6, 7, 0, 0, 0],
    [0, 8, 6, 7, 0, 4, 0, 0, 0],
    [0, 0, 0, 5, 1, 9, 0, 0, 8],
    [1, 7, 0, 0, 0, 6, 0, 0, 5]
]


def print_board(board):
    for row in board:
        print(' '.join(str(num) if num else '*' for num in row))


def find_empty_cell(board):
    for row in range(9):
        for col in range(9):
            if board[row][col] == 0:
                return row, col
    return None


def is_valid(board, row, col, num):
    if num in board[row]:
        return False

--fcc-editable-region--
    
--fcc-editable-region--


print_board(puzzle)
print(find_empty_cell(puzzle))
```
