---
id: 6b1bcb91d6bca34cdf6bc7ba
title: Quiz zu linearen Datenstrukturen
challengeType: 8
dashedName: quiz-linear-data-structures
---

# --description--

Um das Quiz zu bestehen, müssen Sie mindestens 18 der 20 untenstehenden Fragen richtig beantworten.

# --quizzes--

## --quiz--

### --question--

#### --text--

Was ist der entscheidende Unterschied zwischen dynamischen und statischen Arrays?

#### --distractors--

Dynamische Arrays speichern Werte unterschiedlicher Typen; statische Arrays nicht.

---

Statische Arrays erlauben den Zugriff über den Index; dynamische Arrays müssen vom ersten Element an durchlaufen werden.

---

Dynamische Arrays sind bei jeder Operation schneller als statische Arrays.

#### --answer--

Dynamische Arrays können durch Größenänderung wachsen oder schrumpfen; statische Arrays haben eine feste Größe.

### --question--

#### --text--

Warum dauert der Zugriff auf ein Element eines statischen Arrays über den Index `O(1)` Zeit?

#### --distractors--

Das Array ist sortiert, sodass das Element mit einer binären Suche gefunden werden kann.

---

Jedes Element speichert eine Referenz auf das Element am nächsten Index.

---

Das Array wird vom ersten Element an durchlaufen, bis der Index erreicht ist.

#### --answer--

Elemente werden an benachbarten Speicherstellen gespeichert, sodass der Ort eines Elements aus dem ersten Element und dem Index berechnet werden kann.

### --question--

#### --text--

Wann ist ein statisches Array eine bessere Wahl als ein dynamisches Array?

#### --distractors--

Wenn Elemente häufig eingefügt und gelöscht werden.

---

Wenn die Anzahl der Elemente unbekannt ist und sich im Laufe der Zeit ändert.

---

Wenn Elemente in der Mitte des Arrays eingefügt werden müssen.

#### --answer--

Wenn die Anzahl der Elemente im Voraus bekannt ist und fest bleibt, sodass kein Größenwechsel nötig ist.

### --question--

#### --text--

Was passiert typischerweise, wenn Sie ein Element zu einem dynamischen Array hinzufügen, das bereits voll ist?

#### --distractors--

Ein Fehler wird ausgelöst, weil das Array seine maximale Größe erreicht hat.

---

Ein neuer Block wird nur für das neue Element hinzugefügt, ohne die vorhandenen Elemente zu kopieren, sodass das Anhängen konstante Zeit benötigt.

---

Das Array wird auf einen größeren Block vergrößert, was für dieses Anhängen konstante Zeit benötigt.

#### --answer--

Das Array wird auf einen größeren Block vergrößert, was für diesen Anfügevorgang lineare Zeit benötigt.

### --question--

#### --text--

Wie ist die Worst-Case-Zeitkomplexität beim Einfügen eines Elements an Index `i` (nicht am Ende) in einem dynamischen Array?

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

Was wird nach Ausführen des folgenden Codes ausgegeben?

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

Welche der folgenden Beschreibungen trifft am besten auf einen Stack zu?

#### --distractors--

Eine First In, First Out (FIFO)-Struktur mit Entfernungen am Anfang.

---

Eine Struktur, bei der jedes Element über seinen Index entfernt werden kann.

---

Eine Struktur, bei der Elemente oben hinzugefügt und unten entfernt werden.

#### --answer--

Eine Last In, First Out (LIFO)-Struktur mit Push und Pop oben.

### --question--

#### --text--

Welche Operation wird verwendet, um ein Element von einem Stack zu entfernen?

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

Wenn eine Python-Liste als Stack verwendet wird, wobei das Ende der Liste oben ist, was wird nach Ausführen des folgenden Codes ausgegeben?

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

Welche der folgenden Beschreibungen trifft am besten auf eine Queue zu?

#### --distractors--

Eine Last In, First Out (LIFO)-Struktur mit Entfernungen oben.

---

Eine First In, First Out (FIFO)-Struktur, bei der Elemente hinten hinzugefügt und entfernt werden.

---

Eine Last In, First Out (LIFO)-Struktur mit Enqueue hinten und Dequeue vorne.

#### --answer--

