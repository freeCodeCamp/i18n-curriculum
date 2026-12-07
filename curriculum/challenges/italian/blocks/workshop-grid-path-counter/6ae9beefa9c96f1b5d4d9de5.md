---
id: 6ae9beefa9c96f1b5d4d9de5
title: Passaggio 5
challengeType: 20
dashedName: step-5
---

# --description--

Successivamente, creerai una funzione che conta i percorsi verso qualsiasi quadrato. Un percorso può muoversi solo a destra o verso il basso, quindi può entrare in un quadrato solo dall'alto o da sinistra. Questo significa che il numero di percorsi verso un quadrato è la somma dei percorsi verso il quadrato sopra di esso e quello a sinistra.

Per farlo, crea una funzione chiamata `count_paths_top_down` con `grid`, `row` e `col` come parametri. Aggiungi `pass` al suo corpo per ora.

# --hints--

Dovresti definire una funzione chiamata `count_paths_top_down`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_function("count_paths_top_down")
  `)
})
```

La tua funzione `count_paths_top_down` dovrebbe avere `grid`, `row` e `col` come parametri.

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

Dovresti aggiungere `pass` al corpo della tua funzione `count_paths_top_down`.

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
