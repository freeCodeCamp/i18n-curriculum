---
id: 6ae8a44f6bba235d1fc5ad4d
title: Paso 9
challengeType: 20
dashedName: step-9
---

# --description--

Un número no puede aparecer dos veces en la misma columna tampoco.

Crea un ciclo `for` que itere sobre `range(9)` usando `r` como variable del ciclo. Dentro del ciclo, verifica si `board[r][col]` es igual a `num` y devuelve `False` si lo es.

# --hints--

Debes tener un ciclo `for` que itere sobre `range(9)` usando `r` como variable del ciclo dentro de `is_valid`.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("is_valid").find_for("r", "range(9)").is_empty()
  `)
})
```

Debes tener una sentencia `if` que verifique si `board[r][col] == num` dentro de tu ciclo `for`.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("is_valid").find_for("r", "range(9)").find_bodies()[0].find_if("board[r][col] == num").is_empty()
  `)
})
```

Debes devolver `False` dentro de tu sentencia `if`.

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
