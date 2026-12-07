---
id: 6ae9bdbb27ebb2d2250ed1bb
title: Passo 4
challengeType: 20
dashedName: step-4
---

# --description--

Você também vai precisar de um chão sem caixas para poder comparar os resultados.

Abaixo de `warehouse`, crie uma variável chamada `open_floor` que contenha quatro linhas com quatro valores `0` cada.

# --hints--

Você deve ter uma variável chamada `open_floor`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

Sua variável `open_floor` deve ter quatro linhas com quatro valores `0` cada.

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

Sua variável `open_floor` deve conter apenas valores `0`.

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) > 0
    assert all(value == 0 for row in open_floor for value in row)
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

--fcc-editable-region--

--fcc-editable-region--
```
