---
id: 6ae9b866c1acd862ae9fbdbf
title: 1단계
challengeType: 20
dashedName: step-1
---

# --description--

이 워크숍에서는 그리드 경로 계산기를 만드세요.

`warehouse`라는 변수를 만들고 빈 리스트를 할당하는 것부터 시작하세요.

이 리스트는 창고 바닥을 그리드로 나타냅니다. 각 항목은 행을 나타내는 리스트가 될 것입니다.

각 행에는 숫자가 들어가며, `0`은 열린 칸을, `1`은 상자로 막혀 경로가 통과할 수 없는 칸을 의미합니다.

# --hints--

`warehouse`라는 변수가 있어야 합니다.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("warehouse")
  `)
})
```

`warehouse` 변수는 빈 리스트여야 합니다.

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
