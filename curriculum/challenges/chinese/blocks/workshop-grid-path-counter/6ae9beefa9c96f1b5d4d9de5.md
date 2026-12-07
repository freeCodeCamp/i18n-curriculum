---
id: 6ae9beefa9c96f1b5d4d9de5
title: 第 5 步
challengeType: 20
dashedName: step-5
---

# --description--

接下来，你将创建一个函数来计算到任意平方的路径数。路径只能向右或向下移动，因此只能从上方或左侧进入一个平方。这意味着到某个平方的路径数是到其上方平方和左侧平方路径数的总和。

为此，创建一个名为 `count_paths_top_down` 的函数，参数为 `grid`、`row` 和 `col`。暂时在函数体内添加 `pass`。

# --hints--

你应该定义一个名为 `count_paths_top_down` 的函数。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

你的 `count_paths_top_down` 函数应包含 `grid`、`row` 和 `col` 作为参数。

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

你应该在 `count_paths_top_down` 函数体内添加 `pass`。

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
