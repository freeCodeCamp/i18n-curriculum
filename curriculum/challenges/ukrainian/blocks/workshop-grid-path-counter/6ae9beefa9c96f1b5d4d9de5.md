---
id: 6ae9beefa9c96f1b5d4d9de5
title: Крок 5
challengeType: 20
dashedName: step-5
---

# --description--

Далі ви створите функцію, яка рахує шляхи до будь-якої клітинки. Шлях може рухатися лише вправо або вниз, тому він може увійти в клітинку лише зверху або зліва. Це означає, що кількість шляхів до клітинки дорівнює сумі шляхів до клітинки зверху та клітинки зліва.

Для цього створіть функцію з назвою `count_paths_top_down` з параметрами `grid`, `row` і `col`. Наразі додайте в її тіло `pass`.

# --hints--

Ви повинні визначити функцію з назвою `count_paths_top_down`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

Ваша функція `count_paths_top_down` повинна мати параметри `grid`, `row` і `col`.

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

Ви повинні додати `pass` у тіло вашої функції `count_paths_top_down`.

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
