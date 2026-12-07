---
id: 6ae9b866c1acd862ae9fbdbf
title: Passo 1
challengeType: 20
dashedName: step-1
---

# --description--

Nesta oficina, você vai construir um contador de caminhos em uma grade.

Comece criando uma variável chamada `warehouse` e atribuindo a ela uma lista vazia.

Essa lista representa o chão do armazém como uma grade. Cada item nela será uma lista que representa uma linha.

Cada linha conterá números, onde `0` significa uma casa aberta e `1` significa uma casa bloqueada por uma caixa que nenhum caminho pode atravessar.

# --hints--

Você deve ter uma variável chamada `warehouse`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("warehouse")
  `)
})
```

Sua variável `warehouse` deve ser uma lista vazia.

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
