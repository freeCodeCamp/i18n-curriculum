---
id: 6afece0acf43c38cd39ad715
title: Tengeneza kipimo cha eneo la mstatili
challengeType: 27
dashedName: build-a-polygon-area-calculator
saveSubmissionToDB: true
---

# --description--

Katika maabara hii, utatumia programu inayotegemea vitu kuunda darasa la `Rectangle` na darasa la `Square`. Darasa la `Square` linapaswa kuwa darasa ndogo la `Rectangle` na kurithi njia zake na sifa za kipengele.

**Lengo:** Timiza hadithi za watumizi zilizo hapa chini na upite vipimo vyote ili kumaliza maabara.

**Hadithi za watumizi:**

1. Unapaswa kuunda darasa la `Rectangle`.

2. Wakati kitu cha `Rectangle` kinapotengenezwa, kinapaswa kuanzishwa na sifa za `width` na `height`, zinazotegemewa na sifa za kipengele `_width` na `_height`. Tafsiri wapokeaji (getters) kwa kutumia `@property` na wapokeaji wa kuweka thamani (setters) kwa kutumia `@width.setter` na `@height.setter`. Anzisha vipimo kupitia wapokeaji hawa. Darasa linapaswa kuwa na sifa na njia zifuatazo:

    - `width`: Inapokea au kuweka upana wa mstatili.
    - `height`: Inapokea au kuweka urefu wa mstatili.
    - `area`: Sifa ya kusoma tu iliyofafanuliwa kwa kutumia `@property` inayorudisha eneo (\\( \text{width} \times \text{height} \\)).
    - `perimeter`: Sifa ya kusoma tu iliyofafanuliwa kwa kutumia `@property` inayorudisha pembejeo \\( 2(\text{width} + \text{height}) \\).
    - `diagonal`: Sifa ya kusoma tu iliyofafanuliwa kwa kutumia `@property` inayorudisha diagonal \\( \sqrt{\text{width}^2 + \text{height}^2} \\).
    - `picture`: Sifa ya kusoma tu iliyofafanuliwa kwa kutumia `@property` inayorudisha mfuatano wa herufi unaowakilisha umbo kwa kutumia mistari ya `*`. Idadi ya mistari inapaswa kuwa sawa na urefu na idadi ya `*` katika kila mstari inapaswa kuwa sawa na upana. Kila mstari unapaswa kumalizika na mstari mpya (`\n`). Ikiwa upana au urefu ni zaidi ya `50`, hii inapaswa kurudisha mfuatano wa herufi: `Too big for picture.`
    - `amount_inside`: Njia inayochukua umbo lingine (mraba au mstatili) kama hoja. Inarudisha idadi ya mara ambazo umbo lililopitishwa linaweza kufikia ndani ya umbo (bila kugeuza). Kwa mfano, mraba mbili zenye pande za `4` zinaweza kufikia ndani ya mstatili wenye upana wa `4` na urefu wa `8`.

3. Ikiwa mfano wa `Rectangle` unawakilishwa kama mfuatano wa herufi, unapaswa kuonekana kama: `Rectangle(width=5, height=10)`.

4. Unapaswa kuunda darasa la `Square` ambalo ni darasa ndogo la `Rectangle`.
5. Wakati kitu cha `Square` kinapotengenezwa, kinapaswa kuanzishwa na urefu wa upande mmoja tu. Njia ya `__init__` inapaswa kuita `super().__init__(side, side)` kuanzisha vipimo vyote kupitia darasa la `Rectangle`.
6. Darasa la `Square` linapaswa kuwa na sifa zifuatazo zenye wapokeaji na wapokeaji wa kuweka thamani. Wapokeaji wa `width` na `height` wanaweza kutumika tena kutoka `Rectangle` au kufafanuliwa katika `Square`:

    - `width`: Inarudisha upana. Mpokeaji wake wa kuweka thamani unapaswa ghairi mpokeaji wa kuweka thamani kutoka darasa la `Rectangle` na kuweka upana na urefu wote kwa urefu wa upande.
    - `height`: Inarudisha urefu. Mpokeaji wake wa kuweka thamani unapaswa ghairi mpokeaji wa kuweka thamani kutoka darasa la `Rectangle` na kuweka upana na urefu wote kwa urefu wa upande.
    - `side`: Inarudisha urefu wa upande wa sasa. Mpokeaji wake wa kuweka thamani huweka urefu na upana wa mraba sawa na urefu wa upande. Tafsiri hizi kwa kutumia `@property` na `@side.setter`.

7. Darasa la `Square` linapaswa kurithi sifa za hesabu za darasa la `Rectangle` na njia ya `amount_inside`.
8. Ikiwa mfano wa `Square` utaonyeshwa kama mfuatano wa herufi, unapaswa kuonekana kama: `Square(side=9)`.

