---
id: 6ae36d9d57ddbc0d31dafcc8
title: Hatua 10
challengeType: 20
dashedName: step-10
---

# --description--

Kila jirani wa `current` iko umbali wa kivuko kimoja zaidi kutoka kwa `root` kuliko `current` alivyo.

Ndani ya tamko lako la `if`, baada ya wito wa `print`, weka umbali wa `neighbor` kuwa umbali wa `current` kuongeza `1`.

Konsoli sasa inaonyesha kuwa nodi `1` na `2` ziko umbali wa `1` kutoka nodi `0`.

# --hints--

Ndani ya tamko lako la `if`, unapaswa kuweka umbali wa `neighbor` kuwa umbali wa `current` kuongeza `1`.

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