Eine First In, First Out (FIFO)-Struktur mit Enqueue hinten und Dequeue vorne.

### --question--

#### --text--

Welche Operation entfernt das Element am Anfang einer Queue?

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

Wenn eine Python-Liste als Queue verwendet wird, wobei der Anfang der Liste vorne ist, was wird nach Ausführen des folgenden Codes ausgegeben?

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

Warum dauert das Dequeuing mit `.pop(0)` `O(n)` Zeit, wenn eine Python-Liste als Queue verwendet wird?

#### --distractors--

Die gesamte Liste muss durchsucht werden, um das älteste Element zu finden.

---

Die Liste wird bei jedem Entfernen eines Elements auf einen kleineren Block verkleinert.

---

Die Liste wird vom Ende her durchlaufen, um das erste Element zu erreichen.

#### --answer--

Alle verbleibenden Elemente müssen verschoben werden, um die Lücke am Anfang der Liste zu schließen.

### --question--

#### --text--

Warum dauert der Zugriff auf ein Element nach seiner Position in einer einfach verketteten Liste mit `n` Knoten im schlimmsten Fall `O(n)` Zeit?

#### --distractors--

Jeder Knoten in der Liste muss besucht werden, auch wenn der k-te Knoten früher gefunden wird.

---

Die Knoten vor dem k-ten Knoten müssen um eine Position verschoben werden, um ihn zu erreichen.

---

Die Liste wird vom letzten Knoten zurück zum k-ten Knoten durchlaufen.

#### --answer--

Man muss vom Kopf-Knoten aus den Weg zum k-ten Knoten einzeln ablaufen.

### --question--

#### --text--

Wie lautet die Zeitkomplexität, um einen neuen Knoten am Kopf einer einfach verketteten Liste einzufügen?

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

Wie wird der letzte Knoten einer einfach verketteten Liste identifiziert?

#### --distractors--

Es ist immer der Knoten, der zuletzt zur Liste hinzugefügt wurde.

---

Seine Referenz auf den nächsten Knoten zeigt zurück auf den Kopfknoten.

---

Es ist der einzige Knoten, der direkt von der verketteten Liste aus zugänglich ist.

#### --answer--

Seine Referenz auf den nächsten Knoten ist `None`.

### --question--

#### --text--

Wie wird ein Knoten aus der Mitte einer einfach verketteten Liste entfernt?

#### --distractors--

Alle Knoten danach werden um eine Position nach links verschoben.

---

Seine Daten werden auf `None` gesetzt, während der Knoten in der Liste verbunden bleibt.

---

Der Kopfknoten wird aktualisiert, um auf den Knoten nach dem entfernten zu zeigen.

#### --answer--

Die Referenz des vorherigen Knotens wird aktualisiert, um auf den Knoten nach dem entfernten zu zeigen.

### --question--

#### --text--

Was wird nach Ausführen des folgenden Codes ausgegeben?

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

Welche Funktion hat eine doppelt verkettete Liste, die eine einfach verkettete Liste nicht hat?

#### --distractors--

Zugriff auf jeden Index in `O(1)` Zeit.

---

Einfügen eines Knotens am Anfang in `O(1)` Zeit.

---

Entfernen eines Knotens ohne Aktualisierung von Referenzen.

#### --answer--

Referenzen sowohl auf den nächsten als auch auf den vorherigen Knoten, was eine Rückwärtsdurchquerung ermöglicht.

### --question--

#### --text--

Was ist der Hauptnachteil der Verwendung einer doppelt verketteten Liste im Vergleich zu einer einfach verketteten Liste?

#### --distractors--

Doppelt verkettete Listen müssen bis zum Ende durchlaufen werden, um dort einen Knoten hinzuzufügen, im Gegensatz zu einfach verketteten Listen.

---

Das Einfügen eines Knotens am Anfang einer doppelt verketteten Liste dauert `O(n)` Zeit.

---

Der Zugriff auf einen Knoten über den Index dauert in einer doppelt verketteten Liste `O(n)` Zeit, aber in einer einfach verketteten Liste `O(1)`.

#### --answer--

Doppelt verkettete Listen benötigen mehr Speicher, weil jeder Knoten zwei Referenzen statt einer speichert.
