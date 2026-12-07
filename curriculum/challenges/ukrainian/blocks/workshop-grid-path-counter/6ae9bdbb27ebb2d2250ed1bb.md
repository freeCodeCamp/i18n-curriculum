---
id: 6ae9bdbb27ebb2d2250ed1bb
title: Крок 4
challengeType: 20
dashedName: step-4
---

# --description--

Вам також знадобиться підлога без блоків, щоб ви могли порівнювати результати.

Під `warehouse` створіть змінну з назвою `open_floor`, яка містить чотири рядки по чотири `0` у кожному.

# --hints--

У вас має бути змінна з назвою `open_floor`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

Ваша змінна `open_floor` має містити чотири рядки по чотири `0` у кожному.

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

Ваша змінна `open_floor` має містити лише `0`.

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
