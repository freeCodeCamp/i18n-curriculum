---
id: 6b1bcb91d6bca34cdf6bc7ba
title: Jaribio fupi la muundo wa data wa mstari
challengeType: 8
dashedName: quiz-linear-data-structures
---

# --description--

Ili kupita jaribio fupi, lazima ujibu kwa usahihi angalau maswali 18 kati ya 20 yaliyo hapa chini.

# --quizzes--

## --quiz--

### --question--

#### --text--

Tofauti kuu kati ya safu za data zinazobadilika (dynamic arrays) na safu za data zisizobadilika (static arrays) ni ipi?

#### --distractors--

Safu za data zinazobadilika huhifadhi thamani za aina tofauti; safu zisizobadilika haziwezi.

---

Safu za data za static zinaruhusu upatikanaji kwa kielezo; safu za data za dynamic lazima zipitiwe kuanzia kipengele cha kwanza.

---

Safu zinazobadilika ni haraka zaidi kuliko safu zisizobadilika kwa kila operesheni.

#### --answer--

Safu zinazobadilika zinaweza kukua au kupungua kwa kubadilisha ukubwa; safu zisizobadilika zina ukubwa thabiti.

### --question--

#### --text--

Kwa nini upatikanaji wa kipengele katika safu ya data ya static kwa kielezo huchukua muda wa `O(1)`?

#### --distractors--

Safu ya data imepangwa kwa mpangilio, hivyo kipengele kinaweza kupatikana kwa kutumia utafutaji wa binary.

---

Kipengele kila kimoja huhifadhi rejea kwa kipengele kilicho kwenye kielezo kinachofuata.

---

Safu ya data hupitiwa kuanzia kipengele cha kwanza hadi kielezo kifikie.

#### --answer--

Vipengele huhifadhiwa katika maeneo ya kumbukumbu yanayopakana, hivyo eneo la kipengele chochote linaweza kuhesabiwa kutoka kwa kipengele cha kwanza na kielezo.

### --question--

#### --text--

Lini safu ya data ya static ni chaguo bora kuliko safu ya data ya dynamic?

#### --distractors--

Wakati vipengele vitakuwa vikiingizwa na kufutwa mara kwa mara.

---

Wakati idadi ya vipengele haijulikani na hubadilika kwa muda.

---

Wakati vipengele vinahitaji kuingizwa katikati ya safu ya data.

#### --answer--

Wakati idadi ya vipengele inajulikana mapema na itabaki thabiti, hivyo hakuna haja ya kubadilisha ukubwa.

### --question--

#### --text--

Kwa kawaida hutokea nini unapoongeza kipengele kwenye safu ya data inayobadilika ambayo tayari imejaa?

#### --distractors--

Hitilafu hutokea kwa sababu safu ya data imefikia ukubwa wake wa juu kabisa.

---

Kipande kipya kinaongezwa kwa ajili ya kipengele kipya tu, bila kunakili vipengele vilivyopo, hivyo kuongeza kipengele huchukua muda wa kawaida.

---

Safu ya data hubadilishwa ukubwa kuwa kipande kikubwa zaidi, ambacho huchukua muda wa kawaida kwa kuongeza kipengele hicho.

#### --answer--

Safu ya data hubadilishwa ukubwa kuwa sehemu kubwa zaidi, ambayo huchukua muda wa mstari kwa kuongeza hiyo.

### --question--

#### --text--

Katika safu ya data ya dynamic, ni muda gani mbaya zaidi wa kuingiza kipengele katika kielezo `i` (si mwisho)?

#### --distractors--

`O(1)`

---

`O(log n)`

---

`O(n²)`

#### --answer--

`O(n)`

### --question--

#### --text--

Nini kitatolewa baada ya kuendesha msimbo ufuatao?

```py
numbers = [3, 4, 5, 6]
numbers.insert(1, 10)
numbers.pop()
print(numbers)
```

#### --distractors--

`[3, 4, 5, 6]`

---

`[10, 4, 5, 6]`

---

`[3, 10, 5, 6]`

#### --answer--

`[3, 10, 4, 5]`

### --question--

#### --text--

Ni ipi kati ya hizi inayoelezea vizuri zaidi stack?

#### --distractors--

Muundo wa Kwanza Kuingia, Kwanza Kutoka (FIFO) unaofuta vipengele upande wa mbele.

---

Muundo ambapo kipengele chochote kinaweza kufutwa kwa kutumia kielezo chake.

---

Muundo ambapo vipengele huongezwa juu na kufutwa chini.

#### --answer--

Muundo wa Mwisho Kuingia, Kwanza Kutoka (LIFO) unaofanya push na pop juu.

### --question--

#### --text--

Ni operesheni gani hutumika kuondoa kipengele kutoka stack?

#### --distractors--

Push

---

Dequeue

---

Peek

#### --answer--

Pop

### --question--

#### --text--

Kutumia orodha ya Python kama stack ambapo mwisho wa orodha ni juu, nini kitatolewa baada ya kuendesha msimbo ufuatao?

```py
stack = []
stack.append(1)
stack.append(2)
stack.pop()
stack.append(3)
print(stack)
```

#### --distractors--

`[1, 2, 3]`

---

`[2, 3]`

---

`[3, 1]`

#### --answer--

`[1, 3]`

### --question--

#### --text--

Ni ipi kati ya hizi inayoelezea vizuri zaidi queue?

#### --distractors--

Muundo wa Mwisho Kuingia, Kwanza Kutoka (LIFO) unaofuta vipengele juu.

---

Muundo wa Kwanza Kuingia, Kwanza Kutoka (FIFO) unaoongeza na kufuta vipengele upande wa nyuma.

