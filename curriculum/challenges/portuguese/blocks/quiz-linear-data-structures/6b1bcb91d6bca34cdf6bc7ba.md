---
id: 6b1bcb91d6bca34cdf6bc7ba
title: Quiz sobre estruturas de dados lineares
challengeType: 8
dashedName: quiz-linear-data-structures
---

# --description--

Para passar no quiz, você deve responder corretamente pelo menos 18 das 20 perguntas abaixo.

# --quizzes--

## --quiz--

### --question--

#### --text--

Qual é a principal diferença entre arrays dinâmicos e arrays estáticos?

#### --distractors--

Arrays dinâmicos armazenam valores de tipos diferentes; arrays estáticos não podem.

---

Arrays estáticos permitem acesso por índice; arrays dinâmicos precisam ser percorridos desde o primeiro elemento.

---

Arrays dinâmicos são mais rápidos que arrays estáticos para toda operação.

#### --answer--

Arrays dinâmicos podem crescer ou encolher redimensionando; arrays estáticos têm um tamanho fixo.

### --question--

#### --text--

Por que acessar um elemento de um array estático pelo índice leva tempo `O(1)`?

#### --distractors--

O array está ordenado, então o elemento pode ser encontrado com uma busca binária.

---

Cada elemento armazena uma referência para o elemento no próximo índice.

---

O array é percorrido desde o primeiro elemento até o índice ser alcançado.

#### --answer--

Os elementos são armazenados em locais de memória adjacentes, então a localização de qualquer elemento pode ser calculada a partir do primeiro elemento e do índice.

### --question--

#### --text--

Quando um array estático é uma escolha melhor que um array dinâmico?

#### --distractors--

Quando elementos serão inseridos e excluídos com frequência.

---

Quando o número de elementos é desconhecido e muda com o tempo.

---

Quando elementos precisam ser inseridos no meio do array.

#### --answer--

Quando o número de elementos é conhecido antecipadamente e permanecerá fixo, então redimensionar é desnecessário.

### --question--

#### --text--

O que normalmente acontece quando você adiciona um elemento a um array dinâmico que já está cheio?

#### --distractors--

Um erro é gerado porque o array atingiu seu tamanho máximo.

---

Um novo bloco é adicionado apenas para o novo elemento, sem copiar os elementos existentes, então o append leva tempo constante.

---

O array é redimensionado para um bloco maior, o que leva tempo constante para esse append.

#### --answer--

O array é redimensionado para um bloco maior, o que leva tempo linear para essa adição.

### --question--

#### --text--

Em um array dinâmico, qual é a complexidade de tempo no pior caso para inserir um elemento no índice `i` (não no final)?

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

O que será impresso após executar o seguinte código?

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

Qual das seguintes opções melhor descreve uma pilha?

#### --distractors--

Uma estrutura First In, First Out (FIFO) com remoções na frente.

---

Uma estrutura onde qualquer elemento pode ser removido usando seu índice.

---

Uma estrutura onde elementos são adicionados no topo e removidos da base.

#### --answer--

Uma estrutura Last In, First Out (LIFO) com push e pop no topo.

### --question--

#### --text--

Qual operação é usada para remover um elemento de uma pilha?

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

Usando uma lista Python como uma pilha onde o fim da lista é o topo, o que será impresso após executar o seguinte código?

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

Qual das seguintes opções melhor descreve uma fila?

#### --distractors--

Uma estrutura Last In, First Out (LIFO) com remoções no topo.

---

Uma estrutura First In, First Out (FIFO) com elementos adicionados e removidos na parte de trás.

---

Uma estrutura Last In, First Out (LIFO) com enqueue na parte de trás e dequeue na frente.

#### --answer--

Uma estrutura First In, First Out (FIFO) com enqueue na parte de trás e dequeue na frente.

### --question--

#### --text--

Qual operação remove o elemento da frente de uma fila?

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

Usando uma lista Python como uma fila onde o início da lista é a frente, o que será impresso após executar o seguinte código?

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

Por que o dequeue com `.pop(0)` leva tempo `O(n)` quando uma lista Python é usada como fila?

#### --distractors--

A lista inteira precisa ser buscada para encontrar o elemento mais antigo.

---

A lista é redimensionada para um bloco menor toda vez que um elemento é removido.

---

A lista é percorrida do fim para alcançar o primeiro elemento.

#### --answer--

Todos os elementos restantes precisam ser realocados para preencher o gap no início da lista.

### --question--

#### --text--

Por que acessar um elemento pela sua posição em uma lista ligada simples de `n` nós leva tempo `O(n)` no pior caso?

#### --distractors--

Cada nó na lista deve ser visitado, mesmo que o k-ésimo nó seja encontrado antes.

---

Os nós antes do k-ésimo nó precisam ser deslocados uma posição para alcançá-lo.

---

A lista é percorrida do nó final de volta para o k-ésimo nó.

#### --answer--

Você deve percorrer do nó head até o k-ésimo nó um por um.

### --question--

#### --text--

Qual é a complexidade de tempo para inserir um novo nó na cabeça de uma lista ligada simples?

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

Como o nó final de uma lista ligada simples é identificado?

#### --distractors--

É sempre o nó que foi adicionado mais recentemente à lista.

---

Sua referência para o próximo nó aponta de volta para o nó inicial.

---

É o único nó que é diretamente acessível a partir da lista ligada.

#### --answer--

Sua referência para o próximo nó é `None`.

### --question--

#### --text--

Como um nó é removido do meio de uma lista ligada simples?

#### --distractors--

Todos os nós depois dele são movidos uma posição para a esquerda.

---

Seus dados são definidos como `None`, enquanto o nó permanece conectado na lista.

---

O nó inicial é atualizado para apontar para o nó depois do removido.

#### --answer--

A referência do nó anterior é atualizada para apontar para o nó depois do removido.

### --question--

#### --text--

O que será impresso após executar o seguinte código?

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

Qual recurso uma lista duplamente ligada possui que uma lista simplesmente ligada não possui?

#### --distractors--

Acesso a qualquer índice em tempo `O(1)`.

---

Inserir um nó no início em tempo `O(1)`.

---

Remover um nó sem atualizar nenhuma referência.

#### --answer--

Referências tanto para o próximo quanto para o nó anterior, permitindo a travessia para trás.

### --question--

#### --text--

Qual é a principal desvantagem de usar uma lista ligada dupla em vez de uma lista ligada simples?

#### --distractors--

Listas ligadas duplas precisam ser percorridas até o fim para adicionar um nó lá, diferente das listas ligadas simples.

---

Inserir um nó no início de uma lista ligada dupla leva tempo `O(n)`.

---

Acessar um nó por índice leva tempo `O(n)` em uma lista ligada dupla, mas `O(1)` em uma lista ligada simples.

#### --answer--

Listas ligadas duplas requerem mais memória porque cada nó armazena duas referências em vez de uma.
