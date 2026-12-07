---
id: 6afece0acf43c38cd39ad715
title: 多角形の面積計算機を作成する
challengeType: 27
dashedName: build-a-polygon-area-calculator
saveSubmissionToDB: true
---

# --description--

このラボでは、オブジェクト指向プログラミングを使って `Rectangle` クラスと `Square` クラスを作成します。`Square` クラスは `Rectangle` のサブクラスであり、そのメソッドと属性を継承します。

**目的：** 以下のユーザーストーリーを満たし、すべてのテストに合格してラボを完了してください。

**ユーザーストーリー：**

1. `Rectangle`クラスを作成してください。

2. `Rectangle` オブジェクトが作成されるとき、`width` と `height` のプロパティで初期化され、それぞれ `_width` と `_height` の属性で裏付けられます。`@property` を使ってゲッターを定義し、`@width.setter` と `@height.setter` を使ってセッターを定義してください。これらのセッターを通じて寸法を初期化します。クラスには以下のプロパティとメソッドを含めてください：

    - `width`: 長方形の幅を取得または設定します。
    - `height`: 長方形の高さを取得または設定します。
    - `area`: `@property` を使って定義された読み取り専用のプロパティで、面積（\\( \text{width} \times \text{height} \\)）を返します。
    - `perimeter`: `@property` を使って定義された読み取り専用のプロパティで、周囲長（\\( 2(\text{width} + \text{height}) \\)）を返します。
    - `diagonal`: `@property` を使って定義された読み取り専用のプロパティで、対角線の長さ（\\( \sqrt{\text{width}^2 + \text{height}^2} \\)）を返します。
    - `picture`: `@property` を使って定義された読み取り専用のプロパティで、`*` の行で形状を表す文字列を返します。行数は高さと同じで、各行の `*` の数は幅と同じです。各行の末尾には改行（`\n`）があります。幅または高さが `50` を超える場合は、文字列 `Too big for picture.` を返します。
    - `amount_inside`: もう一つの形（正方形または長方形）を引数に取るメソッドです。回転なしで渡された形が何回その形の中に収まるかを返します。例えば、辺の長さが `4` の正方形が2つ、幅が `4` で高さが `8` の長方形の中に収まります。

3. `Rectangle`のインスタンスが文字列として表される場合、次のように表示される必要があります: `Rectangle(width=5, height=10)`。

4. `Rectangle` を継承する `Square` クラスを作成してください。
5. `Square` オブジェクトが作成されるとき、1つの辺の長さで初期化されます。`__init__` メソッドは `super().__init__(side, side)` を呼び出して、`Rectangle` クラスを通じて両方の寸法を初期化します。
6. `Square` クラスには以下のゲッターとセッターを持つプロパティを含めてください。`width` と `height` のゲッターは `Rectangle` から再利用するか、`Square` で定義してもかまいません：

    - `width`: 幅を返します。そのセッターは `Rectangle` クラスのセッターをオーバーライドし、幅と高さの両方を辺の長さに設定します。
    - `height`: 高さを返します。そのセッターは `Rectangle` クラスのセッターをオーバーライドし、幅と高さの両方を辺の長さに設定します。
    - `side`: 現在の辺の長さを返します。そのセッターは正方形の高さと幅を辺の長さと等しく設定します。これらは `@property` と `@side.setter` を使って定義してください。

7. `Square` クラスは `Rectangle` クラスの計算用プロパティと `amount_inside` メソッドを継承します。
8. `Square` のインスタンスが文字列として表される場合、`Square(side=9)` のように見えるべきです。

9. 寸法は正の整数でなければなりません。`width`、`height`、または `side` の構築時および代入時に以下のルールを適用してください：

    - ブール値を含む整数でない値の場合、`Dimension must be an integer.` というメッセージの `TypeError` を発生させてください。
    - 0以下の整数の場合、`Dimension must be positive.` というメッセージの `ValueError` を発生させてください。
    - 更新が拒否された場合、既存の両方の寸法は変更しないでください。

