---
id: 6ae36d9d57ddbc0d31dafcc8
title: 第 10 步
challengeType: 20
dashedName: step-10
---

# --description--

`current` 的每個鄰居距離 `root` 比 `current` 多一條邊。

在你的 `if` 述語中，於 `print` 呼叫之後，將 `neighbor` 的距離設為 `current` 的距離加上 `1`。

主控台現在顯示節點 `1` 和 `2` 與節點 `0` 的距離是 `1`。

# --hints--

在你的 `if` 述語內，應該將 `neighbor` 的距離設為 `current` 的距離加上 `1`。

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
