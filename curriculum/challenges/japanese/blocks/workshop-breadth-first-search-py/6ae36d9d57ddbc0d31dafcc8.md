---
id: 6ae36d9d57ddbc0d31dafcc8
title: ステップ 10
challengeType: 20
dashedName: step-10
---

# --description--

`current` の各隣接ノードは、`current` よりも `root` から1つ多くのエッジ離れています。

`if` 文の中で、`print` を呼び出した後に、`neighbor` の距離を `current` の距離に `1` を足した値に設定してください。

コンソールには、ノード `1` と `2` がノード `0` から距離 `1` にあることが表示されています。

# --hints--

`if` 文の中で、`neighbor` の距離を `current` の距離に `1` を足した値に設定してください。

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
