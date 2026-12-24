---
id: 6ae36d9d57ddbc0d31dafcc8
title: Крок 10
challengeType: 20
dashedName: step-10
---

# --description--

Кожен сусід `current` знаходиться на один ребро далі від `root`, ніж `current`.

Всередині вашої `if` інструкції, після виклику `print`, встановіть відстань `neighbor` як відстань `current` плюс `1`.

У консолі тепер показано, що вузли `1` і `2` знаходяться на відстані `1` від вузла `0`.

# --hints--

Всередині вашої `if` інструкції ви повинні встановити відстань `neighbor` як відстань `current` плюс `1`.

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
