---
id: 6b009970bbf38fae6ceac3cc
title: Schritt 4
challengeType: 20
dashedName: step-4
---

# --description--

Um auf einen Wert in einem Dictionary zuzugreifen, schreiben Sie den Namen des Dictionary gefolgt vom Schlüssel in eckigen Klammern:

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

Geben Sie den Wert des Schlüssels `email` von `contact` aus.

# --hints--

Sie sollten `contact['email']` ausgeben.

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
