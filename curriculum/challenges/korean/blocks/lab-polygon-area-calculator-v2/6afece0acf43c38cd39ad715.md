---
id: 6afece0acf43c38cd39ad715
title: 다각형 넓이 계산기 만들기
challengeType: 27
dashedName: build-a-polygon-area-calculator
saveSubmissionToDB: true
---

# --description--

이 실습에서는 객체지향 프로그래밍을 사용해 `Rectangle` 클래스와 `Square` 클래스를 만드세요. `Square` 클래스는 `Rectangle`의 서브클래스여야 하며, 그 메서드와 속성을 상속받아야 합니다.

**목표:** 아래 사용자 스토리를 충족하고 모든 테스트를 통과하여 실습을 완료하세요.

**사용자 스토리:**

1. `Rectangle` 클래스를 만들어야 합니다.

2. `Rectangle` 객체가 생성될 때, `_width`와 `_height` 속성으로 지원되는 `width`와 `height` 속성으로 초기화되어야 합니다. `@property`를 사용해 getter를 정의하고, `@width.setter`와 `@height.setter`를 사용해 setter를 정의하세요. 이 setter들을 통해 크기를 초기화하세요. 클래스는 다음 속성과 메서드를 포함해야 합니다:

    - `width`: 사각형의 너비를 가져오거나 설정합니다.
    - `height`: 사각형의 높이를 가져오거나 설정합니다.
    - `area`: `@property`로 정의된 읽기 전용 속성으로, 넓이(\\( \text{width} \times \text{height} \\))를 반환합니다.
    - `perimeter`: `@property`로 정의된 읽기 전용 속성으로, 둘레 \\( 2(\text{width} + \text{height}) \\)를 반환합니다.
    - `diagonal`: `@property`로 정의된 읽기 전용 속성으로, 대각선 길이 \\( \sqrt{\text{width}^2 + \text{height}^2} \\)를 반환합니다.
    - `picture`: `@property`로 정의된 읽기 전용 속성으로, `*` 문자로 모양을 나타내는 문자열을 반환합니다. 줄 수는 높이와 같고, 각 줄의 `*` 개수는 너비와 같아야 합니다. 각 줄 끝에는 새 줄(`\n`)이 있어야 합니다. 너비나 높이가 `50`보다 크면 `Too big for picture.` 문자열을 반환해야 합니다.
    - `amount_inside`: 다른 도형(정사각형 또는 사각형)을 인수로 받는 메서드입니다. 회전 없이 전달된 도형이 현재 도형 안에 몇 번 들어갈 수 있는지 반환합니다. 예를 들어, 한 변이 `4`인 정사각형 두 개가 너비 `4` 높이 `8`인 사각형 안에 들어갈 수 있습니다.

3. `Rectangle` 인스턴스가 문자열로 표현되면 `Rectangle(width=5, height=10)`처럼 보여야 합니다.

4. `Rectangle`을 서브클래스로 하는 `Square` 클래스를 만드세요.
5. `Square` 객체가 생성될 때, 한 변의 길이로 초기화되어야 합니다. `__init__` 메서드는 `super().__init__(side, side)`를 호출해 `Rectangle` 클래스에서 두 차원을 초기화해야 합니다.
6. `Square` 클래스는 다음 속성들을 getter와 setter로 포함해야 합니다. `width`와 `height` getter는 `Rectangle`에서 재사용하거나 `Square`에서 정의할 수 있습니다:

    - `width`: 너비를 반환합니다. setter는 `Rectangle` 클래스의 setter를 재정의하여 너비와 높이를 모두 한 변의 길이로 설정해야 합니다.
    - `height`: 높이를 반환합니다. setter는 `Rectangle` 클래스의 setter를 재정의하여 너비와 높이를 모두 한 변의 길이로 설정해야 합니다.
    - `side`: 현재 한 변의 길이를 반환합니다. setter는 정사각형의 너비와 높이를 한 변의 길이와 같게 설정합니다. `@property`와 `@side.setter`를 사용해 정의하세요.

7. `Square` 클래스는 `Rectangle` 클래스의 계산 속성과 `amount_inside` 메서드를 상속받아야 합니다.
8. `Square` 인스턴스를 문자열로 나타내면 `Square(side=9)`처럼 보여야 합니다.

