---
id: 6ae36d9f25f24e4ccfebf88c
title: 12단계
challengeType: 20
dashedName: step-12
---

# --description--

이제 `current`의 이웃들도 방문해야 합니다. `if` 문 안에서 `neighbor`의 거리를 설정한 후에 `neighbor`를 `queue`의 끝에 추가하세요.

콘솔은 전체 탐색 과정을 보여줍니다: 노드들은 레벨별로 방문되고, 노드 `3`은 노드 `1`에서 도달되었기 때문에 노드 `2`가 방문될 때는 건너뜁니다. 노드 `5`는 절대 방문되지 않으므로 거리는 `inf`로 유지됩니다.

# --hints--

`if` 문 안에서 `neighbor`를 `queue`에 추가해야 합니다.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0][2].is_equivalent("queue.append(neighbor)")
  `)
})
```

`bfs(graph, 0)`는 `{0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: float('inf')}`를 반환해야 합니다.

```js
({
  test: () =>
    runPython(`
    assert bfs([[0, 1, 1, 0, 0, 0], [1, 0, 0, 1, 0, 0], [1, 0, 0, 1, 0, 0], [0, 1, 1, 0, 1, 0], [0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 0, 0]], 0) == {0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: float('inf')}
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
            if is_connected and distances[neighbor] == float('inf'):
                print('Neighbor:', neighbor)
                distances[neighbor] = distances[current] + 1
--fcc-editable-region--
                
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
