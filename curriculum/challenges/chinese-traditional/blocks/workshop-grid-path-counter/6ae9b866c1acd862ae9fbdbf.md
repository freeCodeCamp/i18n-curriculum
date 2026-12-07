---
id: 6ae9b866c1acd862ae9fbdbf
title: 第 1 步
challengeType: 20
dashedName: step-1
---

# --description--

在這個工作坊中，你將建置一個網格路徑計數器。

首先建立一個名為 `warehouse` 的變數，並指定一個空的列表。

這個列表表述倉庫地板的網格。裡面的每個項目都是一個列表，代表一列。

每列會包含數字，其中 `0` 代表開放的方格，`1` 代表被箱子阻擋、無法通過的方格。

# --hints--

你應該有一個名為 `warehouse` 的變數。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("warehouse")
  `)
})
```

你的 `warehouse` 變數應該是一個空的列表。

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
