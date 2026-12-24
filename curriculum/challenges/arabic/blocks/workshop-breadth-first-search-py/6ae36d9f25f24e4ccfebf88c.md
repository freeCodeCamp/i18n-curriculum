---
id: 6ae36d9f25f24e4ccfebf88c
title: الخطوة 12
challengeType: 20
dashedName: step-12
---

# --description--

الآن يجب زيارة جيران `current` أيضًا. داخل جملة `if` الخاصة بك، بعد تعيين المسافة لـ `neighbor`، أضف `neighbor` إلى نهاية `queue`.

تُظهر وحدة التحكم البحث الكامل: تُزار العقد مستوى بمستوى، وتُصل العقدة `3` من العقدة `1`، لذا تُتخطى عند زيارة العقدة `2`. العقدة `5` لا تُزار أبدًا، لذلك تبقى مسافتها `inf`.

# --hints--

داخل جملة `if` الخاصة بك، يجب إلحاق `neighbor` بـ `queue`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_bodies()[0][2].is_equivalent("queue.append(neighbor)")
  `)
})
```

`bfs(graph, 0)` يجب أن تُرجع `{0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: float('inf')}`.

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
