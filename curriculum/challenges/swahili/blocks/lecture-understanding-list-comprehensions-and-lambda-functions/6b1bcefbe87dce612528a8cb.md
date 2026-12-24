---
id: 6b1bcefbe87dce612528a8cb
title: "Je, Maelezo ya Orodha ni Nini na Ni Kitendakazi Gani Kinachosaidia Kufanya Kazi na Orodha?"
challengeType: 19
dashedName: what-are-list-comprehensions-and-what-are-some-useful-functions-to-work-with-lists
---

# --description--

Kwa funzo zilizopita, umezoea kufanya kazi na mizunguko kama hii:

```py
even_numbers = []

for num in range(21):
    if num % 2 == 0:
        even_numbers.append(num)

print(even_numbers)
```

Mfano huu unaunda orodha mpya tupu iitwayo `even_numbers` na kurudia kupitia mfululizo wa nambari kati ya `0` na `20`. Ndani ya mzunguko, kuna sharti linalokagua kama nambari ya sasa ina mabaki ya `0` wakati inagawanywa na `2`. Hii hutumika kubaini kama nambari ni nambari chanya. Ikiwa sharti ni `True`, basi `num` ya sasa inaongezwa mwishoni mwa orodha ya `even_numbers`. Mwishowe, tunachapisha orodha ya `even_numbers` kwenye konsoli.

## List comprehension ni nini?

Ingawa msimbo huu unafanya kazi, kuna njia fupi zaidi ya kuandika hii kwa kutumia list comprehension badala yake. List comprehension inakuwezesha kuunda orodha mpya kwa mstari mmoja kwa kuandika mzunguko moja kwa moja ndani ya mabano ya mraba. Hii hufanya msimbo kuwa mfupi na mara nyingi rahisi kusoma.

Sintaksia ya msingi ya list comprehension inaonekana hivi:

```py
[expression for item in iterable]
```

Kwa kila kipengee katika iterable, usemi wa kihesabu kabla ya `for` unahesabiwa, na matokeo huongezwa kwenye orodha mpya. Hapa kuna mfano unaounda orodha yenye kila nambari kutoka `0` hadi `4` ikizidishwa na `2`:

```py
doubled = [num * 2 for num in range(5)]
print(doubled) # [0, 2, 4, 6, 8]
```

## Kuchuja kwa kutumia `if` mwishoni

Hiari, unaweza kuongeza sharti la `if` mwishoni mwa list comprehension. Ni vitu tu ambavyo sharti linathibitishwa ndio huongezwa kwenye orodha mpya, wakati vitu vingine hupitishwa.

Hapa ni mfano wa nambari za hata kutoka awali ulioandaliwa upya kwa kutumia list comprehension:

```py
even_numbers = [num for num in range(21) if num % 2 == 0]
print(even_numbers)
```

Katika mfano huu uliobadilishwa, orodha ya `even_numbers` imetengenezwa kwa mstari mmoja wa msimbo. List comprehension inarudia kupitia nambari kutoka `0` hadi `20`, na kujumuisha tu zile zinazogawika kwa `2`. Njia hii ni fupi zaidi na inaondoa haja ya mzunguko tofauti na sehemu ya masharti.

## Kuunda orodha za ndani tofauti

Awali, ulijifunza kwamba `[[]] * 3` hurudia rejea za orodha moja ya ndani. List comprehension inaweza kuunda orodha tofauti ya ndani kila mara mzunguko unapojirudia:

```py
rows = [[] for _ in range(3)]
print(rows[0] is rows[1]) # False

rows[0].append('hello')
print(rows) # [['hello'], [], []]
```

Usemi wa `[]` unahesabiwa kila mara mzunguko unapojirudia, hivyo kila nafasi inahusiana na orodha tofauti. Kigezo cha mzunguko hakitumiki katika usemi wa kihesabu; anuwai hutawala ni orodha ngapi zinazoundwa.

Wakati kigezo cha mzunguko hakihitajiki, wasanidi programu wa Python kwa kawaida huipa jina `_` kuashiria kuwa thamani yake imesahaulika kwa makusudi. `_` bado ni jina la kawaida la kigezo.

