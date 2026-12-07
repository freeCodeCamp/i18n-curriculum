---
id: 6afece0acf43c38cd39ad715
title: 建置一個多邊形面積計算器
challengeType: 27
dashedName: build-a-polygon-area-calculator
saveSubmissionToDB: true
---

# --description--

在這個實驗中，你將使用物件導向程式設計來創建一個 `Rectangle` 類別和一個 `Square` 類別。`Square` 類別應該是 `Rectangle` 的子類別，並繼承其方法和屬性。

**目標：** 完成以下使用者故事並通過所有測試以完成實驗。

**使用者故事：**

1. 你應該創建一個 `Rectangle` 類別。

2. 當建立一個 `Rectangle` 物件時，應該用 `width` 和 `height` 屬性來初始化，並由 `_width` 和 `_height` 屬性支援。使用 `@property` 定義取值函式，並使用 `@width.setter` 和 `@height.setter` 定義設值函式。透過這些設值函式初始化尺寸。該類別應包含以下屬性和方法：

    - `width`：取得或設定矩形的寬度。
    - `height`：取得或設定矩形的高度。
    - `area`：使用 `@property` 定義的唯讀屬性，傳回面積（\\( \text{width} \times \text{height} \\)）。
    - `perimeter`：使用 `@property` 定義的唯讀屬性，傳回周長 \\( 2(\text{width} + \text{height}) \\)。
    - `diagonal`：使用 `@property` 定義的唯讀屬性，傳回對角線長度 \\( \sqrt{\text{width}^2 + \text{height}^2} \\)。
    - `picture`：使用 `@property` 定義的唯讀屬性，傳回一個用 `*` 符號組成的字串來表現形狀。行數應等於高度，每行的 `*` 數量應等於寬度。每行結尾應有換行符號（`\n`）。如果寬度或高度大於 `50`，則應傳回字串：`Too big for picture.`
    - `amount_inside`：一個方法，接受另一個形狀（正方形或矩形）作為引數。傳回該形狀在此形狀內可容納的次數（不旋轉）。例如，兩個邊長為 `4` 的正方形可以放入寬度為 `4`、高度為 `8` 的矩形中。

3. 如果一個 `Rectangle` 的實體被表述為字串，它應該看起來像：`Rectangle(width=5, height=10)`。

4. 你應該創建一個繼承自 `Rectangle` 的 `Square` 類別。
5. 當建立一個 `Square` 物件時，應該用單一邊長初始化。`__init__` 方法應呼叫 `super().__init__(side, side)`，透過 `Rectangle` 類別初始化兩個尺寸。
6. `Square` 類別應包含以下帶有取值函式和設值函式的屬性。`width` 和 `height` 的取值函式可以重用自 `Rectangle`，或在 `Square` 中定義：

    - `width`：傳回寬度。其設值函式應覆寫 `Rectangle` 類別的設值函式，並將寬度和高度都設定為邊長。
    - `height`：傳回高度。其設值函式應覆寫 `Rectangle` 類別的設值函式，並將寬度和高度都設定為邊長。
    - `side`：傳回目前的邊長。其設值函式將正方形的高度和寬度設為該邊長。使用 `@property` 和 `@side.setter` 定義這些函式。

7. `Square` 類別應繼承 `Rectangle` 類別的計算屬性和 `amount_inside` 方法。
8. 如果將一個 `Square` 實體以字串表示，應該看起來像：`Square(side=9)`。

9. 尺寸必須是正整數。這些規則應在建構和對 `width`、`height` 或 `side` 的指定時套用：

    - 對於非整數值（包括布林值），應引發 `TypeError`，訊息為 `Dimension must be an integer.`
    - 對於小於或等於零的整數，應引發 `ValueError`，訊息為 `Dimension must be positive.`
    - 如果更新被拒絕，應保持兩個現有尺寸不變。

10. 兩個類別都應定義 `__repr__` 方法，傳回使用目前尺寸的建構式風格表示。例如，`repr(Rectangle(5, 10))` 應傳回 `Rectangle(5, 10)`，`repr(Square(9))` 應傳回 `Square(9)`。

## 使用範例

