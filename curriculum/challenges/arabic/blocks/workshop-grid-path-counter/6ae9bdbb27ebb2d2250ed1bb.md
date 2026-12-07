---
id: 6ae9bdbb27ebb2d2250ed1bb
title: الخطوة 4
challengeType: 20
dashedName: step-4
---

# --description--

ستحتاج أيضًا إلى أرضية بدون صناديق، حتى تتمكن من مقارنة النتائج.

أسفل `warehouse`، عرّف متغيرًا باسم `open_floor` يحتوي على أربعة صفوف، كل صف يحتوي على أربعة قيم `0`.

# --hints--

يجب أن يكون لديك متغير باسم `open_floor`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

يجب أن يحتوي متغير `open_floor` على أربعة صفوف، كل صف يحتوي على أربعة قيم `0`.

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

يجب أن يحتوي متغير `open_floor` على قيم `0` فقط.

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
