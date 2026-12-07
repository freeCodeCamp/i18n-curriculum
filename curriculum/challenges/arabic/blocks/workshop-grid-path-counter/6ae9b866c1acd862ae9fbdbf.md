---
id: 6ae9b866c1acd862ae9fbdbf
title: الخطوة 1
challengeType: 20
dashedName: step-1
---

# --description--

في هذه الورشة، ستبني عداد مسارات شبكة.

ابدأ بإنشاء متغير باسم `warehouse` وتعيين قائمة فارغة له.

تمثل هذه القائمة أرضية المستودع على شكل شبكة. كل عنصر فيها سيكون قائمة تمثل صفًا.

يحتوي كل صف على أرقام، حيث يعني `0` مربعًا مفتوحًا و`1` مربعًا محجوزًا بصندوق لا يمكن لأي مسار المرور من خلاله.

# --hints--

يجب أن يكون لديك متغير باسم `warehouse`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("warehouse")
  `)
})
```

يجب أن يكون متغير `warehouse` لديك قائمة فارغة.

```js
({
  test: () =>
    runPython(`
    assert warehouse == []
  `)
})
```

# --seed--

## --seed-contents--

```py
--fcc-editable-region--

--fcc-editable-region--
```
