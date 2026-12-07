---
id: 6ae9bdbb27ebb2d2250ed1bb
title: Schritt 4
challengeType: 20
dashedName: step-4
---

# --description--

Sie benötigen auch einen Boden ohne Kisten, damit Sie die Ergebnisse vergleichen können.

Erstellen Sie unterhalb von `warehouse` eine Variable namens `open_floor`, die vier Reihen mit jeweils vier `0`-Werten enthält.

# --hints--

Sie sollten eine Variable namens `open_floor` haben.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

Ihre Variable `open_floor` sollte vier Reihen mit jeweils vier `0`-Werten enthalten.

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

Ihre Variable `open_floor` sollte nur `0`-Werte enthalten.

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
