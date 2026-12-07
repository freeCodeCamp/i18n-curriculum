---
id: 6ae9b866c1acd862ae9fbdbf
title: Schritt 1
challengeType: 20
dashedName: step-1
---

# --description--

In diesem Workshop bauen Sie einen Zähler für Wege in einem Raster.

Beginnen Sie damit, eine Variable namens `warehouse` zu erstellen und ihr eine leere Liste zuzuweisen.

Diese Liste stellt den Lagerboden als Raster dar. Jedes Element darin wird eine Liste sein, die eine Reihe darstellt.

Jede Reihe enthält Zahlen, wobei `0` ein freies Feld bedeutet und `1` ein Feld, das durch eine Kiste blockiert ist und durch das kein Weg führt.

# --hints--

Sie sollten eine Variable namens `warehouse` haben.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("warehouse")
  `)
})
```

Ihre Variable `warehouse` sollte eine leere Liste sein.

```js
({
  test: () =>
    runPython(`
    assert warehouse == []
  `)
})
```

# --seed--

## --seed-contents--

```py
--fcc-editable-region--

--fcc-editable-region--
```
