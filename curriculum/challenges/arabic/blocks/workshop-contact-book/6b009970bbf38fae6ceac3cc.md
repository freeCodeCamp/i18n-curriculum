---
id: 6b009970bbf38fae6ceac3cc
title: الخطوة 4
challengeType: 20
dashedName: step-4
---

# --description--

للوصول إلى قيمة في القاموس، اكتب اسم القاموس متبوعًا بالمفتاح داخل أقواس مربعة:

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

اطبع قيمة المفتاح `email` في `contact`.

# --hints--

يجب أن تطبع `contact['email']`.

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