## Kutumia usemi wa masharti katika list comprehension

Hadi sasa, umekuwa ukitumia `if` na `else` kuandika taarifa za masharti. Python pia ina usemi wa masharti, unaoandikwa kwa mstari mmoja na kutoa thamani. Hii ni sintaksia yake:

```py
value_if_true if condition else value_if_false
```

Kama sharti ni kweli, usemi mzima unahesabiwa kuwa thamani kabla ya `if`. Vinginevyo, unahesabiwa kuwa thamani baada ya `else`. Hapa kuna mfano:

```py
num = 7
label = 'Even' if num % 2 == 0 else 'Odd'
print(label) # Odd
```

Kwa kuwa `7` haigawanyiki sawasawa kwa `2`, sharti ni `False`, na `'Odd'` imepewa thamani kwa `label`.

Unaweza kutumia usemi wa masharti kama usemi wa kihesabu kabla ya `for` katika list comprehension. Katika hali hiyo, huchagua thamani kwa kila kipengee katika iterable, hivyo orodha mpya ina idadi sawa ya vitu na ile ya awali. Hii ni tofauti na `if` mwishoni, ambayo inaweza kuondoa vitu kutoka kwenye orodha mpya.

Tuchunguze mfano:

```py
numbers = [1, 2, 3, 4, 5]
result = [(num, 'Even') if num % 2 == 0 else (num, 'Odd') for num in numbers]
print(result)
```

Katika mfano huu, tuna orodha ya nambari na tunataka kuunda orodha mpya ya tuple zinazoonyesha ni nambari gani ni za hata au za kuto. Sehemu ya kwanza ya maelezo ya orodha, tunatumia usemi wa kihesabu wa `if`/`else` kuangalia kama nambari inagawika sawasawa na `2`. Ikiwa ndiyo, basi matokeo ni tuple ya nambari hiyo ikifuatiwa na neno `Even`. Vinginevyo, matokeo ni tuple yenye nambari ikifuatiwa na neno `Odd`.

Hivi ndivyo matokeo yanavyoonekana yakiwa yamechapishwa kwenye konsoli:

```py
[(1, 'Odd'), (2, 'Even'), (3, 'Odd'), (4, 'Even'), (5, 'Odd')]
```

## Kuchuja orodha kwa kutumia `filter()`

Njia nyingine ya kuunda orodha kuanzia kwenye iterable iliyopo ni kitendakazi cha `filter()`. Hapa kuna mfano wa kuunda orodha mpya ya maneno marefu zaidi ya herufi nne:

```py
words = ['tree', 'sky', 'mountain', 'river', 'cloud', 'sun']

def is_long_word(word):
    return len(word) > 4

long_words = list(filter(is_long_word, words))
print(long_words) # ['mountain', 'river', 'cloud']
```

Kitendakazi cha `filter()` hutumiwa kuchagua vipengee kutoka iterable vinavyokidhi sharti fulani. Kitendakazi cha `filter()` kinapokea kitendakazi na iterable kama hoja zake. Katika mfano huu, tunapita kitendakazi cha `is_long_word` ndani ya `filter()` ili kuangalia kama idadi ya herufi katika neno la sasa ni kubwa kuliko `4`. `is_long_word` imeandikwa bila mabano ya kawaida kwa sababu unapitisha kitendakazi hicho, si kuitisha. `filter()` huita `is_long_word` kwa kila neno kwa niaba yako. Kama `zip()`, `filter()` hurudisha iterator, ambayo hutoa maneno tu yanayokidhi sharti. Kitendakazi cha `list()` hukusanya maneno hayo kuwa orodha mpya, ambayo imepewa jina `long_words`.

## Kubadilisha orodha kwa kutumia `map()`

Mbali na kitendakazi cha `filter()`, kuna vitendakazi vingine vinavyosaidia wakati wa kufanya kazi na orodha. Kitendakazi kingine cha kuzingatia ni kitendakazi cha `map()` ambacho huchukua iterable na kutekeleza kitendakazi kwa kila kipengele chake. Hapa kuna mfano wa kutumia kitendakazi cha `map()` kubadilisha orodha ya joto kutoka Celsius hadi Fahrenheit:

