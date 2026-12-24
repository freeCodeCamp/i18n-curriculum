---
id: 6ae36d9cf4a2e6de82f4ebc1
title: Passaggio 9
challengeType: 20
dashedName: step-9
---

# --description--

La console mostra ogni nodo del grafo, ma solo quelli con un valore di `1` sono vicini di `current`.

Sostituisci la chiamata a `print` all'interno del tuo `for` loop con un'istruzione `if` che verifica se `is_connected` è truthy. Al suo interno, stampa la stringa `Neighbor:` seguita da uno spazio e dal valore di `neighbor`.

# --hints--

Non dovresti avere `print(neighbor, is_connected)` nel tuo codice.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

Dovresti avere un'istruzione `if` all'interno del tuo `for` loop che verifica se `is_connected` è truthy.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

All'interno della tua istruzione `if`, dovresti stampare la stringa `Neighbor:` seguita da uno spazio e dal valore di `neighbor`.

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
