---
id: 6ae9beefa9c96f1b5d4d9de5
title: ステップ 5
challengeType: 20
dashedName: step-5
---

# --description--

次に、任意のマスへの経路の数を数える関数を作成します。経路は右か下にしか進めないため、マスには上か左からしか入れません。つまり、あるマスへの経路の数は、その上のマスと左のマスへの経路の合計になります。

これを行うために、`grid`、`row`、`col`をパラメータに持つ`count_paths_top_down`という名前の関数を作成してください。今は関数の本体に`pass`を追加してください。

# --hints--

`count_paths_top_down`という名前の関数を定義してください。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

`count_paths_top_down`関数は`grid`、`row`、`col`をパラメータに持つ必要があります。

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

`count_paths_top_down`関数の本体に`pass`を追加してください。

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
