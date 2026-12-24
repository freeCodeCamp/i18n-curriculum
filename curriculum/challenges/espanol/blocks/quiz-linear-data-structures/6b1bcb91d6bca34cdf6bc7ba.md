---
id: 6b1bcb91d6bca34cdf6bc7ba
title: Quiz sobre estructuras de datos lineales
challengeType: 8
dashedName: quiz-linear-data-structures
---

# --description--

Para aprobar el quiz, debes responder correctamente al menos 18 de las 20 preguntas a continuación.

# --quizzes--

## --quiz--

### --question--

#### --text--

¿Cuál es la diferencia clave entre los arreglos dinámicos y los arreglos estáticos?

#### --distractors--

Los arrays dinámicos almacenan valores de diferentes tipos; los arrays estáticos no pueden.

---

Los arreglos estáticos permiten acceso por índice; los arreglos dinámicos deben recorrerse desde el primer elemento.

---

Los arreglos dinámicos son más rápidos que los arreglos estáticos para cada operación.

#### --answer--

Los arreglos dinámicos pueden crecer o reducirse cambiando su tamaño; los arreglos estáticos tienen un tamaño fijo.

### --question--

#### --text--

¿Por qué acceder a un elemento de un arreglo estático por índice toma tiempo `O(1)`?

#### --distractors--

El arreglo está ordenado, por lo que el elemento puede encontrarse con una búsqueda binaria.

---

Cada elemento almacena una referencia al elemento en el siguiente índice.

---

El arreglo se recorre desde el primer elemento hasta llegar al índice.

#### --answer--

Los elementos se almacenan en ubicaciones de memoria adyacentes, por lo que la ubicación de cualquier elemento puede calcularse a partir del primer elemento y el índice.

### --question--

#### --text--

¿Cuándo es mejor elegir un arreglo estático en lugar de uno dinámico?

#### --distractors--

Cuando los elementos se insertan y eliminan con frecuencia.

---

Cuando el número de elementos es desconocido y cambia con el tiempo.

---

Cuando los elementos deben insertarse en medio del arreglo.

#### --answer--

Cuando el número de elementos se conoce de antemano y permanecerá fijo, por lo que no es necesario redimensionar.

### --question--

#### --text--

¿Qué suele pasar cuando agregas un elemento a un arreglo dinámico que ya está lleno?

#### --distractors--

Se genera un error porque el arreglo ha alcanzado su tamaño máximo.

---

Se agrega un nuevo bloque solo para el nuevo elemento, sin copiar los elementos existentes, por lo que la inserción toma tiempo constante.

---

El arreglo se redimensiona a un bloque más grande, lo que toma tiempo constante para esa inserción.

#### --answer--

El arreglo se redimensiona a un bloque más grande, lo que toma tiempo lineal para esa agregación.

### --question--

#### --text--

En un arreglo dinámico, ¿cuál es la complejidad temporal en el peor caso de insertar un elemento en el índice `i` (no al final)?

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

¿Qué se imprimirá después de ejecutar el siguiente código?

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

¿Cuál de las siguientes opciones describe mejor una pila?

#### --distractors--

Una estructura FIFO (primero en entrar, primero en salir) con eliminaciones al frente.

---

Una estructura donde cualquier elemento puede eliminarse usando su índice.

---

Una estructura donde los elementos se agregan en la parte superior y se eliminan desde la parte inferior.

#### --answer--

Una estructura LIFO (último en entrar, primero en salir) con push y pop en la parte superior.

### --question--

#### --text--

¿Qué operación se usa para eliminar un elemento de una pila?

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

Usando una lista de Python como pila donde el final de la lista es la cima, ¿qué se imprimirá después de ejecutar el siguiente código?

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

¿Cuál de las siguientes opciones describe mejor una queue?

#### --distractors--

Una estructura LIFO (último en entrar, primero en salir) con eliminaciones en la cima.

---

Una estructura FIFO (primero en entrar, primero en salir) con elementos agregados y eliminados en la parte trasera.

---

Una estructura LIFO (último en entrar, primero en salir) con enqueue en la parte trasera y dequeue en el frente.

#### --answer--

Una estructura FIFO (primero en entrar, primero en salir) con enqueue en la parte trasera y dequeue en el frente.

### --question--

#### --text--

¿Qué operación elimina el elemento al frente de una cola?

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

Usando una lista de Python como cola donde el inicio de la lista es el frente, ¿qué se imprimirá después de ejecutar el siguiente código?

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

¿Por qué hacer dequeue con `.pop(0)` toma tiempo `O(n)` cuando se usa una lista de Python como cola?

#### --distractors--

Se debe buscar toda la lista para encontrar el elemento más antiguo.

---

La lista se redimensiona a un bloque más pequeño cada vez que se elimina un elemento.

---

La lista se recorre desde el final para llegar al primer elemento.

#### --answer--

Todos los elementos restantes deben reubicarse para llenar el espacio al inicio de la lista.

### --question--

#### --text--

¿Por qué acceder a un elemento por su posición en una lista enlazada simple de `n` nodos toma tiempo `O(n)` en el peor caso?

#### --distractors--

Se debe visitar cada nodo en la lista, incluso si el nodo k-ésimo se encuentra antes.

---

Los nodos antes del nodo k-ésimo deben desplazarse una posición para llegar a él.

---

La lista se recorre desde el nodo final hacia el nodo k-ésimo.

#### --answer--

Debes recorrer desde el nodo cabeza hasta el nodo k-ésimo uno por uno.

### --question--

#### --text--

¿Cuál es la complejidad temporal de insertar un nuevo nodo al inicio de una lista enlazada simple?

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

¿Cómo se identifica el nodo final de una lista enlazada simple?

#### --distractors--

Siempre es el nodo que se agregó más recientemente a la lista.

---

Su referencia al siguiente nodo apunta de vuelta al nodo inicial.

---

Es el único nodo que es accesible directamente desde la lista enlazada.

#### --answer--

Su referencia al siguiente nodo es `None`.

### --question--

#### --text--

¿Cómo se elimina un nodo del medio de una lista enlazada simple?

#### --distractors--

Todos los nodos después de él se mueven una posición a la izquierda.

---

Sus datos se establecen en `None`, mientras el nodo permanece conectado en la lista.

---

El nodo inicial se actualiza para apuntar al nodo después del eliminado.

#### --answer--

La referencia del nodo anterior se actualiza para apuntar al nodo después del eliminado.

### --question--

#### --text--

¿Qué se imprimirá después de ejecutar el siguiente código?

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

¿Qué característica tiene una lista doblemente enlazada que una lista simplemente enlazada no tiene?

#### --distractors--

Acceso a cualquier índice en tiempo `O(1)`.

---

Insertar un nodo al inicio en tiempo `O(1)`.

---

Eliminar un nodo sin actualizar ninguna referencia.

#### --answer--

Referencias tanto al siguiente como al nodo anterior, permitiendo recorrer hacia atrás.

### --question--

#### --text--

¿Cuál es la principal desventaja de usar una lista doblemente enlazada en lugar de una lista enlazada simple?

#### --distractors--

Las listas doblemente enlazadas deben recorrerse hasta el final para agregar un nodo allí, a diferencia de las listas enlazadas simples.

---

Insertar un nodo al inicio de una lista doblemente enlazada toma tiempo `O(n)`.

---

Acceder a un nodo por índice toma tiempo `O(n)` en una lista doblemente enlazada, pero `O(1)` en una lista enlazada simple.

#### --answer--

Las listas doblemente enlazadas requieren más memoria porque cada nodo almacena dos referencias en lugar de una.