9. Vipimo lazima viwe nambari kamili chanya. Tumia sheria hizi wakati wa ujenzi na mgawo wa thamani kwa `width`, `height`, au `side`:

    - Kwa thamani ambazo si nambari kamili, ikiwa ni pamoja na thamani za kweli au siyo kweli, ondoa `TypeError` yenye ujumbe `Dimension must be an integer.`
    - Kwa nambari kamili ambazo ni ndogo au sawa na sifuri, ondoa `ValueError` yenye ujumbe `Dimension must be positive.`
    - Ikiwa sasisho linakataa, acha vipimo vyote viwili vilivyopo visibadilike.

10. Madarasa yote mawili yanapaswa kufafanua njia za `__repr__` zinazorudisha maonyesho ya mtindo wa kijenzi kwa kutumia vipimo vya sasa. Kwa mfano, `repr(Rectangle(5, 10))` inapaswa kurudisha `Rectangle(5, 10)`, na `repr(Square(9))` inapaswa kurudisha `Square(9)`.

## Mfano wa Matumizi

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

Msimbo huo unapaswa kuchapisha:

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

Unapaswa kufafanua darasa la `Rectangle`.

```js
({ test: () => runPython(`
assert _Node(_code).has_class("Rectangle")
`) });
```

`Rectangle.width` inapaswa kuwa na mpokeaji aliyepewa alama ya `@property` na mpokeaji wa kuweka thamani aliyepewa alama ya `@width.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("width")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("width.setter") for method in methods)
assert isinstance(Rectangle.width, property)
assert Rectangle.width.fget is not None and Rectangle.width.fset is not None
`) });
```

`Rectangle.height` inapaswa kuwa na mpokeaji aliyepewa alama ya `@property` na mpokeaji wa kuweka thamani aliyepewa alama ya `@height.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("height")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("height.setter") for method in methods)
assert isinstance(Rectangle.height, property)
assert Rectangle.height.fget is not None and Rectangle.height.fset is not None
`) });
```

`Rectangle(3, 6)` inapaswa kuanzisha `width` na `_width` kuwa `3`, na `height` na `_height` kuwa `6`.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
assert (rect.width, rect.height, rect._width, rect._height) == (3, 6, 3, 6)
other = Rectangle(7, 2)
assert (other.width, other.height) == (7, 2)
assert (rect.width, rect.height) == (3, 6)
`) });
```

Kijenzi cha `Rectangle` kinapaswa kuanzisha vipimo vyake kupitia wapokeaji wa sifa.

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

Kuweka `8` kwa `width` ya `Rectangle(3, 6)` kunapaswa kusasisha `width` na `_width` bila kubadilisha kipimo kingine.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.width = 8
assert (rect.width, rect.height, rect._width, rect._height) == (8, 6, 8, 6)
`) });
```

Kuweka `8` kwa `height` ya `Rectangle(3, 6)` kunapaswa kusasisha `height` na `_height` bila kubadilisha kipimo kingine.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.height = 8
assert (rect.width, rect.height, rect._width, rect._height) == (3, 8, 3, 8)
`) });
```

`Rectangle(3, 6).area` inapaswa kurudisha `18` na kuonyesha mabadiliko ya vipimo baadaye.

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

`Rectangle(3, 6).perimeter` inapaswa kurudisha `18` na kuonyesha mabadiliko ya vipimo baadaye.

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

`Rectangle(3, 6).diagonal` inapaswa kurudisha `6.708203932499369` na kuonyesha mabadiliko ya vipimo baadaye.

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

`Rectangle.area` inapaswa kuwa sifa ya kusoma tu iliyofafanuliwa kwa kutumia `@property`.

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

`Rectangle.perimeter` inapaswa kuwa sifa ya kusoma tu iliyofafanuliwa kwa kutumia `@property`.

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

`Rectangle.diagonal` inapaswa kuwa sifa ya kusoma tu iliyofafanuliwa kwa kutumia `@property`.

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

`Rectangle.picture` inapaswa kuwa sifa ya kusoma tu iliyofafanuliwa kwa kutumia `@property`.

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

`Rectangle(3, 2).picture` inapaswa kurudisha mfuatano wa herufi `***\n***\n`.

```js
({ test: () => runPython(`
assert Rectangle(3, 2).picture == '***\\n***\\n'
for width, height in [(1, 4), (50, 1), (1, 50), (50, 50)]:
    assert Rectangle(width, height).picture == ('*' * width + '\\n') * height
`) });
```

`Rectangle(51, 1).picture` na `Rectangle(1, 51).picture` zinapaswa kurudisha mfuatano wa herufi `Too big for picture.`

```js
({ test: () => runPython(`
for width, height in [(51, 1), (1, 51), (60, 70)]:
    assert Rectangle(width, height).picture == 'Too big for picture.'
`) });
```

`Rectangle(15, 10).amount_inside(Square(5))` inapaswa kurudisha `6` bila kugeuza umbo lolote.

```js
({ test: () => runPython(`
assert Rectangle(15, 10).amount_inside(Square(5)) == 6
`) });
```

