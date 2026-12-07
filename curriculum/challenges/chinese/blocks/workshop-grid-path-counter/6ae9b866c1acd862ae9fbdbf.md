---
id: 6ae9b866c1acd862ae9fbdbf
title: 第 1 步
challengeType: 20
dashedName: step-1
---

# --description--

在本次工作坊中，你将构建一个网格路径计数器。

首先创建一个名为 `warehouse` 的变量，并赋值为空列表。

这个列表表现仓库地面为一个网格。列表中的每一项都是一个表现行的列表。

每一行包含数字，其中 `0` 表示开放的平方，`1` 表示被箱子阻挡且路径无法通过的平方。

# --hints--

你应该有一个名为 `warehouse` 的变量。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("warehouse")
  `)
})
```

你的 `warehouse` 变量应该是一个空列表。

```js
({
  test: () =>
    runPython(`
    assert warehouse == []
  `)
})
```

# --seed--

## --seed-contents--

```py
--fcc-editable-region--

--fcc-editable-region--
```
