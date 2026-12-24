---
id: 6ae36d9f25f24e4ccfebf88c
title: 第 12 步
challengeType: 20
dashedName: step-12
---

# --description--

现在也需要访问 `current` 的邻居。在你的 `if` 语句内，设置完 `neighbor` 的距离后，将 `neighbor` 添加到 `queue` 的末尾。

控制台显示了整个查找过程：节点按层级访问，节点 `3` 是从节点 `1` 到达的，所以当访问节点 `2` 时会跳过它。节点 `5` 从未被访问，因此它的距离保持为 `inf`。

# --hints--

在你的 `if` 语句内，你应该将 `neighbor` 追加到 `queue`。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0][2].is_equivalent("queue.append(neighbor)")
  `)
})
```

`bfs(graph, 0)` 应该返回 `{0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: float('inf')}`。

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
