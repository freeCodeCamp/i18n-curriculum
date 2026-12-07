---
id: 6ae9beefa9c96f1b5d4d9de5
title: الخطوة 5
challengeType: 20
dashedName: step-5
---

# --description--

بعد ذلك، ستُنشئ دالة تحسب عدد المسارات إلى أي مربع. يمكن للمسار أن يتحرك فقط إلى اليمين أو إلى الأسفل، لذا يمكنه الدخول إلى المربع فقط من الأعلى أو من اليسار. هذا يعني أن عدد المسارات إلى مربع ما هو مجموع المسارات إلى المربع الذي فوقه والمربع الذي إلى يساره.

للقيام بذلك، أنشئ دالة باسم `count_paths_top_down` مع `grid` و`row` و`col` كمعلمات. أضف `pass` إلى جسم الدالة في الوقت الحالي.

# --hints--

يجب أن تعرف دالة باسم `count_paths_top_down`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

يجب أن تحتوي دالة `count_paths_top_down` على `grid` و`row` و`col` كمعلمات.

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

يجب أن تضيف `pass` إلى جسم دالة `count_paths_top_down`.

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
