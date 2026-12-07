---
id: 6ae9bdbb27ebb2d2250ed1bb
title: ステップ 4
challengeType: 20
dashedName: step-4
---

# --description--

結果を比較できるように、箱がない床も必要です。

`warehouse`の下に、4行4列の`0`の値を持つ`open_floor`という変数を作成してください。

# --hints--

`open_floor`という名前の変数を用意してください。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

`open_floor`変数は4行4列の`0`の値を持っている必要があります。

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

`open_floor`変数には`0`の値だけが含まれている必要があります。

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
