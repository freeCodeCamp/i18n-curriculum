---
id: 6ae9b866c1acd862ae9fbdbf
title: ステップ 1
challengeType: 20
dashedName: step-1
---

# --description--

このワークショップでは、グリッドの経路カウンターを作成します。

`warehouse` という名前の変数を作成し、空のリストを代入することから始めてください。

このリストは倉庫の床をグリッドとして表します。その中の各アイテムは行を表すリストになります。

各行には数字が含まれ、`0` は通行可能なマスを、`1` は箱で塞がれていて経路が通れないマスを表します。

# --hints--

`warehouse` という名前の変数が必要です。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("warehouse")
  `)
})
```

`warehouse` 変数には空のリストを代入してください。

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
