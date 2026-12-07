---
id: 6b009970bbf38fae6ceac3cc
title: Passo 4
challengeType: 20
dashedName: step-4
---

# --description--

Para acessar um valor em um dicionário, escreva o nome do dicionário seguido da chave dentro de colchetes:

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

Imprima o valor da chave `email` de `contact`.

# --hints--

Você deve imprimir `contact['email']`.

```js
({ test: () => runPython(`
assert _Node(_code).has_call("print(contact['email'])")
`) });
```

# --seed--

## --seed-contents--

```py
contact = {
    'phone': '555-0101',
    'email': 'maria@example.com',
    'group': 'work'
}
--fcc-editable-region--

--fcc-editable-region--
```
