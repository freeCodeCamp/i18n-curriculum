---
id: 6b1bcb91d6bca34cdf6bc7ba
title: 線性資料結構測驗
challengeType: 8
dashedName: quiz-linear-data-structures
---

# --description--

要通過此測驗，你必須在以下 20 題中正確回答至少 18 題。

# --quizzes--

## --quiz--

### --question--

#### --text--

動態陣列和靜態陣列之間的主要差異是什麼？

#### --distractors--

動態陣列儲存不同型別的值；靜態陣列無法。

---

靜態陣列允許透過索引存取；動態陣列必須從第一個元素開始巡訪。

---

動態陣列在每個操作行為上都比靜態陣列更快。

#### --answer--

動態陣列可以透過調整大小來增長或縮小；靜態陣列具有固定大小。

### --question--

#### --text--

為什麼透過索引存取靜態陣列的元素需要 `O(1)` 時間？

#### --distractors--

陣列是排序過的，因此可以用二分搜尋法找到元素。

---

每個元素都儲存指向下一個索引元素的引用。

---

陣列從第一個元素開始巡訪直到達到該索引。

#### --answer--

元素儲存在相鄰的記憶體位置，因此可以從第一個元素和索引計算出任何元素的位置。

### --question--

#### --text--

什麼時候靜態陣列比動態陣列更適合？

#### --distractors--

當元素會頻繁插入和刪除時。

---

當元素數量未知且會隨時間變化時。

---

當需要在陣列中間插入元素時。

#### --answer--

當元素數量事先已知且保持固定，不需要調整大小時。

### --question--

#### --text--

當你將元素附加到已滿的動態陣列時，通常會發生什麼？

#### --distractors--

因為陣列已達最大大小而引發錯誤。

---

只為新元素新增一個區塊，且不複製現有元素，因此附加操作是常數時間。

---

陣列調整為較大的區塊，該附加操作是常數時間。

#### --answer--

陣列會調整大小到較大的區塊，這個附加操作需要線性時間。

### --question--

#### --text--

在動態陣列中，將元素插入索引 `i`（非尾端）的最壞情況時間複雜度是什麼？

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

執行以下程式碼後會列印什麼？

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

下列哪一項最能描述堆疊？

#### --distractors--

一種先進先出（FIFO）結構，從前端移除元素。

---

一種可以使用索引移除任何元素的結構。

---

一種元素從頂端加入，從底部移除的結構。

#### --answer--

一種後進先出（LIFO）結構，在頂端進行推入和彈出操作。

### --question--

#### --text--

哪一個 operation 用來從 stack 中移除元素？

#### --distractors--

推入

---

出佇列

---

窺視

#### --answer--

彈出

### --question--

#### --text--

使用 Python 列表作為堆疊，列表尾端為頂端，執行以下程式碼後會列印什麼？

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

以下哪一項最能描述佇列？

#### --distractors--

一種後進先出（LIFO）結構，從頂端移除元素。

---

一種先進先出（FIFO）結構，元素在尾端加入和移除。

---

一種後進先出（LIFO）結構，尾端入佇列，前端出佇列。

#### --answer--

一種先進先出（FIFO）結構，尾端入佇列，前端出佇列。

### --question--

#### --text--

哪一個操作會移除佇列前端的元素？

#### --distractors--

推入

---

入佇列

---

窺視

#### --answer--

出佇列

### --question--

#### --text--

使用 Python 列表作為佇列，列表起始為前端，執行以下程式碼後會列印什麼？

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

為什麼使用 Python 列表作為佇列時，使用 `.pop(0)` 出佇列需要 `O(n)` 時間？

#### --distractors--

必須搜尋整個列表以找到最舊的元素。

---

每次移除元素時，列表都會調整為較小的區塊。

---

列表從尾端巡訪以到達第一個元素。

#### --answer--

所有剩餘元素必須重新定位以填補列表起始的空缺。

### --question--

#### --text--

為什麼在有 `n` 個節點的單向鏈結串列中，透過位置存取元素在最壞情況下需要 `O(n)` 時間？

#### --distractors--

即使較早找到第 k 個節點，也必須訪問列表中每個節點。

---

必須將第 k 個節點之前的節點向左移動一個位置才能到達它。

---

列表從尾節點反向巡訪到第 k 個節點。

#### --answer--

你必須從頭節點逐一巡訪到第 k 個節點。

### --question--

#### --text--

在單向鏈結串列的表頭插入新節點的時間複雜度是什麼？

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

如何識別單向鏈結串列的尾節點？

#### --distractors--

它總是最近加入列表的節點。

---

它指向下一個節點的引用指回頭節點。

---

它是唯一可以直接從鏈結串列存取的節點。

#### --answer--

它指向下一個節點的引用是 `None`。

### --question--

#### --text--

如何從單向鏈結串列中間移除節點？

#### --distractors--

它之後的所有節點都向左移動一個位置。

---

將其資料設為 `None`，但節點仍保持連結在串列中。

---

將頭節點更新為指向被移除節點之後的節點。

#### --answer--

將前一個節點的引用更新為指向被移除節點之後的節點。

### --question--

#### --text--

執行以下程式碼後會列印什麼？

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

雙向鏈結串列具有單向鏈結串列所沒有的哪個特性？

#### --distractors--

以 `O(1)` 時間存取任何索引。

---

以 `O(1)` 時間在起始插入節點。

---

移除節點時不更新任何引用。

#### --answer--

同時有指向下一個和前一個節點的引用，支援反向巡訪。

### --question--

#### --text--

使用雙向鏈結串列取代單向鏈結串列的主要權衡是什麼？

#### --distractors--

雙向鏈結串列必須巡訪到尾端才能新增節點，單向鏈結串列則不必。

---

在雙向鏈結串列起始插入節點需要 `O(n)` 時間。

---

雙向鏈結串列以索引存取節點需要 `O(n)` 時間，但單向鏈結串列是 `O(1)`。

#### --answer--

雙向鏈結串列需要更多記憶體，因為每個節點儲存兩個引用而非一個。
