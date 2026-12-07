---
id: 6b009970bbf38fae6ceac3cc
title: 4단계
challengeType: 20
dashedName: step-4
---

# --description--

사전에서 값을 접근하려면, 사전 이름 다음에 대괄호 안에 키를 작성하세요:

```py
my_dict = {'name': 'Ada', 'age': 36}
print(my_dict['name'])  # Ada
```

`contact`의 `email` 키 값을 출력하세요.

# --hints--

`contact['email']`을 출력하세요.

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
