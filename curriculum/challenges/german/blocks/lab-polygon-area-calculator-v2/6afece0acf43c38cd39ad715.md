---
id: 6afece0acf43c38cd39ad715
title: Einen Flächenrechner für Polygone erstellen
challengeType: 27
dashedName: build-a-polygon-area-calculator
saveSubmissionToDB: true
---

# --description--

In diesem Labor verwenden Sie objektorientierte Programmierung, um eine `Rectangle`-Klasse und eine `Square`-Klasse zu erstellen. Die `Square`-Klasse sollte eine Unterklasse von `Rectangle` sein und deren Methoden und Attribute erben.

**Ziel:** Erfüllen Sie die untenstehenden User Stories und bestehen Sie alle Tests, um das Labor abzuschließen.

**User Stories:**

1. Sie sollten eine `Rectangle`-Klasse erstellen.

2. Wenn ein `Rectangle`-Objekt erstellt wird, sollte es mit den Eigenschaften `width` und `height` initialisiert werden, die durch die Attribute `_width` und `_height` unterstützt werden. Definieren Sie Getter mit `@property` und Setter mit `@width.setter` und `@height.setter`. Initialisieren Sie die Dimensionen über diese Setter. Die Klasse sollte die folgenden Eigenschaften und eine Methode enthalten:

    - `width`: Ruft die Breite des Rechtecks ab oder setzt sie.
    - `height`: Ruft die Höhe des Rechtecks ab oder setzt sie.
    - `area`: Eine schreibgeschützte Eigenschaft, definiert mit `@property`, die die Fläche zurückgibt (\\( \text{width} \times \text{height} \\)).
    - `perimeter`: Eine schreibgeschützte Eigenschaft, definiert mit `@property`, die den Umfang zurückgibt \\( 2(\text{width} + \text{height}) \\).
    - `diagonal`: Eine schreibgeschützte Eigenschaft, definiert mit `@property`, die die Diagonale zurückgibt \\( \sqrt{\text{width}^2 + \text{height}^2} \\).
    - `picture`: Eine schreibgeschützte Eigenschaft, definiert mit `@property`, die einen String zurückgibt, der die Form mit Linien aus `*` darstellt. Die Anzahl der Linien entspricht der Höhe, und die Anzahl der `*` in jeder Linie entspricht der Breite. Am Ende jeder Linie steht ein Zeilenumbruch (`\n`). Wenn die Breite oder Höhe größer als `50` ist, soll der String `Too big for picture.` zurückgegeben werden.
    - `amount_inside`: Eine Methode, die eine andere Form (Quadrat oder Rechteck) als Argument nimmt. Gibt zurück, wie oft die übergebene Form ohne Drehung in die Form passt. Zum Beispiel könnten zwei Quadrate mit Seitenlänge `4` in ein Rechteck mit Breite `4` und Höhe `8` passen.

3. Wenn eine Instanz einer `Rectangle` als String dargestellt wird, sollte sie so aussehen: `Rectangle(width=5, height=10)`.

4. Sie sollten eine `Square`-Klasse erstellen, die von `Rectangle` erbt.
5. Wenn ein `Square`-Objekt erstellt wird, sollte es mit einer einzigen Seitenlänge initialisiert werden. Die `__init__`-Methode sollte `super().__init__(side, side)` aufrufen, um beide Dimensionen über die `Rectangle`-Klasse zu initialisieren.
6. Die `Square`-Klasse sollte die folgenden Eigenschaften mit Gettern und Settern enthalten. Die Getter für `width` und `height` können von `Rectangle` wiederverwendet oder in `Square` definiert werden:

    - `width`: Gibt die Breite zurück. Sein Setter sollte den Setter der `Rectangle`-Klasse überschreiben und sowohl Breite als auch Höhe auf die Seitenlänge setzen.
    - `height`: Gibt die Höhe zurück. Sein Setter sollte den Setter der `Rectangle`-Klasse überschreiben und sowohl Breite als auch Höhe auf die Seitenlänge setzen.
    - `side`: Gibt die aktuelle Seitenlänge zurück. Sein Setter setzt Höhe und Breite des Quadrats auf die Seitenlänge. Definieren Sie diese mit `@property` und `@side.setter`.

7. Die `Square`-Klasse sollte die Berechnungseigenschaften und die Methode `amount_inside` der `Rectangle`-Klasse erben.
8. Wenn eine Instanz von `Square` als String dargestellt wird, sollte sie so aussehen: `Square(side=9)`.

