---
id: 6ae36d9f25f24e4ccfebf88c
title: Schritt 12
challengeType: 20
dashedName: step-12
---

# --description--

Jetzt müssen auch die Nachbarn von `current` besucht werden. Fügen Sie innerhalb Ihrer `if`-Anweisung, nachdem Sie die Distanz von `neighbor` gesetzt haben, `neighbor` ans Ende von `queue` hinzu.

Die Konsole zeigt die gesamte Suche: Die Knoten werden Ebene für Ebene besucht, und Knoten `3` wird von Knoten `1` erreicht, daher wird er übersprungen, wenn Knoten `2` besucht wird. Knoten `5` wird nie besucht, daher bleibt seine Distanz `inf`.

# --hints--

Innerhalb Ihrer `if`-Anweisung sollten Sie `neighbor` an `queue` anhängen.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0][2].is_equivalent("queue.append(neighbor)")
  `)
})
```

`bfs(graph, 0)` sollte `{0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: float('inf')}` zurückgeben.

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
