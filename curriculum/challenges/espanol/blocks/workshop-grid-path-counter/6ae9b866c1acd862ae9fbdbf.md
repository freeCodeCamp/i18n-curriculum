---
id: 6ae9b866c1acd862ae9fbdbf
title: Paso 1
challengeType: 20
dashedName: step-1
---

# --description--

En este taller, construirás un contador de rutas en una rejilla.

Comienza creando una variable llamada `warehouse` y asignándole una lista vacía.

Esta lista representa el piso del almacén como una rejilla. Cada elemento será una lista que representa una fila.

Cada fila contendrá números, donde `0` significa un cuadrado abierto y `1` significa un cuadrado bloqueado por una caja por el que no puede pasar ninguna ruta.

# --hints--

Debes tener una variable llamada `warehouse`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("warehouse")
  `)
})
```

Tu variable `warehouse` debe ser una lista vacía.

```js
({
  test: () =>
    runPython(`
    assert warehouse == []
  `)
})
```

# --seed--

## --seed-contents--

```py
--fcc-editable-region--

--fcc-editable-region--
```
