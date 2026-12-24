---
id: 6ae36d9f25f24e4ccfebf88c
title: Крок 12
challengeType: 20
dashedName: step-12
---

# --description--

Тепер потрібно відвідати також сусідів `current`. Усередині вашої `if` інструкції, після встановлення відстані для `neighbor`, додайте `neighbor` у кінець `queue`.

Консоль показує весь пошук: вузли відвідуються рівень за рівнем, і вузол `3` досягається з вузла `1`, тому його пропускають, коли відвідують вузол `2`. Вузол `5` ніколи не відвідується, тому його відстань залишається `inf`.

# --hints--

Усередині вашої `if` інструкції слід додати `neighbor` до `queue`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0][2].is_equivalent("queue.append(neighbor)")
  `)
})
```

`bfs(graph, 0)` має повернути `{0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: float('inf')}`.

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
