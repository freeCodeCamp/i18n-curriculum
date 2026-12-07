---
id: 6ae9b866c1acd862ae9fbdbf
title: Hatua 1
challengeType: 20
dashedName: step-1
---

# --description--

Katika warsha hii, utaunda kielekezi cha njia za gridi.

Anza kwa kuunda kigezo kinachoitwa `warehouse` na kuweka thamani ya orodha tupu.

Orodha hii inawakilisha sakafu ya ghala kama gridi. Kila kipengee ndani yake kitakuwa orodha inayowakilisha safu.

Kila safu itakuwa na nambari, ambapo `0` inamaanisha mraba wazi na `1` inamaanisha mraba uliozuiwa na sanduku ambao hakuna njia inayoweza kupita.

# --hints--

Unapaswa kuwa na kigezo kinachoitwa `warehouse`.

```js
({
  test: () =>
    runPython(`
    assert _Node(_code).has_variable("warehouse")
  `)
})
```

Kigezo chako cha `warehouse` kinapaswa kuwa orodha tupu.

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
