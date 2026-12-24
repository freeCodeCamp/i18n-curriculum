---
id: 6ae36d9cf4a2e6de82f4ebc1
title: Hatua 9
challengeType: 20
dashedName: step-9
---

# --description--

Konsoli inaonyesha kila nodi ya mchoro wa grafu, lakini ni zile tu zilizo na thamani ya `1` ndizo jirani wa `current`.

Badilisha wito wa `print` ndani ya mzunguko wako wa `for` kwa usemi wa `if` unaokagua kama `is_connected` ni kweli. Ndani yake, chapisha mfuatano wa herufi `Neighbor:` ukifuatiwa na nafasi na thamani ya `neighbor`.

# --hints--

Haupaswi kuwa na `print(neighbor, is_connected)` katika msimbo wako.

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

Unapaswa kuwa na usemi wa `if` ndani ya mzunguko wako wa `for` unaokagua kama `is_connected` ni kweli.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

Ndani ya usemi wako wa `if`, unapaswa kuchapisha mfuatano wa herufi `Neighbor:` ukifuatiwa na nafasi na thamani ya `neighbor`.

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