9. Die Dimensionen müssen positive ganze Zahlen sein. Wenden Sie diese Regeln bei der Konstruktion und bei Zuweisungen an `width`, `height` oder `side` an:

    - Für Werte, die keine ganzen Zahlen sind, einschließlich Booleans, werfen Sie einen `TypeError` mit der Meldung `Dimension must be an integer.`
    - Für ganze Zahlen kleiner oder gleich null werfen Sie einen `ValueError` mit der Meldung `Dimension must be positive.`
    - Wenn ein Update abgelehnt wird, bleiben beide bestehenden Dimensionen unverändert.

10. Beide Klassen sollten `__repr__`-Methoden definieren, die Konstruktor-ähnliche Darstellungen mit den aktuellen Dimensionen zurückgeben. Zum Beispiel sollte `repr(Rectangle(5, 10))` `Rectangle(5, 10)` zurückgeben und `repr(Square(9))` `Square(9)`.

## Anwendungsbeispiel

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

Dieser Code sollte ausgeben:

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

Sie sollten eine `Rectangle`-Klasse definieren.

```js
({ test: () => runPython(`
assert _Node(_code).has_class("Rectangle")
`) });
```

`Rectangle.width` sollte einen Getter haben, der mit `@property` dekoriert ist, und einen Setter, der mit `@width.setter` dekoriert ist.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("width")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("width.setter") for method in methods)
assert isinstance(Rectangle.width, property)
assert Rectangle.width.fget is not None and Rectangle.width.fset is not None
`) });
```

`Rectangle.height` sollte einen Getter haben, der mit `@property` dekoriert ist, und einen Setter, der mit `@height.setter` dekoriert ist.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("height")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("height.setter") for method in methods)
assert isinstance(Rectangle.height, property)
assert Rectangle.height.fget is not None and Rectangle.height.fset is not None
`) });
```

`Rectangle(3, 6)` sollte `width` und `_width` auf `3` und `height` und `_height` auf `6` initialisieren.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
assert (rect.width, rect.height, rect._width, rect._height) == (3, 6, 3, 6)
other = Rectangle(7, 2)
assert (other.width, other.height) == (7, 2)
assert (rect.width, rect.height) == (3, 6)
`) });
```

Der Konstruktor von `Rectangle` sollte seine Dimensionen über die Property-Setter initialisieren.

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

Das Zuweisen von `8` an die `width` von `Rectangle(3, 6)` sollte `width` und `_width` aktualisieren, ohne die andere Dimension zu ändern.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.width = 8
assert (rect.width, rect.height, rect._width, rect._height) == (8, 6, 8, 6)
`) });
```

Das Zuweisen von `8` an die `height` von `Rectangle(3, 6)` sollte `height` und `_height` aktualisieren, ohne die andere Dimension zu ändern.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.height = 8
assert (rect.width, rect.height, rect._width, rect._height) == (3, 8, 3, 8)
`) });
```

`Rectangle(3, 6).area` sollte `18` zurückgeben und spätere Dimensionsänderungen widerspiegeln.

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

`Rectangle(3, 6).perimeter` sollte `18` zurückgeben und spätere Dimensionsänderungen widerspiegeln.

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

`Rectangle(3, 6).diagonal` sollte `6.708203932499369` zurückgeben und spätere Dimensionsänderungen widerspiegeln.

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

`Rectangle.area` sollte eine schreibgeschützte Eigenschaft sein, definiert mit `@property`.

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

`Rectangle.perimeter` sollte eine schreibgeschützte Eigenschaft sein, definiert mit `@property`.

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

`Rectangle.diagonal` sollte eine schreibgeschützte Eigenschaft sein, definiert mit `@property`.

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

`Rectangle.picture` sollte eine schreibgeschützte Eigenschaft sein, definiert mit `@property`.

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

`Rectangle(3, 2).picture` sollte den String `***\n***\n` zurückgeben.

```js
({ test: () => runPython(`
assert Rectangle(3, 2).picture == '***\\n***\\n'
for width, height in [(1, 4), (50, 1), (1, 50), (50, 50)]:
    assert Rectangle(width, height).picture == ('*' * width + '\\n') * height
`) });
```

`Rectangle(51, 1).picture` und `Rectangle(1, 51).picture` sollten den String `Too big for picture.` zurückgeben.

```js
({ test: () => runPython(`
for width, height in [(51, 1), (1, 51), (60, 70)]:
    assert Rectangle(width, height).picture == 'Too big for picture.'
`) });
```

`Rectangle(15, 10).amount_inside(Square(5))` sollte `6` zurückgeben, ohne eine der Formen zu drehen.

```js
({ test: () => runPython(`
assert Rectangle(15, 10).amount_inside(Square(5)) == 6
`) });
```