```py
rect = Rectangle(10, 5)
print(rect.area)
rect.height = 3
print(rect.perimeter)
print(rect)
print(rect.picture)

sq = Square(9)
print(sq.area)
sq.side = 4
print(sq.diagonal)
print(sq)
print(sq.picture)

rect.height = 8
rect.width = 16
print(rect.amount_inside(sq))
```

該程式碼應該列印出：

```md
50
26
Rectangle(width=10, height=3)
**********
**********
**********

81
5.656854249492381
Square(side=4)
****
****
****
****

8
```

# --hints--

你應該定義一個 `Rectangle` 類別。

```js
({ test: () => runPython(`
assert _Node(_code).has_class("Rectangle")
`) });
```

`Rectangle.width` 應有一個用 `@property` 裝飾的取值函式和一個用 `@width.setter` 裝飾的設值函式。

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("width")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("width.setter") for method in methods)
assert isinstance(Rectangle.width, property)
assert Rectangle.width.fget is not None and Rectangle.width.fset is not None
`) });
```

`Rectangle.height` 應有一個用 `@property` 裝飾的取值函式和一個用 `@height.setter` 裝飾的設值函式。

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("height")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("height.setter") for method in methods)
assert isinstance(Rectangle.height, property)
assert Rectangle.height.fget is not None and Rectangle.height.fset is not None
`) });
```

`Rectangle(3, 6)` 應將 `width` 和 `_width` 初始化為 `3`，`height` 和 `_height` 初始化為 `6`。

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
assert (rect.width, rect.height, rect._width, rect._height) == (3, 6, 3, 6)
other = Rectangle(7, 2)
assert (other.width, other.height) == (7, 2)
assert (rect.width, rect.height) == (3, 6)
`) });
```

`Rectangle` 的建構式應透過屬性設值函式初始化其尺寸。

```js
({ test: () => runPython(`
class TrackedRectangle(Rectangle):
    calls = []
    @Rectangle.width.setter
    def width(self, value):
        self.calls.append(('width', value))
        Rectangle.width.fset(self, value)
    @Rectangle.height.setter
    def height(self, value):
        self.calls.append(('height', value))
        Rectangle.height.fset(self, value)
rect = TrackedRectangle(3, 6)
assert ('width', 3) in rect.calls and ('height', 6) in rect.calls
`) });
```

將 `8` 指定給 `Rectangle(3, 6)` 的 `width` 應更新 `width` 和 `_width`，而不改變另一個尺寸。

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.width = 8
assert (rect.width, rect.height, rect._width, rect._height) == (8, 6, 8, 6)
`) });
```

將 `8` 指定給 `Rectangle(3, 6)` 的 `height` 應更新 `height` 和 `_height`，而不改變另一個尺寸。

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.height = 8
assert (rect.width, rect.height, rect._width, rect._height) == (3, 8, 3, 8)
`) });
```

`Rectangle(3, 6).area` 應傳回 `18`，並反映後續尺寸變更。

```js
({ test: () => runPython(`
import math
rect = Rectangle(3, 6)
assert math.isclose(rect.area, 18)
for width, height in [(7, 2), (4, 9)]:
    rect.width, rect.height = width, height
    assert math.isclose(rect.area, width * height)
`) });
```

`Rectangle(3, 6).perimeter` 應傳回 `18`，並反映後續尺寸變更。

```js
({ test: () => runPython(`
import math
rect = Rectangle(3, 6)
assert math.isclose(rect.perimeter, 18)
for width, height in [(7, 2), (4, 9)]:
    rect.width, rect.height = width, height
    assert math.isclose(rect.perimeter, 2 * (width + height))
`) });
```

`Rectangle(3, 6).diagonal` 應傳回 `6.708203932499369`，並反映後續尺寸變更。

```js
({ test: () => runPython(`
import math
rect = Rectangle(3, 6)
assert math.isclose(rect.diagonal, 6.708203932499369)
for width, height in [(7, 2), (4, 9)]:
    rect.width, rect.height = width, height
    assert math.isclose(rect.diagonal, (width ** 2 + height ** 2) ** 0.5)
`) });
```

`Rectangle.area` 應是使用 `@property` 定義的唯讀屬性。

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Rectangle").find_function("area").has_decorators("property")
assert isinstance(Rectangle.area, property)
assert Rectangle.area.fset is None
rect = Rectangle(3, 6)
try:
    rect.area = 10
