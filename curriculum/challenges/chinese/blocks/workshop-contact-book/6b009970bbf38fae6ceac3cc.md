---
id: 6b009970bbf38fae6ceac3cc
title: 第 4 步
challengeType: 20
dashedName: step-4
---

# --description--

要访问字典中的值，写出字典的名称，后面跟上方括弧内的密钥：

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

打印 `contact` 的 `email` 密钥对应的值。

# --hints--

你应该打印 `contact['email']`。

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
