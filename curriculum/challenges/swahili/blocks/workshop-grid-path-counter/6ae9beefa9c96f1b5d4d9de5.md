---
id: 6ae9beefa9c96f1b5d4d9de5
title: Hatua 5
challengeType: 20
dashedName: step-5
---

# --description--

Ifuatayo, utaunda kitendakazi kinachohesabu njia za kufikia mraba wowote. Njia inaweza kusogea tu kulia au chini, kwa hivyo inaweza kuingia mraba kutoka juu au kutoka kushoto tu. Hii inamaanisha idadi ya njia za kufikia mraba ni jumla ya njia za kufikia mraba lililopo juu yake na mraba uliopo kushoto yake.

Ili kufanya hivi, unda kitendakazi kinachoitwa `count_paths_top_down` chenye `grid`, `row` na `col` kama vigezo. Ongeza `pass` mwilini kwa sasa.

# --hints--

Unapaswa kufafanua kitendakazi kinachoitwa `count_paths_top_down`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

Kitendakazi chako cha `count_paths_top_down` kinapaswa kuwa na `grid`, `row` na `col` kama vigezo vyake.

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

Unapaswa kuongeza `pass` mwilini mwa kitendakazi chako cha `count_paths_top_down`.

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
