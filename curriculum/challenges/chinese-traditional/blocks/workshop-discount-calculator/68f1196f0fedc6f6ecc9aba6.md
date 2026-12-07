---
id: 68f1196f0fedc6f6ecc9aba6
title: 第 4 步
challengeType: 20
dashedName: step-4
---

# --description--

在 Python 中，返回類型提示顯示函式（程式）或方法預期的返回型別。你可以透過在方法定義的參數列後添加 `-> return_type` 來達成這個目的。

以下是一個同時具有參數和返回類型提示且返回類型為 `bool` 的方法範例：

```py
def example_method(self, value: int) -> bool:
    pass
```

你可能會使用的其他返回類型提示包括 `str`、`None`、`float` 等。

在現有的 `__init__` 方法中，添加返回型別提示為 `None`，因為 `__init__` 方法是初始化函式，其返回值必須是 `None`。

# --hints--

你的 `__init__` 方法應該有一個 `None` 的返回類型提示。

```js
({
  test: () => runPython(`assert _Node(_code).find_class("Product").find_function("__init__").has_returns("None")`)
})
```

# --seed--

## --seed-contents--

```py
class Product:
--fcc-editable-region--
    def __init__(self, name: str, price: float):
--fcc-editable-region--
        self.name = name
        self.price = price

    def __str__(self):
        return f'{self.name} - ${self.price:.2f}'
```