10. 両クラスは現在の寸法を使ったコンストラクタ形式の表現を返す `__repr__` メソッドを定義してください。例えば、`repr(Rectangle(5, 10))` は `Rectangle(5, 10)` を返し、`repr(Square(9))` は `Square(9)` を返します。

## 使用例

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

そのコードは次のように出力されます:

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

`Rectangle` クラスを定義してください。

```js
({ test: () => runPython(`
assert _Node(_code).has_class("Rectangle")
`) });
```

`Rectangle.width` は `@property` で装飾されたゲッターと `@width.setter` で装飾されたセッターを持つべきです。

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("width")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("width.setter") for method in methods)
assert isinstance(Rectangle.width, property)
assert Rectangle.width.fget is not None and Rectangle.width.fset is not None
`) });
```

`Rectangle.height` は `@property` で装飾されたゲッターと `@height.setter` で装飾されたセッターを持つべきです。

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("height")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("height.setter") for method in methods)
assert isinstance(Rectangle.height, property)
assert Rectangle.height.fget is not None and Rectangle.height.fset is not None
`) });
```

`Rectangle(3, 6)` は `width` と `_width` を `3` に、`height` と `_height` を `6` に初期化するべきです。

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
assert (rect.width, rect.height, rect._width, rect._height) == (3, 6, 3, 6)
other = Rectangle(7, 2)
assert (other.width, other.height) == (7, 2)
assert (rect.width, rect.height) == (3, 6)
`) });
```

`Rectangle` のコンストラクタはプロパティのセッターを通じて寸法を初期化するべきです。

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

`Rectangle(3, 6)` の `width` に `8` を代入すると、他の寸法を変えずに `width` と `_width` が更新されるべきです。

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.width = 8
assert (rect.width, rect.height, rect._width, rect._height) == (8, 6, 8, 6)
`) });
```

`Rectangle(3, 6)` の `height` に `8` を代入すると、他の寸法を変えずに `height` と `_height` が更新されるべきです。

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.height = 8
assert (rect.width, rect.height, rect._width, rect._height) == (3, 8, 3, 8)
`) });
```

`Rectangle(3, 6).area` は `18` を返し、その後の寸法変更を反映するべきです。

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

`Rectangle(3, 6).perimeter` は `18` を返し、その後の寸法変更を反映するべきです。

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

`Rectangle(3, 6).diagonal` は `6.708203932499369` を返し、その後の寸法変更を反映するべきです。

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

`Rectangle.area` は `@property` を使って定義された読み取り専用のプロパティであるべきです。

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

`Rectangle.perimeter` は `@property` を使って定義された読み取り専用のプロパティであるべきです。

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

`Rectangle.diagonal` は `@property` を使って定義された読み取り専用のプロパティであるべきです。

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

`Rectangle.picture` は `@property` を使って定義された読み取り専用のプロパティであるべきです。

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

`Rectangle(3, 2).picture` は文字列 `***\n***\n` を返すべきです。

```js
({ test: () => runPython(`
assert Rectangle(3, 2).picture == '***\\n***\\n'
for width, height in [(1, 4), (50, 1), (1, 50), (50, 50)]:
    assert Rectangle(width, height).picture == ('*' * width + '\\n') * height
`) });
```

`Rectangle(51, 1).picture` と `Rectangle(1, 51).picture` は文字列 `Too big for picture.` を返すべきです。

```js
({ test: () => runPython(`
for width, height in [(51, 1), (1, 51), (60, 70)]:
    assert Rectangle(width, height).picture == 'Too big for picture.'
`) });
```

`Rectangle(15, 10).amount_inside(Square(5))` は回転なしで `6` を返すべきです。

```js
({ test: () => runPython(`
assert Rectangle(15, 10).amount_inside(Square(5)) == 6
`) });
```

`Rectangle(4, 8).amount_inside(Rectangle(3, 6))` は回転なしで `1` を返すべきです。

```js
({ test: () => runPython(`
assert Rectangle(4, 8).amount_inside(Rectangle(3, 6)) == 1
`) });
```

