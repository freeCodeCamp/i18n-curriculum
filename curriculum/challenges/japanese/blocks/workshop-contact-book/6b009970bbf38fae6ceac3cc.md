---
id: 6b009970bbf38fae6ceac3cc
title: ステップ 4
challengeType: 20
dashedName: step-4
---

# --description--

辞書の値にアクセスするには、辞書の名前の後に大括弧の中にキーを書きます。

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

`contact` の `email` キーの値を出力してください。

# --hints--

`contact['email']` を出力してください。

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