`Rectangle(4, 8).amount_inside(Rectangle(3, 6))` sollte `1` zurückgeben, ohne eine der Formen zu drehen.

```js
({ test: () => runPython(`
assert Rectangle(4, 8).amount_inside(Rectangle(3, 6)) == 1
`) });
```

`Rectangle(2, 3).amount_inside(Rectangle(3, 6))` sollte `0` zurückgeben, ohne eine der Formen zu drehen.

```js
({ test: () => runPython(`
assert Rectangle(2, 3).amount_inside(Rectangle(3, 6)) == 0
`) });
```

`Rectangle(3, 8).amount_inside(Rectangle(4, 2))` sollte `0` zurückgeben, ohne eine der Formen zu drehen.

```js
({ test: () => runPython(`
assert Rectangle(3, 8).amount_inside(Rectangle(4, 2)) == 0
`) });
```

`Square(8).amount_inside(Rectangle(3, 2))` sollte `8` zurückgeben, ohne eine der Formen zu drehen.

```js
({ test: () => runPython(`
assert Square(8).amount_inside(Rectangle(3, 2)) == 8
`) });
```

`Square` sollte von `Rectangle` erben.

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Square").inherits_from("Rectangle")
assert issubclass(Square, Rectangle)
`) });
```

`Square(5)` sollte `super().__init__(5, 5)` aufrufen, um beide Dimensionen zu initialisieren.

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

`Square.side` sollte einen Getter haben, der mit `@property` dekoriert ist, und einen Setter, der mit `@side.setter` dekoriert ist.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Square").find_functions("side")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("side.setter") for method in methods)
`) });
```

Das Zuweisen von `2` an `width` bei `Square(5)` sollte `width`, `height` und `side` auf `2` setzen.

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

Das Zuweisen von `2` an `height` bei `Square(5)` sollte `width`, `height` und `side` auf `2` setzen.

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

Das Zuweisen von `2` an `side` bei `Square(5)` sollte `width`, `height` und `side` auf `2` setzen.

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

`Square` sollte `area`, `perimeter`, `diagonal`, `picture` und `amount_inside` von `Rectangle` erben.

```js
({ test: () => runPython(`
for name in ['area', 'perimeter', 'diagonal', 'picture', 'amount_inside']:
    assert name not in Square.__dict__
    assert getattr(Square, name) is getattr(Rectangle, name)
`) });
```

Nachdem `Square(5).side` auf `2` gesetzt wurde, sollten Fläche `4`, Umfang `8`, Diagonale `2.8284271247461903` und Bild `**\n**\n` sein.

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

Das Instanziieren von `Rectangle` oder `Square` mit nicht-ganzzahligen Werten sollte einen `TypeError` mit der Meldung `Dimension must be an integer.` auslösen.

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

Das Zuweisen von nicht-ganzzahligen Werten an `width`, `height` oder `side` sollte einen `TypeError` mit der Meldung `Dimension must be an integer.` auslösen und die Dimensionen unverändert lassen.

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

Das Instanziieren von `Rectangle` oder `Square` mit Werten kleiner oder gleich null sollte einen `ValueError` mit der Meldung `Dimension must be positive.` auslösen.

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

Das Zuweisen von Werten kleiner oder gleich null an `width`, `height` oder `side` sollte einen `ValueError` mit der Meldung `Dimension must be positive.` auslösen und die Dimensionen unverändert lassen.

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

`str(Rectangle(5, 10))` sollte den String `Rectangle(width=5, height=10)` zurückgeben, und `str(Square(9))` sollte den String `Square(side=9)` zurückgeben.

```js
({ test: () => runPython(`
assert str(Rectangle(5, 10)) == 'Rectangle(width=5, height=10)'
assert str(Square(9)) == 'Square(side=9)'
`) });
```

Nach Dimensionsänderungen sollte `str` den String `Rectangle(width=7, height=2)` für ein Rechteck mit Breite `7` und Höhe `2` zurückgeben und `Square(side=4)` für ein Quadrat mit Seite `4`.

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

`repr(Rectangle(5, 10))` sollte den String `Rectangle(5, 10)` zurückgeben, und `repr(Square(9))` sollte `Square(9)` zurückgeben.

```js
({ test: () => runPython(`
assert repr(Rectangle(5, 10)) == 'Rectangle(5, 10)'
assert repr(Square(9)) == 'Square(9)'
`) });
```

Nach Dimensionsänderungen sollte `repr` den String `Rectangle(7, 2)` für ein Rechteck mit Breite `7` und Höhe `2` zurückgeben und `Square(4)` für ein Quadrat mit Seite `4`.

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
