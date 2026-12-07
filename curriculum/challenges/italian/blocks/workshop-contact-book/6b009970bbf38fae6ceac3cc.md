---
id: 6b009970bbf38fae6ceac3cc
title: Passaggio 4
challengeType: 20
dashedName: step-4
---

# --description--

Per consultare un valore in un dizionario, scrivi il nome del dizionario seguito dalla chiave tra parentesi quadre:

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

Stampa il valore della chiave `email` di `contact`.

# --hints--

Dovresti stampare `contact['email']`.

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
