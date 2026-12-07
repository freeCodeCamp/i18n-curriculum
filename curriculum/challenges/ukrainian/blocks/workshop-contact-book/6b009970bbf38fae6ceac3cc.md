---
id: 6b009970bbf38fae6ceac3cc
title: Крок 4
challengeType: 20
dashedName: step-4
---

# --description--

Щоб отримати доступ до значення в словнику, напишіть ім'я словника, а потім ключ у квадратних дужках:

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

Виведіть значення ключа `email` зі словника `contact`.

# --hints--

Ви повинні вивести `contact['email']`.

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
