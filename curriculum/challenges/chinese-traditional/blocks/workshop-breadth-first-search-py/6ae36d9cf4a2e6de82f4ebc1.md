---
id: 6ae36d9cf4a2e6de82f4ebc1
title: 第 9 步
challengeType: 20
dashedName: step-9
---

# --description--

主控台會顯示圖形的每個節點，但只有值為 `1` 的節點才是 `current` 的鄰居。

將你在 `for` 迴圈內的 `print` 呼叫取代成一個檢查 `is_connected` 是否為真值的 `if` 述語。在裡面，列印字串 `Neighbor:`，後面接一個空格和 `neighbor` 的值。

# --hints--

你的程式碼中不應該有 `print(neighbor, is_connected)`。

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

你應該在 `for` 迴圈內有一個檢查 `is_connected` 是否為真值的 `if` 述語。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

在你的 `if` 述語內，你應該列印字串 `Neighbor:`，後面接一個空格和 `neighbor` 的值。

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
