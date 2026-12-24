---
id: 6b1bcb91d6bca34cdf6bc7ba
title: Quiz sulle strutture dati lineari
challengeType: 8
dashedName: quiz-linear-data-structures
---

# --description--

Per superare il quiz, devi rispondere correttamente ad almeno 18 delle 20 domande seguenti.

# --quizzes--

## --quiz--

### --question--

#### --text--

Qual è la differenza chiave tra array dinamici e array statici?

#### --distractors--

Gli array dinamici memorizzano valori di tipi diversi; gli array statici no.

---

Gli array statici permettono di consultare gli elementi tramite indice; gli array dinamici devono essere attraversati dall'elemento iniziale.

---

Gli array dinamici sono più veloci degli array statici in ogni operazione.

#### --answer--

Gli array dinamici possono crescere o ridursi ridimensionandosi; gli array statici hanno una dimensione fissa.

### --question--

#### --text--

Perché consultare un elemento di un array statico tramite indice richiede tempo `O(1)`?

#### --distractors--

L'array è ordinato, quindi l'elemento può essere trovato con una ricerca binaria.

---

Ogni elemento archivia un riferimento all'elemento all'indice successivo.

---

L'array viene attraversato dall'elemento iniziale fino a raggiungere l'indice.

#### --answer--

Gli elementi sono archiviati in posizioni di memoria adiacenti, quindi la posizione di un elemento può essere calcolata a partire dal primo elemento e dall'indice.

### --question--

#### --text--

Quando un array statico è una scelta migliore rispetto a un array dinamico?

#### --distractors--

Quando gli elementi verranno inseriti ed eliminati frequentemente.

---

Quando il numero di elementi è sconosciuto e cambia nel tempo.

---

Quando gli elementi devono essere inseriti nel mezzo dell'array.

#### --answer--

Quando il numero di elementi è noto in anticipo e rimarrà fisso, quindi non è necessario ridimensionare.

### --question--

#### --text--

Cosa succede tipicamente quando aggiungi un elemento a un array dinamico già pieno?

#### --distractors--

Viene generato un errore perché l'array ha raggiunto la dimensione massima.

---

Viene aggiunto un nuovo blocco solo per il nuovo elemento, senza copiare gli elementi esistenti, quindi l'aggiunta richiede tempo costante.

---

L'array viene ridimensionato a un blocco più grande, il che richiede tempo costante per quell'aggiunta.

#### --answer--

L'array viene ridimensionato a un blocco più grande, il che richiede tempo lineare per quell'aggiunta.

### --question--

#### --text--

In un array dinamico, qual è la complessità temporale nel caso peggiore per inserire un elemento all'indice `i` (non alla fine)?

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

Cosa verrà stampato dopo aver eseguito il seguente codice?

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

Quale delle seguenti descrive meglio uno stack?

#### --distractors--

Una struttura First In, First Out (FIFO) con rimozioni dalla parte anteriore.

---

Una struttura in cui qualsiasi elemento può essere rimosso usando il suo indice.

---

Una struttura in cui gli elementi vengono aggiunti in cima e rimossi dal fondo.

#### --answer--

Una struttura Last In, First Out (LIFO) con push e pop in cima.

### --question--

#### --text--

Quale operazione si usa per rimuovere un elemento da uno stack?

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

Usando una lista Python come stack dove la fine della lista è la cima, cosa verrà stampato dopo aver eseguito il seguente codice?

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

Quale delle seguenti descrive meglio una coda?

#### --distractors--

Una struttura Last In, First Out (LIFO) con rimozioni in cima.

---

Una struttura First In, First Out (FIFO) con elementi aggiunti e rimossi dalla parte posteriore.

---

Una struttura Last In, First Out (LIFO) con enqueue in coda e dequeue in testa.

#### --answer--

Una struttura First In, First Out (FIFO) con enqueue in coda e dequeue in testa.

### --question--

#### --text--

Quale operazione rimuove l’elemento dalla parte frontale di una coda?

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

Usando una lista Python come coda dove l'inizio della lista è la testa, cosa verrà stampato dopo aver eseguito il seguente codice?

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

Perché il dequeue con `.pop(0)` richiede tempo `O(n)` quando una lista Python è usata come coda?

#### --distractors--

L'intera lista deve essere cercata per trovare l'elemento più vecchio.

---

La lista viene ridimensionata a un blocco più piccolo ogni volta che un elemento viene rimosso.

---

La lista viene attraversata dalla fine per raggiungere il primo elemento.

#### --answer--

Tutti gli elementi rimanenti devono essere spostati per colmare lo spazio all'inizio della lista.

### --question--

#### --text--

Perché consultare un elemento dalla sua posizione in una lista concatenata singola di `n` nodi richiede tempo `O(n)` nel caso peggiore?

#### --distractors--

Ogni nodo nella lista deve essere visitato, anche se il k-esimo nodo viene trovato prima.

---

I nodi prima del k-esimo devono essere spostati di una posizione per raggiungerlo.

---

La lista viene attraversata dal nodo finale indietro fino al k-esimo nodo.

#### --answer--

Devi attraversare dal nodo testa fino al nodo k-esimo uno per uno.

### --question--

#### --text--

Qual è la complessità temporale per inserire un nuovo nodo all’inizio di una lista concatenata singola?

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

Come si identifica il nodo finale di una lista concatenata singola?

#### --distractors--

È sempre il nodo aggiunto più di recente alla lista.

---

Il suo riferimento al nodo successivo punta indietro al nodo iniziale.

---

È l'unico nodo direttamente accessibile dalla lista concatenata.

#### --answer--

Il suo riferimento al nodo successivo è `None`.

### --question--

#### --text--

Come si rimuove un nodo dal mezzo di una lista concatenata singola?

#### --distractors--

Tutti i nodi dopo di esso vengono spostati di una posizione a sinistra.

---

I suoi dati vengono impostati a `None`, mentre il nodo rimane connesso nella lista.

---

Il nodo iniziale viene aggiornato per puntare al nodo dopo quello rimosso.

#### --answer--

Il riferimento del nodo precedente viene aggiornato per puntare al nodo dopo quello rimosso.

### --question--

#### --text--

Cosa verrà stampato dopo aver eseguito il seguente codice?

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

Quale funzionalità ha una lista doppiamente concatenata che una lista singolarmente concatenata non ha?

#### --distractors--

Accesso a qualsiasi indice in tempo `O(1)`.

---

Inserimento di un nodo all'inizio in tempo `O(1)`.

---

Rimozione di un nodo senza aggiornare alcun riferimento.

#### --answer--

Riferimenti sia al nodo successivo che a quello precedente, permettendo la navigazione all'indietro.

### --question--

#### --text--

Qual è il principale compromesso nell'usare una lista concatenata doppia invece di una singola?

#### --distractors--

Le liste concatenate doppie devono essere attraversate fino alla fine per aggiungere un nodo, a differenza delle liste singole.

---

Inserire un nodo all'inizio di una lista concatenata doppia richiede tempo `O(n)`.

---

Consultare un nodo tramite indice richiede tempo `O(n)` in una lista doppia, ma `O(1)` in una singola.

#### --answer--

Le liste concatenate doppie richiedono più memoria perché ogni nodo archivia due riferimenti invece di uno.