`Rectangle(4, 8).amount_inside(Rectangle(3, 6))` inapaswa kurudisha `1` bila kugeuza umbo lolote.

```js
({ test: () => runPython(`
assert Rectangle(4, 8).amount_inside(Rectangle(3, 6)) == 1
`) });
```

`Rectangle(2, 3).amount_inside(Rectangle(3, 6))` inapaswa kurudisha `0` bila kugeuza umbo lolote.

```js
({ test: () => runPython(`
assert Rectangle(2, 3).amount_inside(Rectangle(3, 6)) == 0
`) });
```

`Rectangle(3, 8).amount_inside(Rectangle(4, 2))` inapaswa kurudisha `0` bila kugeuza umbo lolote.

```js
({ test: () => runPython(`
assert Rectangle(3, 8).amount_inside(Rectangle(4, 2)) == 0
`) });
```

`Square(8).amount_inside(Rectangle(3, 2))` inapaswa kurudisha `8` bila kugeuza umbo lolote.

```js
({ test: () => runPython(`
assert Square(8).amount_inside(Rectangle(3, 2)) == 8
`) });
```

`Square` inapaswa kurithi kutoka `Rectangle`.

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Square").inherits_from("Rectangle")
assert issubclass(Square, Rectangle)
`) });
```

`Square(5)` inapaswa kuita `super().__init__(5, 5)` kuanzisha vipimo vyote viwili.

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

`Square.side` inapaswa kuwa na mpokeaji aliyepewa alama ya `@property` na mpokeaji wa kuweka thamani aliyepewa alama ya `@side.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Square").find_functions("side")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("side.setter") for method in methods)
`) });
```

Kuweka `2` kwa `width` kwenye `Square(5)` kunapaswa kuweka `width`, `height`, na `side` kuwa `2`.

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

Kuweka `2` kwa `height` kwenye `Square(5)` kunapaswa kuweka `width`, `height`, na `side` kuwa `2`.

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

Kuweka `2` kwa `side` kwenye `Square(5)` kunapaswa kuweka `width`, `height`, na `side` kuwa `2`.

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

`Square` inapaswa kurithi `area`, `perimeter`, `diagonal`, `picture`, na `amount_inside` kutoka `Rectangle`.

```js
({ test: () => runPython(`
for name in ['area', 'perimeter', 'diagonal', 'picture', 'amount_inside']:
    assert name not in Square.__dict__
    assert getattr(Square, name) is getattr(Rectangle, name)
`) });
```

Baada ya kuweka `Square(5).side` kuwa `2`, eneo lake linapaswa kuwa `4`, pembejeo `8`, diagonal `2.8284271247461903`, na picha `**\n**\n`.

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

Kutengeneza mfano wa `Rectangle` au `Square` kwa thamani zisizo za nambari kamili kunapaswa kuleta `TypeError` yenye ujumbe `Dimension must be an integer.`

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

Kuweka thamani zisizo za nambari kamili kwa `width`, `height`, au `side` kunapaswa kuleta `TypeError` yenye ujumbe `Dimension must be an integer.` na kuacha vipimo visibadilike.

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

Kutengeneza mfano wa `Rectangle` au `Square` kwa thamani ndogo au sawa na sifuri kunapaswa kuleta `ValueError` yenye ujumbe `Dimension must be positive.`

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

Kuweka thamani ndogo au sawa na sifuri kwa `width`, `height`, au `side` kunapaswa kuleta `ValueError` yenye ujumbe `Dimension must be positive.` na kuacha vipimo visibadilike.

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

`str(Rectangle(5, 10))` inapaswa kurudisha mfuatano wa herufi `Rectangle(width=5, height=10)`, na `str(Square(9))` inapaswa kurudisha mfuatano wa herufi `Square(side=9)`.

```js
({ test: () => runPython(`
assert str(Rectangle(5, 10)) == 'Rectangle(width=5, height=10)'
assert str(Square(9)) == 'Square(side=9)'
`) });
```

Baada ya sasisho la vipimo, `str` inapaswa kurudisha mfuatano wa herufi `Rectangle(width=7, height=2)` kwa mstatili wenye upana `7` na urefu `2`, na `Square(side=4)` kwa mraba wenye upande `4`.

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

`repr(Rectangle(5, 10))` inapaswa kurudisha mfuatano wa herufi `Rectangle(5, 10)`, na `repr(Square(9))` inapaswa kurudisha `Square(9)`.

```js
({ test: () => runPython(`
assert repr(Rectangle(5, 10)) == 'Rectangle(5, 10)'
assert repr(Square(9)) == 'Square(9)'
`) });
```

Baada ya sasisho la vipimo, `repr` inapaswa kurudisha mfuatano wa herufi `Rectangle(7, 2)` kwa mstatili wenye upana `7` na urefu `2`, na `Square(4)` kwa mraba wenye upande `4`.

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
