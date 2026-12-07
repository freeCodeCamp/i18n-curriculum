---
id: 6ae9beefa9c96f1b5d4d9de5
title: 5단계
challengeType: 20
dashedName: step-5
---

# --description--

다음으로, 임의의 칸까지 가는 경로 수를 세는 함수를 만들 거예요. 경로는 오른쪽이나 아래로만 이동할 수 있으므로, 칸에 들어올 수 있는 방향은 위쪽이나 왼쪽뿐입니다. 따라서 한 칸까지 가는 경로 수는 그 칸 위와 왼쪽 칸까지 가는 경로 수의 합입니다.

이를 위해 `grid`, `row`, `col`을 매개변수로 받는 `count_paths_top_down` 함수를 만드세요. 함수 본문에는 일단 `pass`를 추가하세요.

# --hints--

`count_paths_top_down`라는 이름의 함수를 정의하세요.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

`count_paths_top_down` 함수는 `grid`, `row`, `col`을 매개변수로 가져야 합니다.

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

`count_paths_top_down` 함수 본문에 `pass`를 추가하세요.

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