except AttributeError:
    pass
else:
    assert False
`) });
```

`Rectangle.perimeter` 應是使用 `@property` 定義的唯讀屬性。

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Rectangle").find_function("perimeter").has_decorators("property")
assert isinstance(Rectangle.perimeter, property)
assert Rectangle.perimeter.fset is None
rect = Rectangle(3, 6)
try:
    rect.perimeter = 10
except AttributeError:
    pass
else:
    assert False
`) });
```

`Rectangle.diagonal` 應是使用 `@property` 定義的唯讀屬性。

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Rectangle").find_function("diagonal").has_decorators("property")
assert isinstance(Rectangle.diagonal, property)
assert Rectangle.diagonal.fset is None
rect = Rectangle(3, 6)
try:
    rect.diagonal = 10
except AttributeError:
    pass
else:
    assert False
`) });
```

`Rectangle.picture` 應是使用 `@property` 定義的唯讀屬性。

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Rectangle").find_function("picture").has_decorators("property")
assert isinstance(Rectangle.picture, property)
assert Rectangle.picture.fset is None
rect = Rectangle(3, 6)
try:
    rect.picture = 10
except AttributeError:
    pass
else:
    assert False
`) });
```

`Rectangle(3, 2).picture` 應傳回字串 `***\n***\n`。

```js
({ test: () => runPython(`
assert Rectangle(3, 2).picture == '***\\n***\\n'
for width, height in [(1, 4), (50, 1), (1, 50), (50, 50)]:
    assert Rectangle(width, height).picture == ('*' * width + '\\n') * height
`) });
```

`Rectangle(51, 1).picture` 和 `Rectangle(1, 51).picture` 應傳回字串 `Too big for picture.`

```js
({ test: () => runPython(`
for width, height in [(51, 1), (1, 51), (60, 70)]:
    assert Rectangle(width, height).picture == 'Too big for picture.'
`) });
```

`Rectangle(15, 10).amount_inside(Square(5))` 應傳回 `6`，且不旋轉任一形狀。

```js
({ test: () => runPython(`
assert Rectangle(15, 10).amount_inside(Square(5)) == 6
`) });
```

`Rectangle(4, 8).amount_inside(Rectangle(3, 6))` 應傳回 `1`，且不旋轉任一形狀。

```js
({ test: () => runPython(`
assert Rectangle(4, 8).amount_inside(Rectangle(3, 6)) == 1
`) });
```

`Rectangle(2, 3).amount_inside(Rectangle(3, 6))` 應傳回 `0`，且不旋轉任一形狀。

```js
({ test: () => runPython(`
assert Rectangle(2, 3).amount_inside(Rectangle(3, 6)) == 0
`) });
```

`Rectangle(3, 8).amount_inside(Rectangle(4, 2))` 應傳回 `0`，且不旋轉任一形狀。

```js
({ test: () => runPython(`
assert Rectangle(3, 8).amount_inside(Rectangle(4, 2)) == 0
`) });
```

`Square(8).amount_inside(Rectangle(3, 2))` 應傳回 `8`，且不旋轉任一形狀。

```js
({ test: () => runPython(`
assert Square(8).amount_inside(Rectangle(3, 2)) == 8
`) });
```

`Square` 應繼承自 `Rectangle`。

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Square").inherits_from("Rectangle")
assert issubclass(Square, Rectangle)
`) });
```

`Square(5)` 應呼叫 `super().__init__(5, 5)` 以初始化兩個尺寸。

```js
({ test: () => runPython(`
import ast
constructor = _Node(_code).find_class("Square").find_function("__init__")
assert any(
    isinstance(node, ast.Call)
    and isinstance(node.func, ast.Attribute)
    and node.func.attr == '__init__'
    and isinstance(node.func.value, ast.Call)
    and isinstance(node.func.value.func, ast.Name)
    and node.func.value.func.id == 'super'
    for node in ast.walk(ast.parse(str(constructor)))
)
original = Rectangle.__init__
calls = []
def tracked(self, *args, **kwargs):
    calls.append((self, args, kwargs))
    return original(self, *args, **kwargs)
try:
    Rectangle.__init__ = tracked
    square = Square(5)
    assert calls == [(square, (5, 5), {})]
    assert (square.width, square.height, square.side) == (5, 5, 5)
