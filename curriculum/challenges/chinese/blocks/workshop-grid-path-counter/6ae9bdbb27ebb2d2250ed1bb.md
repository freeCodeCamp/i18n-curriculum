---
id: 6ae9bdbb27ebb2d2250ed1bb
title: 第 4 步
challengeType: 20
dashedName: step-4
---

# --description--

你还需要一个没有箱子的地板，这样你才能比较结果。

在 `warehouse` 下面，创建一个名为 `open_floor` 的变量，它包含四行，每行有四个 `0` 值。

# --hints--

你应该有一个名为 `open_floor` 的变量。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

你的 `open_floor` 变量应该有四行，每行有四个 `0` 值。

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

你的 `open_floor` 变量应该只包含 `0` 值。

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
