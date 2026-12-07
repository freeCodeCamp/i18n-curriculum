---
id: 6b009970bbf38fae6ceac3cc
title: Hatua 4
challengeType: 20
dashedName: step-4
---

# --description--

Ili kupata thamani katika kamusi, andika jina la kamusi ikifuatiwa na ufunguo ndani ya mabano ya mraba:

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

Chapisha thamani ya ufunguo wa `email` wa `contact`.

# --hints--

Unapaswa kuchapisha `contact['email']`.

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
