---
id: 6ae36d9cf4a2e6de82f4ebc1
title: 9단계
challengeType: 20
dashedName: step-9
---

# --description--

콘솔은 그래프의 모든 노드를 보여주지만, 값이 `1`인 노드만 `current`의 이웃입니다.

`for` 루프 안의 `print` 호출을 `is_connected`가 참인지 확인하는 `if` 문으로 바꾸세요. 그 안에서 문자열 `Neighbor:`와 공백, 그리고 `neighbor` 값을 출력하세요.

# --hints--

코드에 `print(neighbor, is_connected)`가 있으면 안 됩니다.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

`for` 루프 안에 `is_connected`가 참인지 확인하는 `if` 문이 있어야 합니다.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

`if` 문 안에서 문자열 `Neighbor:`와 공백, 그리고 `neighbor` 값을 출력해야 합니다.

```js
({
  test: () =>
    runPython(`
    _print = _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0]
    assert _print.is_equivalent("print('Neighbor:', neighbor)") or _print.is_equivalent("print(f'Neighbor: {neighbor}')")
  `)
})
```

# --seed--

## --seed-contents--

```py
def bfs(graph, root):
    distances = {}
    for node in range(len(graph)):
        distances[node] = float('inf')
    distances[root] = 0
    queue = [root]

    while queue:
        current = queue.pop(0)
        print('Visiting', current)

        for neighbor, is_connected in enumerate(graph[current]):
--fcc-editable-region--
            print(neighbor, is_connected)
--fcc-editable-region--

    return distances


graph = [
    [0, 1, 1, 0, 0, 0],
    [1, 0, 0, 1, 0, 0],
    [1, 0, 0, 1, 0, 0],
    [0, 1, 1, 0, 1, 0],
    [0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0]
]

print(bfs(graph, 0))
```
