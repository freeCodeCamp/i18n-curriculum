---
id: 6afece0acf43c38cd39ad715
title: Створіть калькулятор площі багатокутника
challengeType: 27
dashedName: build-a-polygon-area-calculator
saveSubmissionToDB: true
---

# --description--

У цій лабораторній роботі ви використаєте об’єктно-орієнтоване програмування, щоб створити клас `Rectangle` і клас `Square`. Клас `Square` має бути підкласом `Rectangle` і наслідувати його методи та атрибути.

**Мета:** Виконайте наведені нижче історії користувача та пройдіть усі тести, щоб завершити лабораторну роботу.

**Історія користувача:**

1. Ви повинні створити клас `Rectangle`.

2. Коли створюється об’єкт `Rectangle`, він має ініціалізуватися властивостями `width` і `height`, які підтримуються атрибутами `_width` і `_height`. Визначте геттери за допомогою `@property` і сеттери за допомогою `@width.setter` та `@height.setter`. Ініціалізуйте розміри через ці сеттери. Клас має містити такі властивості та метод:

    - `width`: Отримує або призначає ширину прямокутника.
    - `height`: Отримує або призначає висоту прямокутника.
    - `area`: Лише для читання властивість, визначена за допомогою `@property`, яка повертає площу (\\( \text{width} \times \text{height} \\)).
    - `perimeter`: Лише для читання властивість, визначена за допомогою `@property`, яка повертає периметр \\( 2(\text{width} + \text{height}) \\).
    - `diagonal`: Лише для читання властивість, визначена за допомогою `@property`, яка повертає діагональ \\( \sqrt{\text{width}^2 + \text{height}^2} \\).
    - `picture`: Лише для читання властивість, визначена за допомогою `@property`, яка повертає рядок, що представляє форму за допомогою рядків із `*`. Кількість рядків має дорівнювати висоті, а кількість `*` у кожному рядку — ширині. Кожен рядок має закінчуватися новим рядком (`\n`). Якщо ширина або висота більші за `50`, має повертатися рядок: `Too big for picture.`
    - `amount_inside`: Метод, який приймає іншу форму (квадрат або прямокутник) як аргумент. Повертає кількість разів, скільки передана форма може поміститися всередині цієї форми (без поворотів). Наприклад, два квадрати зі сторонами `4` можуть поміститися всередині прямокутника з шириною `4` і висотою `8`.

3. Якщо екземпляр `Rectangle` представлений у вигляді рядка, він має виглядати так: `Rectangle(width=5, height=10)`.

4. Ви маєте створити клас `Square`, який є підкласом `Rectangle`.
5. Коли створюється об’єкт `Square`, він має ініціалізуватися одним довжиною сторони. Метод `__init__` має викликати `super().__init__(side, side)`, щоб ініціалізувати обидва розміри через клас `Rectangle`.
6. Клас `Square` має містити такі властивості з геттерами та сеттерами. Геттери `width` і `height` можуть бути повторно використані з `Rectangle` або визначені в `Square`:

    - `width`: Повертає ширину. Його сеттер має заміщати сеттер з класу `Rectangle` і встановлювати як ширину, так і висоту рівними довжині сторони.
    - `height`: Повертає висоту. Його сеттер має заміщати сеттер з класу `Rectangle` і встановлювати як ширину, так і висоту рівними довжині сторони.
    - `side`: Повертає поточну довжину сторони. Його сеттер встановлює висоту і ширину квадрата рівними довжині сторони. Визначте їх за допомогою `@property` і `@side.setter`.

7. Клас `Square` має наслідувати властивості обчислень класу `Rectangle` та метод `amount_inside`.
8. Якщо екземпляр `Square` представлений у вигляді рядка, він має виглядати так: `Square(side=9)`.

9. Розміри мають бути натуральними числами. Застосовуйте ці правила під час створення та присвоєння значень `width`, `height` або `side`:

    - Для значень, які не є цілими числами, включно з булевими, викликайте `TypeError` із повідомленням `Dimension must be an integer.`
    - Для цілих чисел, менших або рівних нулю, викликайте `ValueError` із повідомленням `Dimension must be positive.`
    - Якщо оновлення відхиляється, залишайте обидва існуючі розміри без змін.

