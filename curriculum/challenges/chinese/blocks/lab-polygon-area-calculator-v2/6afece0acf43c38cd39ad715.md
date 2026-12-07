---
id: 6afece0acf43c38cd39ad715
title: 构建一个多边形面积计算器
challengeType: 27
dashedName: build-a-polygon-area-calculator
saveSubmissionToDB: true
---

# --description--

在本实验中，你将使用面向对象编程来创建一个 `Rectangle` 类和一个 `Square` 类。`Square` 类应该是 `Rectangle` 的子类，并继承其方法和属性。

**目标：**实现以下用户需求并通过所有测试以完成实验。

**用户故事：**

1. 你应该创建一个 `Rectangle` 类。

2. 当创建一个 `Rectangle` 对象时，它应该用 `width` 和 `height` 属性初始化，这些属性由 `_width` 和 `_height` 属性支持。使用 `@property` 定义 getter，使用 `@width.setter` 和 `@height.setter` 定义 setter。通过这些 setter 初始化维度。该类应包含以下属性和方法：

    - `width`：获取或设置矩形的宽度。
    - `height`：获取或设置矩形的高度。
    - `area`：使用 `@property` 定义的只读属性，返回面积（\\( \text{width} \times \text{height} \\)）。
    - `perimeter`：使用 `@property` 定义的只读属性，返回周长 \\( 2(\text{width} + \text{height}) \\)。
    - `diagonal`：使用 `@property` 定义的只读属性，返回对角线长度 \\( \sqrt{\text{width}^2 + \text{height}^2} \\)。
    - `picture`：使用 `@property` 定义的只读属性，返回一个用 `*` 组成的字符串来表现形状。行数应等于高度，每行的 `*` 数应等于宽度。每行末尾应有换行符（`\n`）。如果宽度或高度大于 `50`，应返回字符串：`Too big for picture.`
    - `amount_inside`：一个方法，接受另一个形状（正方形或矩形）作为参数。返回传入形状在当前形状内能容纳的次数（不旋转）。例如，两个边长为 `4` 的正方形可以放入宽为 `4` 高为 `8` 的矩形中。

3. 如果一个 `Rectangle` 的实例表现为字串，它应当看起来像：`Rectangle(width=5, height=10)`。

4. 你应该创建一个继承自 `Rectangle` 的 `Square` 类。
5. 当创建一个 `Square` 对象时，它应该用单个边长初始化。`__init__` 方法应调用 `super().__init__(side, side)`，通过 `Rectangle` 类初始化两个维度。
6. `Square` 类应包含以下带有 getter 和 setter 的属性。`width` 和 `height` 的 getter 可以复用自 `Rectangle`，也可以在 `Square` 中定义：

    - `width`：返回宽度。它的 setter 应覆写 `Rectangle` 类的 setter，并将宽度和高度都设置为边长。
    - `height`：返回高度。它的 setter 应覆写 `Rectangle` 类的 setter，并将宽度和高度都设置为边长。
    - `side`：返回当前边长。它的 setter 将正方形的高度和宽度都设置为边长。使用 `@property` 和 `@side.setter` 定义这些。

7. `Square` 类应继承 `Rectangle` 类的计算属性和 `amount_inside` 方法。
8. 如果一个 `Square` 实例被表示为字符串，它应显示为：`Square(side=9)`。

9. 维度必须是正整数。在构造和赋值给 `width`、`height` 或 `side` 时应用以下规则：

    - 对于非整数值（包括布尔值），抛出带有消息 `Dimension must be an integer.` 的 `TypeError`。
    - 对于小于或等于零的整数，抛出带有消息 `Dimension must be positive.` 的 `ValueError`。
    - 如果更新被拒绝，保持两个现有维度不变。

10. 两个类都应定义 `__repr__` 方法，返回使用当前维度的构造函数风格表示。例如，`repr(Rectangle(5, 10))` 应返回 `Rectangle(5, 10)`，`repr(Square(9))` 应返回 `Square(9)`。

## 使用示例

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

该代码应打印：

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

你应该定义一个 `Rectangle` 类。

```js
({ test: () => runPython(`
assert _Node(_code).has_class("Rectangle")
`) });
```

`Rectangle.width` 应该有一个用 `@property` 装饰的 getter 和一个用 `@width.setter` 装饰的 setter。

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("width")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("width.setter") for method in methods)
assert isinstance(Rectangle.width, property)
assert Rectangle.width.fget is not None and Rectangle.width.fset is not None
`) });
```

`Rectangle.height` 应该有一个用 `@property` 装饰的 getter 和一个用 `@height.setter` 装饰的 setter。

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("height")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("height.setter") for method in methods)
assert isinstance(Rectangle.height, property)
assert Rectangle.height.fget is not None and Rectangle.height.fset is not None
`) });
```

`Rectangle(3, 6)` 应该将 `width` 和 `_width` 初始化为 `3`，将 `height` 和 `_height` 初始化为 `6`。

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
assert (rect.width, rect.height, rect._width, rect._height) == (3, 6, 3, 6)
other = Rectangle(7, 2)
assert (other.width, other.height) == (7, 2)
assert (rect.width, rect.height) == (3, 6)
`) });
```

`Rectangle` 构造函数应通过属性 setter 初始化其维度。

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

给 `Rectangle(3, 6)` 的 `width` 赋值 `8` 应该更新 `width` 和 `_width`，而不改变另一个维度。

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.width = 8
assert (rect.width, rect.height, rect._width, rect._height) == (8, 6, 8, 6)
`) });
```

给 `Rectangle(3, 6)` 的 `height` 赋值 `8` 应该更新 `height` 和 `_height`，而不改变另一个维度。

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.height = 8
assert (rect.width, rect.height, rect._width, rect._height) == (3, 8, 3, 8)
`) });
```