`Rectangle(2, 3).amount_inside(Rectangle(3, 6))` は回転なしで `0` を返すべきです。

```js
({ test: () => runPython(`
assert Rectangle(2, 3).amount_inside(Rectangle(3, 6)) == 0
`) });
```

`Rectangle(3, 8).amount_inside(Rectangle(4, 2))` は回転なしで `0` を返すべきです。

```js
({ test: () => runPython(`
assert Rectangle(3, 8).amount_inside(Rectangle(4, 2)) == 0
`) });
```

`Square(8).amount_inside(Rectangle(3, 2))` は回転なしで `8` を返すべきです。

```js
({ test: () => runPython(`
assert Square(8).amount_inside(Rectangle(3, 2)) == 8
`) });
```

`Square` は `Rectangle` を継承するべきです。

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Square").inherits_from("Rectangle")
assert issubclass(Square, Rectangle)
`) });
```

`Square(5)` は `super().__init__(5, 5)` を呼び出して両方の寸法を初期化するべきです。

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

`Square.side` は `@property` で装飾されたゲッターと `@side.setter` で装飾されたセッターを持つべきです。

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Square").find_functions("side")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("side.setter") for method in methods)
`) });
```

`Square(5)` の `width` に `2` を代入すると、`width`、`height`、`side` がすべて `2` に設定されるべきです。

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

`Square(5)` の `height` に `2` を代入すると、`width`、`height`、`side` がすべて `2` に設定されるべきです。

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

`Square(5)` の `side` に `2` を代入すると、`width`、`height`、`side` がすべて `2` に設定されるべきです。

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

`Square` は `Rectangle` から `area`、`perimeter`、`diagonal`、`picture`、および `amount_inside` を継承するべきです。

```js
({ test: () => runPython(`
for name in ['area', 'perimeter', 'diagonal', 'picture', 'amount_inside']:
    assert name not in Square.__dict__
    assert getattr(Square, name) is getattr(Rectangle, name)
`) });
```

`Square(5).side` を `2` に設定した後、そのエリアは `4`、周囲は `8`、対角線は `2.8284271247461903`、そして図形は `**\n**\n` であるべきです。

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

`Rectangle` または `Square` を整数以外の値でインスタンス化すると、`Dimension must be an integer.` というメッセージの `TypeError` が発生するべきです。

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

`width`、`height`、または `side` に整数以外の値を代入すると、`Dimension must be an integer.` というメッセージの `TypeError` が発生し、寸法は変更されないべきです。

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

`Rectangle` または `Square` を 0 以下の値でインスタンス化すると、`Dimension must be positive.` というメッセージの `ValueError` が発生するべきです。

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

`width`、`height`、または `side` に 0 以下の値を代入すると、`Dimension must be positive.` というメッセージの `ValueError` が発生し、寸法は変更されないべきです。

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

`str(Rectangle(5, 10))` は文字列 `Rectangle(width=5, height=10)` を返し、`str(Square(9))` は文字列 `Square(side=9)` を返すべきです。

```js
({ test: () => runPython(`
assert str(Rectangle(5, 10)) == 'Rectangle(width=5, height=10)'
assert str(Square(9)) == 'Square(side=9)'
`) });
```

寸法が更新された後、`str` は幅が `7`、高さが `2` の長方形に対して `Rectangle(width=7, height=2)` を返し、辺が `4` の正方形に対して `Square(side=4)` を返すべきです。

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

`repr(Rectangle(5, 10))` は文字列 `Rectangle(5, 10)` を返し、`repr(Square(9))` は `Square(9)` を返すべきです。

```js
({ test: () => runPython(`
assert repr(Rectangle(5, 10)) == 'Rectangle(5, 10)'
assert repr(Square(9)) == 'Square(9)'
`) });
```

寸法が更新された後、`repr` は幅が `7`、高さが `2` の長方形に対して `Rectangle(7, 2)` を返し、辺が `4` の正方形に対して `Square(4)` を返すべきです。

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
