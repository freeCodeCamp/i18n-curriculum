---
id: 6ae36d9cf4a2e6de82f4ebc1
title: Passo 9
challengeType: 20
dashedName: step-9
---

# --description--

O console mostra todos os nós do grafo, mas apenas aqueles com valor `1` são vizinhos de `current`.

Substitua a chamada `print` dentro do seu `for` loop por uma declaração `if` que verifica se `is_connected` é truthy. Dentro dela, imprima a string `Neighbor:` seguida de um espaço e do valor de `neighbor`.

# --hints--

Você não deve ter `print(neighbor, is_connected)` no seu código.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

Você deve ter uma declaração `if` dentro do seu `for` loop que verifica se `is_connected` é truthy.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

Dentro da sua declaração `if`, você deve imprimir a string `Neighbor:` seguida de um espaço e do valor de `neighbor`.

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