`Rectangle(3, 6).area` 应返回 `18`，并反映后续维度的变化。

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

`Rectangle(3, 6).perimeter` 应返回 `18`，并反映后续维度的变化。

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

`Rectangle(3, 6).diagonal` 应返回 `6.708203932499369`，并反映后续维度的变化。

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

`Rectangle.area` 应是使用 `@property` 定义的只读属性。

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

`Rectangle.perimeter` 应是使用 `@property` 定义的只读属性。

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

`Rectangle.diagonal` 应是使用 `@property` 定义的只读属性。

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

`Rectangle.picture` 应是使用 `@property` 定义的只读属性。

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

`Rectangle(3, 2).picture` 应返回字符串 `***\n***\n`。

```js
({ test: () => runPython(`
assert Rectangle(3, 2).picture == '***\\n***\\n'
for width, height in [(1, 4), (50, 1), (1, 50), (50, 50)]:
    assert Rectangle(width, height).picture == ('*' * width + '\\n') * height
`) });
```

`Rectangle(51, 1).picture` 和 `Rectangle(1, 51).picture` 应返回字符串 `Too big for picture.`

```js
({ test: () => runPython(`
for width, height in [(51, 1), (1, 51), (60, 70)]:
    assert Rectangle(width, height).picture == 'Too big for picture.'
`) });
```

`Rectangle(15, 10).amount_inside(Square(5))` 应返回 `6`，且不旋转任一形状。

```js
({ test: () => runPython(`
assert Rectangle(15, 10).amount_inside(Square(5)) == 6
`) });
```

`Rectangle(4, 8).amount_inside(Rectangle(3, 6))` 应返回 `1`，且不旋转任一形状。

```js
({ test: () => runPython(`
assert Rectangle(4, 8).amount_inside(Rectangle(3, 6)) == 1
`) });
```

`Rectangle(2, 3).amount_inside(Rectangle(3, 6))` 应返回 `0`，且不旋转任一形状。

```js
({ test: () => runPython(`
assert Rectangle(2, 3).amount_inside(Rectangle(3, 6)) == 0
`) });
```

`Rectangle(3, 8).amount_inside(Rectangle(4, 2))` 应返回 `0`，且不旋转任一形状。

```js
({ test: () => runPython(`
assert Rectangle(3, 8).amount_inside(Rectangle(4, 2)) == 0
`) });
```

`Square(8).amount_inside(Rectangle(3, 2))` 应返回 `8`，且不旋转任一形状。

```js
({ test: () => runPython(`
assert Square(8).amount_inside(Rectangle(3, 2)) == 8
`) });
```

`Square` 应继承自 `Rectangle`。

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Square").inherits_from("Rectangle")
assert issubclass(Square, Rectangle)
`) });
```

`Square(5)` 应调用 `super().__init__(5, 5)` 来初始化两个维度。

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

`Square.side` 应有一个用 `@property` 装饰的 getter 和一个用 `@side.setter` 装饰的 setter。

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Square").find_functions("side")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("side.setter") for method in methods)
`) });
```

给 `Square(5)` 的 `width` 赋值 `2` 应将 `width`、`height` 和 `side` 都设置为 `2`。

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

给 `Square(5)` 的 `height` 赋值 `2` 应将 `width`、`height` 和 `side` 都设置为 `2`。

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

给 `Square(5)` 的 `side` 赋值 `2` 应将 `width`、`height` 和 `side` 都设置为 `2`。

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

`Square` 应继承 `Rectangle` 的 `area`、`perimeter`、`diagonal`、`picture` 和 `amount_inside`。

```js
({ test: () => runPython(`
for name in ['area', 'perimeter', 'diagonal', 'picture', 'amount_inside']:
    assert name not in Square.__dict__
    assert getattr(Square, name) is getattr(Rectangle, name)
`) });
```

将 `Square(5).side` 设置为 `2` 后，其面积应为 `4`，周长为 `8`，对角线为 `2.8284271247461903`，图形为 `**\n**\n`。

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

用非整数值实例化 `Rectangle` 或 `Square` 应抛出带消息 `Dimension must be an integer.` 的 `TypeError`。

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

给 `width`、`height` 或 `side` 赋非整数值应抛出带消息 `Dimension must be an integer.` 的 `TypeError`，且维度保持不变。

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

用小于或等于零的值实例化 `Rectangle` 或 `Square` 应抛出带消息 `Dimension must be positive.` 的 `ValueError`。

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

给 `width`、`height` 或 `side` 赋小于或等于零的值应抛出带消息 `Dimension must be positive.` 的 `ValueError`，且维度保持不变。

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

`str(Rectangle(5, 10))` 应返回字符串 `Rectangle(width=5, height=10)`，`str(Square(9))` 应返回字符串 `Square(side=9)`。

```js
({ test: () => runPython(`
assert str(Rectangle(5, 10)) == 'Rectangle(width=5, height=10)'
assert str(Square(9)) == 'Square(side=9)'
`) });
```

维度更新后，`str` 应返回宽为 `7` 高为 `2` 的矩形字符串 `Rectangle(width=7, height=2)`，以及边长为 `4` 的正方形字符串 `Square(side=4)`。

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

`repr(Rectangle(5, 10))` 应返回字符串 `Rectangle(5, 10)`，`repr(Square(9))` 应返回 `Square(9)`。

```js
({ test: () => runPython(`
assert repr(Rectangle(5, 10)) == 'Rectangle(5, 10)'
assert repr(Square(9)) == 'Square(9)'
`) });
```

维度更新后，`repr` 应返回宽为 `7` 高为 `2` 的矩形字符串 `Rectangle(7, 2)`，以及边长为 `4` 的正方形字符串 `Square(4)`。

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
