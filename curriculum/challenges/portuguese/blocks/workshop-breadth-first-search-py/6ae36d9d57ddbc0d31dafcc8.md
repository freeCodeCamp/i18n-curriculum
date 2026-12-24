---
id: 6ae36d9d57ddbc0d31dafcc8
title: Passo 10
challengeType: 20
dashedName: step-10
---

# --description--

Cada vizinho de `current` está a uma aresta a mais de `root` do que `current`.

Dentro da sua declaração `if`, depois da chamada `print`, defina a distância de `neighbor` como a distância de `current` mais `1`.

O console agora mostra que os nós `1` e `2` estão a uma distância de `1` do nó `0`.

# --hints--

Dentro da sua declaração `if`, você deve definir a distância de `neighbor` como a distância de `current` mais `1`.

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
