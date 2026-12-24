---
id: 6ae36d9f25f24e4ccfebf88c
title: 第 12 步驟
challengeType: 20
dashedName: step-12
---

# --description--

現在也需要拜訪 `current` 的鄰居。在你的 `if` 述語內，設定完 `neighbor` 的距離後，將 `neighbor` 添加到 `queue` 的尾端。

主控台顯示整個搜尋過程：節點是依層次拜訪的，節點 `3` 是從節點 `1` 到達的，所以在拜訪節點 `2` 時會跳過它。節點 `5` 從未被拜訪，因此它的距離保持為 `inf`。

# --hints--

在你的 `if` 述語內，你應該將 `neighbor` 附加到 `queue`。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0][2].is_equivalent("queue.append(neighbor)")
  `)
})
```

`bfs(graph, 0)` 應該傳回 `{0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: float('inf')}`。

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