finally:
    Rectangle.__init__ = original
`) });
```

`Square.side` 應有一個用 `@property` 裝飾的取值函式和一個用 `@side.setter` 裝飾的設值函式。

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Square").find_functions("side")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("side.setter") for method in methods)
`) });
```

將 `2` 指定給 `Square(5)` 的 `width` 應將 `width`、`height` 和 `side` 都設為 `2`。

```js
({ test: () => runPython(`
assert isinstance(Square.width, property)
assert Square.width.fget is not None and Square.width.fset is not None
square = Square(5)
for value in [2, 7]:
    square.width = value
    assert (square.width, square.height, square.side, square._width, square._height) == (value,) * 5
`) });
```

將 `2` 指定給 `Square(5)` 的 `height` 應將 `width`、`height` 和 `side` 都設為 `2`。

```js
({ test: () => runPython(`
assert isinstance(Square.height, property)
assert Square.height.fget is not None and Square.height.fset is not None
square = Square(5)
for value in [2, 7]:
    square.height = value
    assert (square.width, square.height, square.side, square._width, square._height) == (value,) * 5
`) });
```

將 `2` 指定給 `Square(5)` 的 `side` 應將 `width`、`height` 和 `side` 都設為 `2`。

```js
({ test: () => runPython(`
assert isinstance(Square.side, property)
assert Square.side.fget is not None and Square.side.fset is not None
square = Square(5)
for value in [2, 7]:
    square.side = value
    assert (square.width, square.height, square.side, square._width, square._height) == (value,) * 5
`) });
```

`Square` 應繼承 `Rectangle` 的 `area`、`perimeter`、`diagonal`、`picture` 和 `amount_inside`。

```js
({ test: () => runPython(`
for name in ['area', 'perimeter', 'diagonal', 'picture', 'amount_inside']:
    assert name not in Square.__dict__
    assert getattr(Square, name) is getattr(Rectangle, name)
`) });
```

將 `Square(5).side` 設為 `2` 後，其面積應為 `4`，周長為 `8`，對角線長度為 `2.8284271247461903`，圖形為 `**\n**\n`。

```js
({ test: () => runPython(`
import math
square = Square(5)
square.side = 2
assert square.area == 4
assert square.perimeter == 8
assert math.isclose(square.diagonal, 8 ** 0.5)
assert square.picture == '**\\n**\\n'
assert Square(50).picture == ('*' * 50 + '\\n') * 50
assert Square(51).picture == 'Too big for picture.'
`) });
```

用非整數值實例化 `Rectangle` 或 `Square` 應引發 `TypeError`，訊息為 `Dimension must be an integer.`

```js
({ test: () => runPython(`
for value in [1.5, "3", None, True, False]:
    for factory, args in [(Rectangle, (value, 5)), (Rectangle, (5, value)), (Square, (value,))]:
        try:
            factory(*args)
        except TypeError as error:
            assert str(error) == 'Dimension must be an integer.'
        else:
            assert False
`) });
```

將非整數值指定給 `width`、`height` 或 `side` 應引發 `TypeError`，訊息為 `Dimension must be an integer.`，且保持尺寸不變。

```js
({ test: () => runPython(`
for shape, names in [(Rectangle(3, 6), ['width', 'height']), (Square(5), ['width', 'height', 'side'])]:
    before = (shape.width, shape.height, shape._width, shape._height)
    for name in names:
        for value in [1.5, "3", None, True, False]:
            try:
                setattr(shape, name, value)
            except TypeError as error:
                assert str(error) == 'Dimension must be an integer.'
            else:
                assert False
            assert (shape.width, shape.height, shape._width, shape._height) == before
            if isinstance(shape, Square):
                assert shape.side == before[0]
`) });
```

用小於或等於零的值實例化 `Rectangle` 或 `Square` 應引發 `ValueError`，訊息為 `Dimension must be positive.`

```js
({ test: () => runPython(`
for value in [0, -1, -10]:
    for factory, args in [(Rectangle, (value, 5)), (Rectangle, (5, value)), (Square, (value,))]:
        try:
            factory(*args)
        except ValueError as error:
            assert str(error) == 'Dimension must be positive.'
        else:
            assert False
`) });
```

