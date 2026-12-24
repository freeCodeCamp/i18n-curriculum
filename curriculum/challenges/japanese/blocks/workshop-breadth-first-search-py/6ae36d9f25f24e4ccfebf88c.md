---
id: 6ae36d9f25f24e4ccfebf88c
title: ステップ 12
challengeType: 20
dashedName: step-12
---

# --description--

今度は`current`の隣接ノードも訪問する必要があります。`if`文の中で、`neighbor`の距離を設定した後に、`neighbor`を`queue`の末尾に追加してください。

コンソールには検索全体が表示されます：ノードはレベルごとに訪問され、ノード`3`はノード`1`から到達されるため、ノード`2`が訪問されたときはスキップされます。ノード`5`は一度も訪問されないので、その距離は`inf`のままです。

# --hints--

`if`文の中で、`neighbor`を`queue`に追加してください。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0][2].is_equivalent("queue.append(neighbor)")
  `)
})
```

`bfs(graph, 0)`は`{0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: float('inf')}`を返すはずです。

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
