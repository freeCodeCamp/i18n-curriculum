---
id: 6ae36d9cf4a2e6de82f4ebc1
title: Paso 9
challengeType: 20
dashedName: step-9
---

# --description--

La consola muestra cada nodo del grafo, pero solo aquellos con un valor de `1` son vecinos de `current`.

Reemplaza la llamada a `print` dentro de tu ciclo `for` con una sentencia `if` que verifique si `is_connected` es verdadero. Dentro de ella, imprime la cadena `Neighbor:` seguida de un espacio y el valor de `neighbor`.

# --hints--

No deberías tener `print(neighbor, is_connected)` en tu código.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

Deberías tener una sentencia `if` dentro de tu ciclo `for` que verifique si `is_connected` es verdadero.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

Dentro de tu sentencia `if`, deberías imprimir la cadena `Neighbor:` seguida de un espacio y el valor de `neighbor`.

```js
({
  test: () =>
    runPython(`
    _print = _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0]
    assert _print.is_equivalent("print('Neighbor:', neighbor)") or _print.is_equivalent("print(f'Neighbor: {neighbor}')")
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
--fcc-editable-region--
            print(neighbor, is_connected)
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