將小於或等於零的值指定給 `width`、`height` 或 `side` 應引發 `ValueError`，訊息為 `Dimension must be positive.`，且保持尺寸不變。

```js
({ test: () => runPython(`
for shape, names in [(Rectangle(3, 6), ['width', 'height']), (Square(5), ['width', 'height', 'side'])]:
    before = (shape.width, shape.height, shape._width, shape._height)
    for name in names:
        for value in [0, -1, -10]:
            try:
                setattr(shape, name, value)
            except ValueError as error:
                assert str(error) == 'Dimension must be positive.'
            else:
                assert False
            assert (shape.width, shape.height, shape._width, shape._height) == before
            if isinstance(shape, Square):
                assert shape.side == before[0]
`) });
```

`str(Rectangle(5, 10))` 應傳回字串 `Rectangle(width=5, height=10)`，`str(Square(9))` 應傳回字串 `Square(side=9)`。

```js
({ test: () => runPython(`
assert str(Rectangle(5, 10)) == 'Rectangle(width=5, height=10)'
assert str(Square(9)) == 'Square(side=9)'
`) });
```

在尺寸更新後，`str` 應該傳回字串 `Rectangle(width=7, height=2)`，表示寬度為 `7`、高度為 `2` 的矩形，以及 `Square(side=4)`，表示邊長為 `4` 的正方形。

```js
({ test: () => runPython(`
rect = Rectangle(5, 10)
rect.width, rect.height = 7, 2
square = Square(9)
square.height = 4
assert str(rect) == 'Rectangle(width=7, height=2)'
assert str(square) == 'Square(side=4)'
`) });
```

`repr(Rectangle(5, 10))` 應傳回字串 `Rectangle(5, 10)`，`repr(Square(9))` 應傳回 `Square(9)`。

```js
({ test: () => runPython(`
assert repr(Rectangle(5, 10)) == 'Rectangle(5, 10)'
assert repr(Square(9)) == 'Square(9)'
`) });
```

在尺寸更新後，`repr` 應該傳回字串 `Rectangle(7, 2)`，表示寬度為 `7`、高度為 `2` 的矩形，以及 `Square(4)`，表示邊長為 `4` 的正方形。

```js
({ test: () => runPython(`
rect = Rectangle(5, 10)
rect.width, rect.height = 7, 2
square = Square(9)
square.height = 4
assert repr(rect) == 'Rectangle(7, 2)'
assert repr(square) == 'Square(4)'
`) });
```

# --seed--

## --seed-contents--

```py

```

# --solutions--

```py
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    @property
    def width(self):
        return self._width

    @width.setter
    def width(self, value):
        if type(value) is not int:
            raise TypeError('Dimension must be an integer.')
        if value <= 0:
            raise ValueError('Dimension must be positive.')
        self._width = value

    @property
    def height(self):
        return self._height

    @height.setter
    def height(self, value):
        if type(value) is not int:
            raise TypeError('Dimension must be an integer.')
        if value <= 0:
            raise ValueError('Dimension must be positive.')
        self._height = value

    @property
    def area(self):
        return self.width * self.height

    @property
    def perimeter(self):
        return 2 * (self.width + self.height)

    @property
    def diagonal(self):
        return (self.width ** 2 + self.height ** 2) ** 0.5

    @property
    def picture(self):
        if self.width > 50 or self.height > 50:
            return 'Too big for picture.'
        return ('*' * self.width + '\n') * self.height

    def amount_inside(self, shape):
        return (self.width // shape.width) * (self.height // shape.height)

    def __str__(self):
        return f'Rectangle(width={self.width}, height={self.height})'

    def __repr__(self):
        return f'Rectangle({self.width!r}, {self.height!r})'


class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)

    @Rectangle.width.setter
    def width(self, value):
        self.side = value

    @Rectangle.height.setter
    def height(self, value):
        self.side = value

    @property
    def side(self):
        return self._width

    @side.setter
    def side(self, side):
        if type(side) is not int:
            raise TypeError('Dimension must be an integer.')
        if side <= 0:
            raise ValueError('Dimension must be positive.')
        self._width = side
        self._height = side

    def __str__(self):
        return f'Square(side={self.width})'

    def __repr__(self):
        return f'Square({self.width!r})'
```
