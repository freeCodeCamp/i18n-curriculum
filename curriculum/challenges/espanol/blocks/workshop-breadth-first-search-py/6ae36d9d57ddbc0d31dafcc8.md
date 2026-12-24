---
id: 6ae36d9d57ddbc0d31dafcc8
title: Paso 10
challengeType: 20
dashedName: step-10
---

# --description--

Cada vecino de `current` está a un borde más lejos de `root` que `current`.

Dentro de tu sentencia `if`, después de la llamada a `print`, asigna la distancia de `neighbor` a la distancia de `current` más `1`.

La consola ahora muestra que los nodos `1` y `2` están a una distancia de `1` del nodo `0`.

# --hints--

Dentro de tu sentencia `if`, debes asignar la distancia de `neighbor` a la distancia de `current` más `1`.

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
