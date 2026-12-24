---
id: 6ae36d9d57ddbc0d31dafcc8
title: الخطوة 10
challengeType: 20
dashedName: step-10
---

# --description--

كل جار من `current` يبعد بمقدار حافة واحدة أكثر من `root` مقارنة بـ `current`.

داخل جملة `if`، بعد استدعاء `print`، عرّف المسافة لـ `neighbor` لتساوي مسافة `current` زائد `1`.

تعرض وحدة التحكم الآن أن العقدتين `1` و `2` تبعدان مسافة `1` عن العقدة `0`.

# --hints--

داخل جملة `if`، يجب أن تعرّف المسافة لـ `neighbor` لتساوي مسافة `current` زائد `1`.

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
