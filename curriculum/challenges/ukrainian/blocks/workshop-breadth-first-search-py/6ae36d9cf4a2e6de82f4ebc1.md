---
id: 6ae36d9cf4a2e6de82f4ebc1
title: Крок 9
challengeType: 20
dashedName: step-9
---

# --description--

Консоль показує кожен вузол графа, але сусідами `current` є лише ті, у яких значення `1`.

Замініть виклик `print` у вашому циклі `for` на інструкцію `if`, яка перевіряє, чи є `is_connected` істинним. Усередині неї виведіть рядок `Neighbor:`, за яким іде пробіл і значення `neighbor`.

# --hints--

У вашому коді не повинно бути `print(neighbor, is_connected)`.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

У вашому циклі `for` має бути інструкція `if`, яка перевіряє, чи є `is_connected` істинним.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

Усередині вашої інструкції `if` ви маєте вивести рядок `Neighbor:`, за яким іде пробіл і значення `neighbor`.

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