10. Обидва класи мають визначати методи `__repr__`, які повертають представлення у стилі конструктора з поточними розмірами. Наприклад, `repr(Rectangle(5, 10))` має повертати `Rectangle(5, 10)`, а `repr(Square(9))` — `Square(9)`.

## Приклад використання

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

Цей код має вивести:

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

Ви маєте визначити клас `Rectangle`.

```js
({ test: () => runPython(`
assert _Node(_code).has_class("Rectangle")
`) });
```

`Rectangle.width` має мати геттер, декорований `@property`, і сеттер, декорований `@width.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("width")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("width.setter") for method in methods)
assert isinstance(Rectangle.width, property)
assert Rectangle.width.fget is not None and Rectangle.width.fset is not None
`) });
```

`Rectangle.height` має мати геттер, декорований `@property`, і сеттер, декорований `@height.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("height")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("height.setter") for method in methods)
assert isinstance(Rectangle.height, property)
assert Rectangle.height.fget is not None and Rectangle.height.fset is not None
`) });
```

`Rectangle(3, 6)` має ініціалізувати `width` і `_width` значенням `3`, а `height` і `_height` — значенням `6`.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
assert (rect.width, rect.height, rect._width, rect._height) == (3, 6, 3, 6)
other = Rectangle(7, 2)
assert (other.width, other.height) == (7, 2)
assert (rect.width, rect.height) == (3, 6)
`) });
```

Конструктор `Rectangle` має ініціалізувати свої розміри через сеттери властивостей.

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

Присвоєння `8` властивості `width` у `Rectangle(3, 6)` має оновити `width` і `_width`, не змінюючи іншого розміру.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.width = 8
assert (rect.width, rect.height, rect._width, rect._height) == (8, 6, 8, 6)
`) });
```

Присвоєння `8` властивості `height` у `Rectangle(3, 6)` має оновити `height` і `_height`, не змінюючи іншого розміру.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.height = 8
assert (rect.width, rect.height, rect._width, rect._height) == (3, 8, 3, 8)
`) });
```

`Rectangle(3, 6).area` має повертати `18` і відображати пізніші зміни розмірів.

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

`Rectangle(3, 6).perimeter` має повертати `18` і відображати пізніші зміни розмірів.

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

`Rectangle(3, 6).diagonal` має повертати `6.708203932499369` і відображати пізніші зміни розмірів.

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

`Rectangle.area` має бути властивістю лише для читання, визначеною за допомогою `@property`.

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

`Rectangle.perimeter` має бути властивістю лише для читання, визначеною за допомогою `@property`.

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

`Rectangle.diagonal` має бути властивістю лише для читання, визначеною за допомогою `@property`.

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

`Rectangle.picture` має бути властивістю лише для читання, визначеною за допомогою `@property`.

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

`Rectangle(3, 2).picture` має повертати рядок `***\n***\n`.

```js
({ test: () => runPython(`
assert Rectangle(3, 2).picture == '***\\n***\\n'
for width, height in [(1, 4), (50, 1), (1, 50), (50, 50)]:
    assert Rectangle(width, height).picture == ('*' * width + '\\n') * height
`) });
```

`Rectangle(51, 1).picture` і `Rectangle(1, 51).picture` мають повертати рядок `Too big for picture.`

```js
({ test: () => runPython(`
for width, height in [(51, 1), (1, 51), (60, 70)]:
    assert Rectangle(width, height).picture == 'Too big for picture.'
`) });
```

`Rectangle(15, 10).amount_inside(Square(5))` має повертати `6` без повороту жодної з форм.

```js
({ test: () => runPython(`
assert Rectangle(15, 10).amount_inside(Square(5)) == 6
`) });
```

`Rectangle(4, 8).amount_inside(Rectangle(3, 6))` має повертати `1` без повороту жодної з форм.

