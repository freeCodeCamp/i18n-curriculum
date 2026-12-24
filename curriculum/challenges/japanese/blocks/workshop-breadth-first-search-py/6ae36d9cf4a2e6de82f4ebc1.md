---
id: 6ae36d9cf4a2e6de82f4ebc1
title: ステップ 9
challengeType: 20
dashedName: step-9
---

# --description--

コンソールにはグラフのすべてのノードが表示されますが、値が`1`のものだけが`current`の隣接ノードです。

`for`ループ内の`print`呼び出しを、`is_connected`が真であるかをチェックする`if`文に置き換えてください。その中で、文字列`Neighbor:`と空白、続けて`neighbor`の値を出力してください。

# --hints--

コード内に`print(neighbor, is_connected)`があってはいけません。

```js
({
  test: () =>
    runPython(`
    assert not _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].has_call("print(neighbor, is_connected)")
  `)
})
```

`for`ループ内に`is_connected`が真であるかをチェックする`if`文が必要です。

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("bfs").find_whiles()[0].find_for_loops()[0].find_ifs()[0].find_conditions()[0].is_equivalent("is_connected")
  `)
})
```

`if`文の中で、文字列`Neighbor:`と空白、続けて`neighbor`の値を出力してください。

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
