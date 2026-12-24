---
id: 6ae36d9d57ddbc0d31dafcc8
title: Passaggio 10
challengeType: 20
dashedName: step-10
---

# --description--

Ogni vicino di `current` è a un arco di distanza in più da `root` rispetto a `current`.

All'interno della tua istruzione `if`, dopo la chiamata a `print`, imposta la distanza di `neighbor` alla distanza di `current` più `1`.

La console ora mostra che i nodi `1` e `2` sono a una distanza di `1` dal nodo `0`.

# --hints--

All'interno della tua istruzione `if`, dovresti impostare la distanza di `neighbor` alla distanza di `current` più `1`.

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
