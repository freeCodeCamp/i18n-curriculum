---
id: 6ae36d9d57ddbc0d31dafcc8
title: 10단계
challengeType: 20
dashedName: step-10
---

# --description--

`current`의 각 이웃은 `current`보다 `root`에서 한 개의 간선이 더 멉니다.

`if` 문 안에서 `print` 호출 후에 `neighbor`의 거리를 `current`의 거리에서 `1`을 더한 값으로 설정하세요.

콘솔에 이제 노드 `1`과 `2`가 노드 `0`에서 거리가 `1`임이 표시됩니다.

# --hints--

`if` 문 안에서 `neighbor`의 거리를 `current`의 거리에서 `1`을 더한 값으로 설정하세요.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0][1].is_equivalent("distances[neighbor] = distances[current] + 1")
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
            if is_connected:
                print('Neighbor:', neighbor)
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