---

Muundo wa Mwisho Kuingia, Kwanza Kutoka (LIFO) unaoongeza kwenye nyuma na kufuta upande wa mbele.

#### --answer--

Muundo wa Kwanza Kuingia, Kwanza Kutoka (FIFO) unaoongeza kwenye nyuma na kufuta upande wa mbele.

### --question--

#### --text--

Ni operesheni gani huondoa kipengele kilicho mbele ya queue?

#### --distractors--

Push

---

Enqueue

---

Peek

#### --answer--

Dequeue

### --question--

#### --text--

Kutumia orodha ya Python kama queue ambapo mwanzo wa orodha ni mbele, nini kitatolewa baada ya kuendesha msimbo ufuatao?

```py
queue = []
queue.append('a')
queue.append('b')
queue.append('c')
queue.pop(0)
print(queue[0])
```

#### --distractors--

`a`

---

`c`

---

`['b', 'c']`

#### --answer--

`b`

### --question--

#### --text--

Kwa nini kufuta kwa `.pop(0)` huchukua muda wa `O(n)` wakati orodha ya Python inatumika kama queue?

#### --distractors--

Orodha nzima lazima itafutwe ili kupata kipengele cha zamani zaidi.

---

Orodha hubadilishwa ukubwa kuwa kipande kidogo kila wakati kipengele kinaondolewa.

---

Orodha hupitiwa kutoka mwisho kufikia kipengele cha kwanza.

#### --answer--

Vipengele vyote vilivyobaki lazima viwekwe upya ili kujaza pengo mwanzoni mwa orodha.

### --question--

#### --text--

Kwa nini upatikanaji wa kipengele kwa nafasi yake katika orodha iliyounganishwa ya nodi `n` huchukua muda wa `O(n)` katika hali mbaya zaidi?

#### --distractors--

Kila nodi katika orodha lazima itembelewe, hata kama nodi ya k-th imepatikana mapema.

---

Nodi zilizotangulia nodi ya k-th lazima zichukuliwe nafasi moja ili kufikia hiyo.

---

Orodha hupitiwa kutoka nodi ya mkia kurudi nodi ya k-th.

#### --answer--

Lazima upitie kutoka nodi ya kichwa hadi nodi ya k-th mmoja mmoja.

### --question--

#### --text--

Ni ugumu gani wa muda wa kuingiza nodi mpya kichwani mwa orodha iliyounganishwa mara moja?

#### --distractors--

`O(n)`

---

`O(log n)`

---

`O(n log n)`

#### --answer--

`O(1)`

### --question--

#### --text--

Nodi ya mkia katika orodha iliyounganishwa ya nodi moja inatambuliwa vipi?

#### --distractors--

Daima ni nodi iliyoongezwa hivi karibuni kwenye orodha.

---

Rejea yake kwa nodi inayofuata inarejea nodi ya kichwa.

---

Ni nodi pekee inayopatikana moja kwa moja kutoka orodha iliyounganishwa.

#### --answer--

Rejea yake kwa nodi inayofuata ni `None`.

### --question--

#### --text--

Nodi huondolewa vipi katikati ya orodha iliyounganishwa ya nodi moja?

#### --distractors--

Nodi zote zilizo nyuma yake huhamishwa nafasi moja kushoto.

---

Data yake huwekwa kuwa `None`, wakati nodi bado inabaki kuunganishwa katika orodha.

---

Nodi ya kichwa husahihishwa kuonyesha nodi inayofuata ile iliyofutwa.

#### --answer--

Rejea ya nodi iliyotangulia husasishwa kuonyesha nodi inayofuata ile iliyofutwa.

### --question--

#### --text--

Nini kitatolewa baada ya kuendesha msimbo ufuatao?

```py
class LinkedList:
    class Node:
        def __init__(self, element):
            self.element = element
            self.next = None

    def __init__(self):
        self.length = 0
        self.head = None

    def add_to_start(self, element):
        node = self.Node(element)
        node.next = self.head
        self.head = node
        self.length += 1

my_list = LinkedList()
my_list.add_to_start('A')
my_list.add_to_start('B')
my_list.add_to_start('C')
print(my_list.head.next.element)
```

#### --distractors--

`A`

---

`C`

---

`None`

#### --answer--

`B`

### --question--

#### --text--

Ni kipengele gani orodha iliyounganishwa mara mbili ina ambacho orodha iliyounganishwa mara moja haina?

#### --distractors--

Upatikanaji wa kielezo chochote kwa muda wa `O(1)`.

---

Kuingiza nodi mwanzoni kwa muda wa `O(1)`.

---

Kuondoa nodi bila kusasisha rejea yoyote.

#### --answer--

Rejea kwa nodi inayofuata na ile iliyotangulia, kuruhusu kupitiwa nyuma.

### --question--

#### --text--

Je, hasara kuu ya kutumia orodha iliyounganishwa mara mbili badala ya orodha iliyounganishwa moja ni ipi?

#### --distractors--

Orodha zilizounganishwa mara mbili lazima zipitiwe hadi mwisho kuongeza nodi hapo, tofauti na orodha zilizounganishwa moja.

---

Kuingiza nodi mwanzoni mwa orodha iliyounganishwa mara mbili huchukua muda wa `O(n)`.

---

Upatikanaji wa nodi kwa kielezo huchukua muda wa `O(n)` katika orodha iliyounganishwa mara mbili, lakini `O(1)` katika orodha iliyounganishwa moja.

#### --answer--

Orodha zilizounganishwa mara mbili zinahitaji kumbukumbu zaidi kwa sababu kila nodi huhifadhi rejea mbili badala ya moja.
