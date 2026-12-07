---
id: 6b009970bbf38fae6ceac3cc
title: Paso 4
challengeType: 20
dashedName: step-4
---

# --description--

Para acceder a un valor en un diccionario, escribe el nombre del diccionario seguido de la clave dentro de corchetes:

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

Imprime el valor de la clave `email` de `contact`.

# --hints--

Debes imprimir `contact['email']`.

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