9. 크기는 양의 정수여야 합니다. 생성과 `width`, `height`, `side` 할당 시 다음 규칙을 적용하세요:

    - 불리언을 포함해 정수가 아닌 값에 대해선 `Dimension must be an integer.` 메시지와 함께 `TypeError`를 발생시키세요.
    - 0 이하의 정수에 대해선 `Dimension must be positive.` 메시지와 함께 `ValueError`를 발생시키세요.
    - 업데이트가 거부되면 기존 두 크기는 변경하지 마세요.

10. 두 클래스 모두 현재 크기를 사용해 생성자 스타일 표현을 반환하는 `__repr__` 메서드를 정의해야 합니다. 예를 들어, `repr(Rectangle(5, 10))`은 `Rectangle(5, 10)`을, `repr(Square(9))`는 `Square(9)`를 반환해야 합니다.

## 사용 예시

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

해당 코드는 다음을 출력해야 합니다:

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

`Rectangle` 클래스를 정의하세요.

```js
({ test: () => runPython(`
assert _Node(_code).has_class("Rectangle")
`) });
```

`Rectangle.width`는 `@property`로 장식된 getter와 `@width.setter`로 장식된 setter를 가져야 합니다.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("width")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("width.setter") for method in methods)
assert isinstance(Rectangle.width, property)
assert Rectangle.width.fget is not None and Rectangle.width.fset is not None
`) });
```

`Rectangle.height`는 `@property`로 장식된 getter와 `@height.setter`로 장식된 setter를 가져야 합니다.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("height")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("height.setter") for method in methods)
assert isinstance(Rectangle.height, property)
assert Rectangle.height.fget is not None and Rectangle.height.fset is not None
`) });
```

`Rectangle(3, 6)`은 `width`와 `_width`를 `3`으로, `height`와 `_height`를 `6`으로 초기화해야 합니다.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
assert (rect.width, rect.height, rect._width, rect._height) == (3, 6, 3, 6)
other = Rectangle(7, 2)
assert (other.width, other.height) == (7, 2)
assert (rect.width, rect.height) == (3, 6)
`) });
```

`Rectangle` 생성자는 속성 setter를 통해 크기를 초기화해야 합니다.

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

`Rectangle(3, 6)`의 `width`에 `8`을 할당하면 다른 크기는 변경하지 않고 `width`와 `_width`만 업데이트해야 합니다.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.width = 8
assert (rect.width, rect.height, rect._width, rect._height) == (8, 6, 8, 6)
`) });
```

`Rectangle(3, 6)`의 `height`에 `8`을 할당하면 다른 크기는 변경하지 않고 `height`와 `_height`만 업데이트해야 합니다.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.height = 8
assert (rect.width, rect.height, rect._width, rect._height) == (3, 8, 3, 8)
`) });
```

`Rectangle(3, 6).area`는 `18`을 반환하고 이후 크기 변경을 반영해야 합니다.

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

`Rectangle(3, 6).perimeter`는 `18`을 반환하고 이후 크기 변경을 반영해야 합니다.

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

`Rectangle(3, 6).diagonal`은 `6.708203932499369`를 반환하고 이후 크기 변경을 반영해야 합니다.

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

`Rectangle.area`는 `@property`로 정의된 읽기 전용 속성이어야 합니다.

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

`Rectangle.perimeter`는 `@property`로 정의된 읽기 전용 속성이어야 합니다.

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

`Rectangle.diagonal`는 `@property`로 정의된 읽기 전용 속성이어야 합니다.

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

`Rectangle.picture`는 `@property`로 정의된 읽기 전용 속성이어야 합니다.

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

`Rectangle(3, 2).picture`는 문자열 `***\n***\n`를 반환해야 합니다.

```js
({ test: () => runPython(`
assert Rectangle(3, 2).picture == '***\\n***\\n'
for width, height in [(1, 4), (50, 1), (1, 50), (50, 50)]:
    assert Rectangle(width, height).picture == ('*' * width + '\\n') * height
`) });
```

`Rectangle(51, 1).picture`와 `Rectangle(1, 51).picture`는 문자열 `Too big for picture.`를 반환해야 합니다.

```js
({ test: () => runPython(`
for width, height in [(51, 1), (1, 51), (60, 70)]:
    assert Rectangle(width, height).picture == 'Too big for picture.'
`) });
```

`Rectangle(15, 10).amount_inside(Square(5))`는 회전 없이 `6`을 반환해야 합니다.

```js
({ test: () => runPython(`
assert Rectangle(15, 10).amount_inside(Square(5)) == 6
`) });
```

`Rectangle(4, 8).amount_inside(Rectangle(3, 6))`는 회전 없이 `1`을 반환해야 합니다.

