---
id: 6ae9bdbb27ebb2d2250ed1bb
title: Passaggio 4
challengeType: 20
dashedName: step-4
---

# --description--

Avrai anche bisogno di un pavimento senza riquadri, così puoi confrontare i risultati.

Sotto `warehouse`, crea una variabile chiamata `open_floor` che contenga quattro righe di quattro valori `0` ciascuna.

# --hints--

Dovresti avere una variabile chiamata `open_floor`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

La tua variabile `open_floor` dovrebbe avere quattro righe di quattro valori `0` ciascuna.

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

La tua variabile `open_floor` dovrebbe contenere solo valori `0`.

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
