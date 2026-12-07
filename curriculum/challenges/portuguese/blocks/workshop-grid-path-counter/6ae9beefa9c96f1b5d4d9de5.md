---
id: 6ae9beefa9c96f1b5d4d9de5
title: Passo 5
challengeType: 20
dashedName: step-5
---

# --description--

A seguir, você vai criar uma função que conta os caminhos para qualquer quadrado. Um caminho só pode se mover para a direita ou para baixo, então só pode entrar em um quadrado vindo de cima ou da esquerda. Isso significa que o número de caminhos para um quadrado é a soma dos caminhos para o quadrado acima dele e para o quadrado à sua esquerda.

Para isso, crie uma função chamada `count_paths_top_down` com `grid`, `row` e `col` como parâmetros. Por enquanto, adicione `pass` ao corpo dela.

# --hints--

Você deve definir uma função chamada `count_paths_top_down`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

Sua função `count_paths_top_down` deve ter `grid`, `row` e `col` como parâmetros.

```js
({
  test: () =>
    runPython(`
    from itertools import permutations
    func = _Node(_code).find_function("count_paths_top_down")
    assert any(func.has_args(", ".join(params)) for params in permutations(["grid", "row", "col"]))
  `)
})
```

Você deve adicionar `pass` ao corpo da sua função `count_paths_top_down`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).find_function("count_paths_top_down").has_pass()
  `)
})
```

# --seed--

## --seed-contents--

```py

warehouse = [
    [0, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 0, 1],
    [1, 0, 0, 0],
]

open_floor = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
]

--fcc-editable-region--

--fcc-editable-region--
```
