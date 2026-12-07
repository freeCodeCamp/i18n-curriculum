---
id: 6ae9bdbb27ebb2d2250ed1bb
title: 4단계
challengeType: 20
dashedName: step-4
---

# --description--

결과를 비교할 수 있도록 상자가 없는 바닥도 필요합니다.

`warehouse` 아래에 네 줄로 이루어진 각 줄마다 네 개의 `0` 값을 가진 `open_floor`라는 변수를 만드세요.

# --hints--

`open_floor`라는 변수가 있어야 합니다.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("open_floor")
  `)
})
```

`open_floor` 변수는 네 줄로 이루어져 있고 각 줄마다 네 개의 `0` 값을 가져야 합니다.

```js
({
  test: () =>
    runPython(`
    assert len(open_floor) == 4
    assert all(len(row) == 4 for row in open_floor)
  `)
})
```

`open_floor` 변수에는 오직 `0` 값만 포함되어야 합니다.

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