```js
({ test: () => runPython(`
assert Rectangle(4, 8).amount_inside(Rectangle(3, 6)) == 1
`) });
```

`Rectangle(2, 3).amount_inside(Rectangle(3, 6))`는 회전 없이 `0`을 반환해야 합니다.

```js
({ test: () => runPython(`
assert Rectangle(2, 3).amount_inside(Rectangle(3, 6)) == 0
`) });
```

`Rectangle(3, 8).amount_inside(Rectangle(4, 2))`는 회전 없이 `0`을 반환해야 합니다.

```js
({ test: () => runPython(`
assert Rectangle(3, 8).amount_inside(Rectangle(4, 2)) == 0
`) });
```

`Square(8).amount_inside(Rectangle(3, 2))`는 회전 없이 `8`을 반환해야 합니다.

```js
({ test: () => runPython(`
assert Square(8).amount_inside(Rectangle(3, 2)) == 8
`) });
```

`Square`는 `Rectangle`을 상속해야 합니다.

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Square").inherits_from("Rectangle")
assert issubclass(Square, Rectangle)
`) });
```

`Square(5)`는 `super().__init__(5, 5)`를 호출해 두 차원을 초기화해야 합니다.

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

`Square.side`는 `@property`로 장식된 getter와 `@side.setter`로 장식된 setter를 가져야 합니다.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Square").find_functions("side")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("side.setter") for method in methods)
`) });
```

`Square(5)`의 `width`에 `2`를 할당하면 `width`, `height`, `side`가 모두 `2`로 설정되어야 합니다.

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

`Square(5)`의 `height`에 `2`를 할당하면 `width`, `height`, `side`가 모두 `2`로 설정되어야 합니다.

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

`Square(5)`의 `side`에 `2`를 할당하면 `width`, `height`, `side`가 모두 `2`로 설정되어야 합니다.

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

`Square`는 `Rectangle`에서 `area`, `perimeter`, `diagonal`, `picture`, `amount_inside`를 상속해야 합니다.

```js
({ test: () => runPython(`
for name in ['area', 'perimeter', 'diagonal', 'picture', 'amount_inside']:
    assert name not in Square.__dict__
    assert getattr(Square, name) is getattr(Rectangle, name)
`) });
```

`Square(5).side`를 `2`로 설정한 후, 넓이는 `4`, 둘레는 `8`, 대각선은 `2.8284271247461903`, 그림은 `**\n**\n`이어야 합니다.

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

`Rectangle` 또는 `Square`를 정수가 아닌 값으로 생성하면 `Dimension must be an integer.` 메시지와 함께 `TypeError`가 발생해야 합니다.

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

`width`, `height`, `side`에 정수가 아닌 값을 할당하면 `Dimension must be an integer.` 메시지와 함께 `TypeError`가 발생하고 크기는 변경되지 않아야 합니다.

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

`Rectangle` 또는 `Square`를 0 이하 값으로 생성하면 `Dimension must be positive.` 메시지와 함께 `ValueError`가 발생해야 합니다.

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

`width`, `height`, `side`에 0 이하 값을 할당하면 `Dimension must be positive.` 메시지와 함께 `ValueError`가 발생하고 크기는 변경되지 않아야 합니다.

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

`str(Rectangle(5, 10))`는 문자열 `Rectangle(width=5, height=10)`을 반환하고, `str(Square(9))`는 `Square(side=9)`를 반환해야 합니다.

```js
({ test: () => runPython(`
assert str(Rectangle(5, 10)) == 'Rectangle(width=5, height=10)'
assert str(Square(9)) == 'Square(side=9)'
`) });
```

크기 변경 후, `str`은 너비 `7` 높이 `2`인 사각형에 대해 `Rectangle(width=7, height=2)`를, 한 변이 `4`인 정사각형에 대해 `Square(side=4)`를 반환해야 합니다.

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

`repr(Rectangle(5, 10))`는 문자열 `Rectangle(5, 10)`을 반환하고, `repr(Square(9))`는 `Square(9)`를 반환해야 합니다.

```js
({ test: () => runPython(`
assert repr(Rectangle(5, 10)) == 'Rectangle(5, 10)'
assert repr(Square(9)) == 'Square(9)'
`) });
```

크기 변경 후, `repr`은 너비 `7` 높이 `2`인 사각형에 대해 `Rectangle(7, 2)`를, 한 변이 `4`인 정사각형에 대해 `Square(4)`를 반환해야 합니다.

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
