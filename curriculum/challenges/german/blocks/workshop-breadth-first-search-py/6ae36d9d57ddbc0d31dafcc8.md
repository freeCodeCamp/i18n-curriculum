---
id: 6ae36d9d57ddbc0d31dafcc8
title: Schritt 10
challengeType: 20
dashedName: step-10
---

# --description--

Jeder Nachbar von `current` ist eine Kante weiter von `root` entfernt als `current`.

Innerhalb Ihrer `if`-Anweisung setzen Sie nach dem `print`-Aufruf die Distanz von `neighbor` auf die Distanz von `current` plus `1`.

Die Konsole zeigt jetzt, dass die Knoten `1` und `2` in einer Distanz von `1` zum Knoten `0` sind.

# --hints--

Innerhalb Ihrer `if`-Anweisung sollten Sie die Distanz von `neighbor` auf die Distanz von `current` plus `1` setzen.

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
