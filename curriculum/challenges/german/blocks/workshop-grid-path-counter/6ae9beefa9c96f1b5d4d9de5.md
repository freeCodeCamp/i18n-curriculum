---
id: 6ae9beefa9c96f1b5d4d9de5
title: Schritt 5
challengeType: 20
dashedName: step-5
---

# --description--

Als Nächstes erstellen Sie eine Funktion, die die Pfade zu einem beliebigen Feld zählt. Ein Pfad kann sich nur nach rechts oder nach unten bewegen, also kann er ein Feld nur von oben oder von links betreten. Das bedeutet, die Anzahl der Pfade zu einem Feld ist die Summe der Pfade zu dem Feld darüber und dem Feld links davon.

Erstellen Sie dazu eine Funktion namens `count_paths_top_down` mit den Parametern `grid`, `row` und `col`. Fügen Sie vorerst `pass` in den Funktionskörper ein.

# --hints--

Sie sollten eine Funktion namens `count_paths_top_down` definieren.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

Ihre Funktion `count_paths_top_down` sollte die Parameter `grid`, `row` und `col` haben.

```js
({
  test: () =>
    runPython(`
    from itertools import permutations
    func = _Node(_code).find_function("count_paths_top_down")
    assert any(func.has_args(", ".join(params)) for params in permutations(["grid", "row", "col"]))
  `)
})
```

Sie sollten `pass` in den Körper Ihrer Funktion `count_paths_top_down` einfügen.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("count_paths_top_down").has_pass()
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

--fcc-editable-region--

--fcc-editable-region--
```
