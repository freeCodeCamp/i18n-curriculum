---
id: 6ae9bdbb27ebb2d2250ed1bb
title: 第 4 步
challengeType: 20
dashedName: step-4
---

# --description--

你還需要一個沒有箱子的地板，這樣才能比較結果。

在 `warehouse` 下面，創建一個名為 `open_floor` 的變數，裡面包含四列，每列有四個 `0` 值。

# --hints--

你應該有一個名為 `open_floor` 的變數。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

你的 `open_floor` 變數應該有四列，每列有四個 `0` 值。

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

你的 `open_floor` 變數應該只包含 `0` 值。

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
