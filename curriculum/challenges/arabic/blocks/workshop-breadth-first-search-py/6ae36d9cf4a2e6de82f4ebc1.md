---
id: 6ae36d9cf4a2e6de82f4ebc1
title: الخطوة 9
challengeType: 20
dashedName: step-9
---

# --description--

تعرض وحدة التحكم كل عقدة من الرسم البياني، لكن فقط تلك التي قيمتها `1` هي جيران لـ `current`.

استبدل استدعاء `print` داخل حلقة `for` الخاصة بك بعبارة `if` تتحقق مما إذا كانت `is_connected` صحيحة. داخلها، اطبع السلسلة النصية `Neighbor:` متبوعة بمسافة وقيمة `neighbor`.

# --hints--

يجب ألا يحتوي كودك على `print(neighbor, is_connected)`.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

يجب أن تحتوي حلقة `for` الخاصة بك على عبارة `if` تتحقق مما إذا كانت `is_connected` صحيحة.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

داخل عبارة `if` الخاصة بك، يجب أن تطبع السلسلة النصية `Neighbor:` متبوعة بمسافة وقيمة `neighbor`.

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
