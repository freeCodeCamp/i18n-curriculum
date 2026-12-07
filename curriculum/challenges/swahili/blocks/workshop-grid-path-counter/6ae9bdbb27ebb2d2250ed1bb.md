---
id: 6ae9bdbb27ebb2d2250ed1bb
title: Hatua 4
challengeType: 20
dashedName: step-4
---

# --description--

Pia utahitaji sakafu isiyo na masanduku, ili uweze kulinganisha matokeo.

Chini ya `warehouse`, tengeneza kigezo kinachoitwa `open_floor` kinachoshikilia safu nne za thamani nne za `0` kila moja.

# --hints--

Unapaswa kuwa na kigezo kinachoitwa `open_floor`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

Kigezo chako cha `open_floor` kinapaswa kuwa na safu nne za thamani nne za `0` kila moja.

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

Kigezo chako cha `open_floor` kinapaswa kuwa na thamani za `0` pekee.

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
