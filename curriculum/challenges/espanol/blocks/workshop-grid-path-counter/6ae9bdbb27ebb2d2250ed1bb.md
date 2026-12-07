---
id: 6ae9bdbb27ebb2d2250ed1bb
title: Paso 4
challengeType: 20
dashedName: step-4
---

# --description--

También necesitarás un piso sin cajas para que puedas comparar los resultados.

Debajo de `warehouse`, crea una variable llamada `open_floor` que contenga cuatro filas de cuatro valores `0` cada una.

# --hints--

Debes tener una variable llamada `open_floor`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

Tu variable `open_floor` debe tener cuatro filas de cuatro valores `0` cada una.

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

Tu variable `open_floor` debe contener solo valores `0`.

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
