---
id: 6ae36d9f25f24e4ccfebf88c
title: Paso 12
challengeType: 20
dashedName: step-12
---

# --description--

Ahora también hay que visitar a los vecinos de `current`. Dentro de tu sentencia `if`, después de establecer la distancia de `neighbor`, agrega `neighbor` al final de `queue`.

La consola muestra toda la búsqueda: los nodos se visitan nivel por nivel, y el nodo `3` se alcanza desde el nodo `1`, por lo que se omite cuando se visita el nodo `2`. El nodo `5` nunca se visita, así que su distancia permanece en `inf`.

# --hints--

Dentro de tu sentencia `if`, debes agregar `neighbor` a `queue`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0][2].is_equivalent("queue.append(neighbor)")
  `)
})
```

`bfs(graph, 0)` debería devolver `{0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: float('inf')}`.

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
