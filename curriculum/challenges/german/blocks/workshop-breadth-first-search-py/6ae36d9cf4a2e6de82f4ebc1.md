---
id: 6ae36d9cf4a2e6de82f4ebc1
title: Schritt 9
challengeType: 20
dashedName: step-9
---

# --description--

Die Konsole zeigt jeden Knoten des Graphen an, aber nur diejenigen mit dem Wert `1` sind Nachbarn von `current`.

Ersetzen Sie den `print`-Aufruf innerhalb Ihrer `for`-Schleife durch eine `if`-Anweisung, die überprüft, ob `is_connected` wahr ist. Geben Sie darin den String `Neighbor:` gefolgt von einem Leerzeichen und dem Wert von `neighbor` aus.

# --hints--

Sie sollten `print(neighbor, is_connected)` nicht in Ihrem Code haben.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

Sie sollten eine `if`-Anweisung innerhalb Ihrer `for`-Schleife haben, die überprüft, ob `is_connected` wahr ist.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

Innerhalb Ihrer `if`-Anweisung sollten Sie den String `Neighbor:` gefolgt von einem Leerzeichen und dem Wert von `neighbor` ausgeben.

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
