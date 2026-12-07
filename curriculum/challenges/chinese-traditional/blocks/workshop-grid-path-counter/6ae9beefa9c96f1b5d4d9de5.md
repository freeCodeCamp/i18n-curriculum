---
id: 6ae9beefa9c96f1b5d4d9de5
title: 第 5 步
challengeType: 20
dashedName: step-5
---

# --description--

接下來，你將創建一個函式，用來計算到任意方格的路徑數。路徑只能向右或向下移動，因此只能從上方或左方進入方格。這表示到某個方格的路徑數是到該方格上方方格和左方方格的路徑數之和。

為此，創建一個名為 `count_paths_top_down` 的函式，並以 `grid`、`row` 和 `col` 作為參數。暫時在函式主體中加入 `pass`。

# --hints--

你應該定義一個名為 `count_paths_top_down` 的函式。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

你的 `count_paths_top_down` 函式應該有 `grid`、`row` 和 `col` 作為參數。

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

你應該在 `count_paths_top_down` 函式的主體中加入 `pass`。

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
