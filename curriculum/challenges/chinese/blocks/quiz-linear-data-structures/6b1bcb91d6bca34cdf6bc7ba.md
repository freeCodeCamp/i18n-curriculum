---
id: 6b1bcb91d6bca34cdf6bc7ba
title: 线性数据结构测验
challengeType: 8
dashedName: quiz-linear-data-structures
---

# --description--

要通过测验，你必须正确回答下面 20 个问题中的至少 18 个。

# --quizzes--

## --quiz--

### --question--

#### --text--

动态数组和静态数组之间的关键区别是什么？

#### --distractors--

动态数组保存不同类型的值；静态数组不能。

---

静态数组允许通过索引访问；动态数组必须从第一个元素开始遍历。

---

动态数组在每个 operation 上都比静态数组更快。

#### --answer--

动态数组可以通过调整大小来增长或缩小；静态数组具有固定大小。

### --question--

#### --text--

为什么通过索引访问静态数组的元素需要 `O(1)` 时间？

#### --distractors--

数组是排序的，因此可以通过二分查找找到元素。

---

每个元素存储对下一个索引元素的引用。

---

数组从第一个元素开始遍历直到达到索引。

#### --answer--

元素存储在相邻的内存位置，因此任何元素的位置都可以通过第一个元素和索引计算出来。

### --question--

#### --text--

什么时候静态数组比动态数组更合适？

#### --distractors--

当元素需要频繁插入和删除时。

---

当元素数量未知且随时间变化时。

---

当需要在数组中间插入元素时。

#### --answer--

当元素数量事先已知且保持固定时，无需调整大小。

### --question--

#### --text--

当你向一个已经满了的动态数组追加元素时，通常会发生什么？

#### --distractors--

因为数组已达到最大大小而引发错误。

---

只为新元素添加一个新块，不拷贝现有元素，因此追加操作是常量时间。

---

数组调整为更大的块，这次追加操作是常量时间。

#### --answer--

数组会被调整为更大的块，这次追加操作需要线性时间。

### --question--

#### --text--

在动态数组中，在索引 `i`（非末尾）插入元素的最坏情况时间复杂度是多少？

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

运行以下代码后将打印什么？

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

以下哪项最能描述一个栈？

#### --distractors--

一种先进先出（FIFO）结构，从前端移除元素。

---

一种可以通过索引移除任意元素的结构。

---

一种元素从顶部添加，从底部移除的结构。

#### --answer--

一种后进先出（LIFO）结构，在顶部进行推入和弹出操作。

### --question--

#### --text--

哪个 operation 用于从 stack 中移除一个 元素？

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

使用 Python 列表作为栈，列表末尾为栈顶，运行以下代码后将打印什么？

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

以下哪项最能描述一个队列？

#### --distractors--

一种后进先出（LIFO）结构，从顶部移除元素。

---

一种先进先出（FIFO）结构，元素在末尾添加和移除。

---

一种后进先出（LIFO）结构，末尾入队，前端出队。

#### --answer--

一种先进先出（FIFO）结构，末尾入队，前端出队。

### --question--

#### --text--

哪个操作移除队列前端的元素？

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

使用 Python 列表作为队列，列表开头为队首，运行以下代码后将打印什么？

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

为什么使用 Python 列表作为队列时，使用 `.pop(0)` 出队操作需要 `O(n)` 时间？

#### --distractors--

必须搜索整个列表以找到最旧的元素。

---

每次移除元素时，列表都会调整为更小的块。

---

列表从末尾遍历以到达第一个元素。

#### --answer--

所有剩余元素必须重新定位以填补列表开头的空缺。

### --question--

#### --text--

为什么在包含 `n` 个节点的单链表中，通过位置访问元素在最坏情况下需要 `O(n)` 时间？

#### --distractors--

即使提前找到第 k 个节点，也必须访问列表中的每个节点。

---

必须将第 k 个节点之前的节点向左移动一个位置才能访问它。

---

列表从尾节点向后遍历到第 k 个节点。

#### --answer--

你必须从头节点逐个遍历到第 k 个节点。

### --question--

#### --text--

在单向链表头部插入一个新节点的时间复杂度是多少？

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

如何识别单链表的尾节点？

#### --distractors--

它总是最近添加到列表中的节点。

---

它对下一个节点的引用指向头节点。

---

它是链表中唯一可以直接访问的节点。

#### --answer--

它对下一个节点的引用是 `None`。

### --question--

#### --text--

如何从单链表中间移除一个节点？

#### --distractors--

它之后的所有节点都向左移动一个位置。

---

将其数据设置为 `None`，但节点仍保持连接在链表中。

---

头节点更新为指向被移除节点之后的节点。

#### --answer--

前一个节点的引用更新为指向被移除节点之后的节点。

### --question--

#### --text--

运行以下代码后将打印什么？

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

双向链表具有单向链表没有的哪个特色？

#### --distractors--

以 `O(1)` 时间访问任意索引。

---

以 `O(1)` 时间在开头插入节点。

---

移除节点时无需更新任何引用。

#### --answer--

同时引用下一个和上一个节点，支持向后遍历。

### --question--

#### --text--

使用双链表代替单链表的主要权衡是什么？

#### --distractors--

双链表必须遍历到末尾才能添加节点，而单链表不需要。

---

在双链表开头插入节点需要 `O(n)` 时间。

---

双链表按索引访问节点需要 `O(n)` 时间，而单链表是 `O(1)`。

#### --answer--

双链表需要更多内存，因为每个节点存储两个引用而不是一个。
