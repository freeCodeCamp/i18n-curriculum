---
id: 6ae9b866c1acd862ae9fbdbf
title: Passaggio 1
challengeType: 20
dashedName: step-1
---

# --description--

In questo workshop, costruirai un contatore di percorsi su una griglia.

Inizia creando una variabile chiamata `warehouse` e assegnandole una lista vuota.

Questa lista rappresenta il pavimento del magazzino come una griglia. Ogni elemento al suo interno sarà una lista che rappresenta una riga.

Ogni riga conterrà numeri, dove `0` indica una casella aperta e `1` una casella bloccata da un riquadro attraverso cui nessun percorso può passare.

# --hints--

Dovresti avere una variabile chiamata `warehouse`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("warehouse")
  `)
})
```

La tua variabile `warehouse` dovrebbe essere una lista vuota.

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