```py
celsius = [0, 10, 20, 30, 40]

def to_fahrenheit(temp):
    return (temp * 9/5) + 32

fahrenheit = list(map(to_fahrenheit, celsius))
print(fahrenheit) # [32.0, 50.0, 68.0, 86.0, 104.0]
```

Kama vile kitendakazi cha `filter()`, `map()` hupokea kitendakazi na iterable kama hoja zake. Kitendakazi cha `to_fahrenheit` kinachukua joto na kukibadilisha kutoka Celsius hadi Fahrenheit. Tena, `to_fahrenheit` hupitishwa bila mabano ya kawaida, na `map()` huita kwa kila joto katika orodha ya `celsius`. Kitendakazi cha `map()` pia hurudisha iterator, mara hii ya thamani zilizobadilishwa, hivyo `list()` hutumika tena kukusanya thamani hizo kuwa orodha.

## Kuongeza thamani kwa kutumia `sum()`

Kitendakazi cha mwisho tutakachokagua ni kitendakazi cha `sum()`. Kitendakazi hiki hutumika kupata jumla kutoka iterable kama orodha au tuple. Hapa kuna mfano wa kutumia kitendakazi cha `sum()`:

```py
numbers = [5, 10, 15, 20]
total = sum(numbers)
print(total) # Result: 50
```

Unaweza pia kupitisha hoja ya hiari ya `start` ambayo huweka thamani ya mwanzo kwa jumla. Hapa kuna mfano uliosasishwa ukitumia hoja ya `start` kama hoja ya nafasi:

```py
numbers = [5, 10, 15, 20]
total = sum(numbers, 10) # positional argument
print(total) # 60
```

Unaweza pia kuchagua kutumia hoja ya `start` kama hoja ya neno kama hii badala yake:

```py
numbers = [5, 10, 15, 20]
total = sum(numbers, start=10) # keyword argument
print(total) # 60
```

Toleo zote mbili zitatoa matokeo sawa, lakini hoja ya neno ni kidogo wazi zaidi.

List comprehension pamoja na vitendakazi vingine kama `map()`, `filter()`, na `sum()` vinaweza kuonekana kuchanganya mwanzoni. Lakini kwa mazoezi ya kutosha na muda, utaanza kujisikia vizuri zaidi kutumia hizi katika programu zako za Python.

# --questions--

## --text--

Ni ipi kati ya zifuatazo ndiyo njia sahihi ya kutumia list comprehension?

## --answers--

```py
[while for loop num in range(21)]
```

### --feedback--

Kagua mwanzo wa funzo kupata jibu.

---

```py
[num for num in range(21) if num % 2 == 0]
```

---

```py
[num for num]
```

### --feedback--

Kagua mwanzo wa funzo kupata jibu.

---

```py
[for num in range(21) if num % 2 == 0]
```

### --feedback--

Kagua mwanzo wa funzo kupata jibu.

## --video-solution--

2

## --text--

Ni kitendakazi gani kati ya zifuatazo kinachochukua iterable na kutekeleza kitendakazi kwa kila kipengele chake?

## --answers--

`memoryview`

### --feedback--

Fikiria kitendakazi kinachofanya "ramani" ya mabadiliko kwa kila kipengele katika orodha, kipengele kwa kipengele.

---

`map`

---

`max`

### --feedback--

Fikiria kitendakazi kinachofanya "ramani" ya mabadiliko kwa kila kipengele katika orodha, kipengele kwa kipengele.

---

`min`

### --feedback--

Fikiria kitendakazi kinachofanya "ramani" ya mabadiliko kwa kila kipengele katika orodha, kipengele kwa kipengele.

## --video-solution--

2

## --text--

Nini kitatolewa kwenye konsoli?

```py
numbers = [5, 10, 15, 20]
total = sum(numbers, start=10)
print(total) # ?
```

## --answers--

`60`

---

`50`

### --feedback--

Kagua mwisho wa funzo kwa jibu.

---

`40`

### --feedback--

Kagua mwisho wa funzo kwa jibu.

---

`70`

### --feedback--

Kagua mwisho wa funzo kwa jibu.

## --video-solution--

1
