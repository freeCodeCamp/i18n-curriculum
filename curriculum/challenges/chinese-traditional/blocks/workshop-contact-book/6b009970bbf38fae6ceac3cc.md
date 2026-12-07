---
id: 6b009970bbf38fae6ceac3cc
title: 第 4 步
challengeType: 20
dashedName: step-4
---

# --description--

要存取字典中的值，請寫出字典名稱，後面接著用中括號括起的鍵：

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

列印 `contact` 中 `email` 鍵的值。

# --hints--

你應該列印 `contact['email']`。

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
