---
id: 6ae9beefa9c96f1b5d4d9de5
title: Paso 5
challengeType: 20
dashedName: step-5
---

# --description--

A continuación, crearás una función que cuente las rutas hacia cualquier casilla. Una ruta solo puede moverse hacia la derecha o hacia abajo, por lo que solo puede entrar a una casilla desde arriba o desde la izquierda. Eso significa que el número de rutas hacia una casilla es la suma de las rutas hacia la casilla de arriba y la casilla a la izquierda.

Para hacer esto, crea una función llamada `count_paths_top_down` con `grid`, `row` y `col` como parámetros. Por ahora, agrega `pass` en su cuerpo.

# --hints--

Debes definir una función llamada `count_paths_top_down`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

Tu función `count_paths_top_down` debe tener `grid`, `row` y `col` como parámetros.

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

Debes agregar `pass` en el cuerpo de tu función `count_paths_top_down`.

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