```js
({ test: () => runPython(`
assert Rectangle(4, 8).amount_inside(Rectangle(3, 6)) == 1
`) });
```

`Rectangle(2, 3).amount_inside(Rectangle(3, 6))` має повертати `0` без повороту жодної з форм.

```js
({ test: () => runPython(`
assert Rectangle(2, 3).amount_inside(Rectangle(3, 6)) == 0
`) });
```

`Rectangle(3, 8).amount_inside(Rectangle(4, 2))` має повертати `0` без повороту жодної з форм.

```js
({ test: () => runPython(`
assert Rectangle(3, 8).amount_inside(Rectangle(4, 2)) == 0
`) });
```

`Square(8).amount_inside(Rectangle(3, 2))` має повертати `8` без повороту жодної з форм.

```js
({ test: () => runPython(`
assert Square(8).amount_inside(Rectangle(3, 2)) == 8
`) });
```

`Square` має наслідувати від `Rectangle`.

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Square").inherits_from("Rectangle")
assert issubclass(Square, Rectangle)
`) });
```

`Square(5)` має викликати `super().__init__(5, 5)`, щоб ініціалізувати обидва розміри.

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

`Square.side` має мати геттер, декорований `@property`, і сеттер, декорований `@side.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Square").find_functions("side")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("side.setter") for method in methods)
`) });
```

Присвоєння `2` властивості `width` у `Square(5)` має встановити `width`, `height` і `side` рівними `2`.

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

Присвоєння `2` властивості `height` у `Square(5)` має встановити `width`, `height` і `side` рівними `2`.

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

Присвоєння `2` властивості `side` у `Square(5)` має встановити `width`, `height` і `side` рівними `2`.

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

`Square` має наслідувати `area`, `perimeter`, `diagonal`, `picture` і `amount_inside` від `Rectangle`.

```js
({ test: () => runPython(`
for name in ['area', 'perimeter', 'diagonal', 'picture', 'amount_inside']:
    assert name not in Square.__dict__
    assert getattr(Square, name) is getattr(Rectangle, name)
`) });
```

Після встановлення `Square(5).side` у значення `2`, його область має бути `4`, периметр — `8`, діагональ — `2.8284271247461903`, а зображення — `**\n**\n`.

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

Створення екземпляра `Rectangle` або `Square` з нецілими значеннями має викликати `TypeError` з повідомленням `Dimension must be an integer.`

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

Присвоєння нецілих значень властивостям `width`, `height` або `side` має викликати `TypeError` з повідомленням `Dimension must be an integer.` і залишати розміри без змін.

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

Створення екземпляра `Rectangle` або `Square` зі значеннями, меншими або рівними нулю, має викликати `ValueError` з повідомленням `Dimension must be positive.`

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

Присвоєння значень, менших або рівних нулю, властивостям `width`, `height` або `side` має викликати `ValueError` з повідомленням `Dimension must be positive.` і залишати розміри без змін.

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

`str(Rectangle(5, 10))` має повертати рядок `Rectangle(width=5, height=10)`, а `str(Square(9))` — рядок `Square(side=9)`.

```js
({ test: () => runPython(`
assert str(Rectangle(5, 10)) == 'Rectangle(width=5, height=10)'
assert str(Square(9)) == 'Square(side=9)'
`) });
```

Після оновлення розмірів `str` має повертати рядок `Rectangle(width=7, height=2)` для прямокутника з шириною `7` і висотою `2`, а для квадрата зі стороною `4` — `Square(side=4)`.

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

`repr(Rectangle(5, 10))` має повертати рядок `Rectangle(5, 10)`, а `repr(Square(9))` — `Square(9)`.

```js
({ test: () => runPython(`
assert repr(Rectangle(5, 10)) == 'Rectangle(5, 10)'
assert repr(Square(9)) == 'Square(9)'
`) });
```

Після оновлення розмірів `repr` має повертати рядок `Rectangle(7, 2)` для прямокутника з шириною `7` і висотою `2`, а для квадрата зі стороною `4` — `Square(4)`.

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
