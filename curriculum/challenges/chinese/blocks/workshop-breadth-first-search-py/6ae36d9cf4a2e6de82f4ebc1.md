---
id: 6ae36d9cf4a2e6de82f4ebc1
title: 第 9 步
challengeType: 20
dashedName: step-9
---

# --description--

控制台显示图的每个节点，但只有值为 `1` 的节点是 `current` 的邻居。

将你 `for` 循环中的 `print` 调用替换为一个 `if` 语句，检查 `is_connected` 是否为真。在其中打印字串 `Neighbor:`，后跟一个空格和 `neighbor` 的值。

# --hints--

你的代码中不应该有 `print(neighbor, is_connected)`。

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

你的 `for` 循环中应该有一个 `if` 语句，检查 `is_connected` 是否为真。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

在你的 `if` 语句中，你应该打印字串 `Neighbor:`，后跟一个空格和 `neighbor` 的值。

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
