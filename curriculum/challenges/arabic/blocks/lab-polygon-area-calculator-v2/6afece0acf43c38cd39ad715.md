---
id: 6afece0acf43c38cd39ad715
title: بناء حاسبة مساحة مضلع
challengeType: 27
dashedName: build-a-polygon-area-calculator
saveSubmissionToDB: true
---

# --description--

في هذا المختبر، ستستخدم البرمجة كائنية التوجه لإنشاء صنف `Rectangle` وصنف `Square`. يجب أن يكون صنف `Square` فرعًا من صنف `Rectangle` ويرث طرقه وخصائصه.

**الهدف:** إكمال قصص المستخدم أدناه واجتياز جميع الاختبارات لإتمام المختبر.

**قصص المستخدم:**

1. يجب أن تنشئ صنف `Rectangle`.

2. عند إنشاء كائن من صنف `Rectangle`، يجب تهيئته بخصائص `width` و `height`، مدعومة بخواص `_width` و `_height`. عرّف getters باستخدام `@property` و setters باستخدام `@width.setter` و `@height.setter`. ابدأ تهيئة الأبعاد من خلال هذه setters. يجب أن يحتوي الصنف على الخصائص والطريقة التالية:

    - `width`: يحصل على عرض المستطيل أو يعينه.
    - `height`: يحصل على ارتفاع المستطيل أو يعينه.
    - `area`: خاصية للقراءة فقط معرفة باستخدام `@property` تُرجع المساحة (\\( \text{width} \times \text{height} \\)).
    - `perimeter`: خاصية للقراءة فقط معرفة باستخدام `@property` تُرجع المحيط \\( 2(\text{width} + \text{height}) \\).
    - `diagonal`: خاصية للقراءة فقط معرفة باستخدام `@property` تُرجع القطر \\( \sqrt{\text{width}^2 + \text{height}^2} \\).
    - `picture`: خاصية للقراءة فقط معرفة باستخدام `@property` تُرجع سلسلة نصية تمثل الشكل باستخدام أسطر من `*`. يجب أن يكون عدد الأسطر مساويًا للارتفاع وعدد `*` في كل سطر مساويًا للعرض. يجب أن يكون هناك سطر جديد (`\n`) في نهاية كل سطر. إذا كان العرض أو الارتفاع أكبر من `50`، يجب أن تُرجع السلسلة: `Too big for picture.`
    - `amount_inside`: طريقة تأخذ شكلًا آخر (مربع أو مستطيل) كمعلمة. تُرجع عدد المرات التي يمكن أن يتسع فيها الشكل الممرر داخل الشكل الحالي (بدون تدوير). على سبيل المثال، يمكن لمربعين بأضلاع `4` أن يتسعا داخل مستطيل عرضه `4` وارتفاعه `8`.

3. إذا تم تمثيل كائن من صنف `Rectangle` كسلسلة نصية، يجب أن يبدو كالتالي: `Rectangle(width=5, height=10)`.

4. يجب أن تنشئ صنف `Square` فرعًا من صنف `Rectangle`.
5. عند إنشاء كائن من صنف `Square`، يجب تهيئته بطول ضلع واحد فقط. يجب أن تستدعي دالة `__init__` الدالة `super().__init__(side, side)` لتهيئة كلا البعدين من خلال صنف `Rectangle`.
6. يجب أن يحتوي صنف `Square` على الخصائص التالية مع getters و setters. يمكن إعادة استخدام getters لـ `width` و `height` من صنف `Rectangle` أو تعريفها في `Square`:

    - `width`: يُرجع العرض. يجب أن يتجاوز setter الخاص به setter صنف `Rectangle` ويعين العرض والارتفاع لطول الضلع.
    - `height`: يُرجع الارتفاع. يجب أن يتجاوز setter الخاص به setter صنف `Rectangle` ويعين العرض والارتفاع لطول الضلع.
    - `side`: يُرجع طول الضلع الحالي. يقوم setter الخاص به بتعيين ارتفاع وعرض المربع مساويين لطول الضلع. عرّف هذه باستخدام `@property` و `@side.setter`.

7. يجب أن يرث صنف `Square` خصائص الحساب من صنف `Rectangle` وطريقة `amount_inside`.
8. إذا تم تمثيل كائن من صنف `Square` كسلسلة نصية، يجب أن يبدو كالتالي: `Square(side=9)`.

9. يجب أن تكون الأبعاد أعدادًا صحيحة موجبة. طبق هذه القواعد أثناء الإنشاء وعند التعيينات إلى `width` أو `height` أو `side`:

    - للقيم التي ليست أعدادًا صحيحة، بما في ذلك القيم المنطقية، ارفع استثناء `TypeError` مع الرسالة `Dimension must be an integer.`
    - للأعداد الصحيحة التي تساوي أو تقل عن صفر، ارفع استثناء `ValueError` مع الرسالة `Dimension must be positive.`
    - إذا تم رفض التحديث، اترك كلا البعدين الحاليين دون تغيير.

10. يجب أن يعرف كلا الصنفين دوال `__repr__` التي تُرجع تمثيلات بأسلوب دالة البناء باستخدام الأبعاد الحالية. على سبيل المثال، يجب أن تُرجع `repr(Rectangle(5, 10))` السلسلة `Rectangle(5, 10)`، ويجب أن تُرجع `repr(Square(9))` السلسلة `Square(9)`.

## مثال على الاستخدام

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

يجب أن يطبع هذا الكود:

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

يجب أن تعرف صنف `Rectangle`.

```js
({ test: () => runPython(`
assert _Node(_code).has_class("Rectangle")
`) });
```

يجب أن يحتوي `Rectangle.width` على getter مزين بـ `@property` و setter مزين بـ `@width.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("width")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("width.setter") for method in methods)
assert isinstance(Rectangle.width, property)
assert Rectangle.width.fget is not None and Rectangle.width.fset is not None
`) });
```

يجب أن يحتوي `Rectangle.height` على getter مزين بـ `@property` و setter مزين بـ `@height.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("height")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("height.setter") for method in methods)
assert isinstance(Rectangle.height, property)
assert Rectangle.height.fget is not None and Rectangle.height.fset is not None
`) });
```

يجب أن يهيئ `Rectangle(3, 6)` كلًا من `width` و `_width` إلى `3`، و `height` و `_height` إلى `6`.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
assert (rect.width, rect.height, rect._width, rect._height) == (3, 6, 3, 6)
other = Rectangle(7, 2)
assert (other.width, other.height) == (7, 2)
assert (rect.width, rect.height) == (3, 6)
`) });
```

يجب أن يهيئ منشئ `Rectangle` أبعاده من خلال property setters.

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

يجب أن يؤدي تعيين `8` إلى `width` في `Rectangle(3, 6)` إلى تحديث `width` و `_width` دون تغيير البعد الآخر.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.width = 8
assert (rect.width, rect.height, rect._width, rect._height) == (8, 6, 8, 6)
`) });
```

يجب أن يؤدي تعيين `8` إلى `height` في `Rectangle(3, 6)` إلى تحديث `height` و `_height` دون تغيير البعد الآخر.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.height = 8
assert (rect.width, rect.height, rect._width, rect._height) == (3, 8, 3, 8)
`) });
```

يجب أن تُرجع `Rectangle(3, 6).area` القيمة `18` وتعكس التغييرات اللاحقة في الأبعاد.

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

يجب أن تُرجع `Rectangle(3, 6).perimeter` القيمة `18` وتعكس التغييرات اللاحقة في الأبعاد.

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

يجب أن تُرجع `Rectangle(3, 6).diagonal` القيمة `6.708203932499369` وتعكس التغييرات اللاحقة في الأبعاد.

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

يجب أن تكون `Rectangle.area` خاصية للقراءة فقط معرفة باستخدام `@property`.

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

يجب أن تكون `Rectangle.perimeter` خاصية للقراءة فقط معرفة باستخدام `@property`.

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

يجب أن تكون `Rectangle.diagonal` خاصية للقراءة فقط معرفة باستخدام `@property`.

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

يجب أن تكون `Rectangle.picture` خاصية للقراءة فقط معرفة باستخدام `@property`.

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

يجب أن تُرجع `Rectangle(3, 2).picture` السلسلة `***\n***\n`.

```js
({ test: () => runPython(`
assert Rectangle(3, 2).picture == '***\\n***\\n'
for width, height in [(1, 4), (50, 1), (1, 50), (50, 50)]:
    assert Rectangle(width, height).picture == ('*' * width + '\\n') * height
`) });
```

يجب أن تُرجع `Rectangle(51, 1).picture` و `Rectangle(1, 51).picture` السلسلة `Too big for picture.`

```js
({ test: () => runPython(`
for width, height in [(51, 1), (1, 51), (60, 70)]:
    assert Rectangle(width, height).picture == 'Too big for picture.'
`) });
```

يجب أن تُرجع `Rectangle(15, 10).amount_inside(Square(5))` القيمة `6` دون تدوير أي من الشكلين.

```js
({ test: () => runPython(`
assert Rectangle(15, 10).amount_inside(Square(5)) == 6
`) });
```

يجب أن تُرجع `Rectangle(4, 8).amount_inside(Rectangle(3, 6))` القيمة `1` دون تدوير أي من الشكلين.

```js
({ test: () => runPython(`
assert Rectangle(4, 8).amount_inside(Rectangle(3, 6)) == 1
`) });
```

يجب أن تُرجع `Rectangle(2, 3).amount_inside(Rectangle(3, 6))` القيمة `0` دون تدوير أي من الشكلين.

```js
({ test: () => runPython(`
assert Rectangle(2, 3).amount_inside(Rectangle(3, 6)) == 0
`) });
```

يجب أن تُرجع `Rectangle(3, 8).amount_inside(Rectangle(4, 2))` القيمة `0` دون تدوير أي من الشكلين.

```js
({ test: () => runPython(`
assert Rectangle(3, 8).amount_inside(Rectangle(4, 2)) == 0
`) });
```

يجب أن تُرجع `Square(8).amount_inside(Rectangle(3, 2))` القيمة `8` دون تدوير أي من الشكلين.

```js
({ test: () => runPython(`
assert Square(8).amount_inside(Rectangle(3, 2)) == 8
`) });
```

يجب أن يرث `Square` من `Rectangle`.

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Square").inherits_from("Rectangle")
assert issubclass(Square, Rectangle)
`) });
```

يجب أن يستدعي `Square(5)` الدالة `super().__init__(5, 5)` لتهيئة كلا البعدين.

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

يجب أن يحتوي `Square.side` على getter مزين بـ `@property` و setter مزين بـ `@side.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Square").find_functions("side")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("side.setter") for method in methods)
`) });
```

يجب أن يؤدي تعيين `2` إلى `width` في `Square(5)` إلى تعيين `width` و `height` و `side` إلى `2`.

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

يجب أن يؤدي تعيين `2` إلى `height` في `Square(5)` إلى تعيين `width` و `height` و `side` إلى `2`.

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

يجب أن يؤدي تعيين `2` إلى `side` في `Square(5)` إلى تعيين `width` و `height` و `side` إلى `2`.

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

يجب أن يرث `Square` الخصائص `area` و `perimeter` و `diagonal` و `picture` وطريقة `amount_inside` من `Rectangle`.

```js
({ test: () => runPython(`
for name in ['area', 'perimeter', 'diagonal', 'picture', 'amount_inside']:
    assert name not in Square.__dict__
    assert getattr(Square, name) is getattr(Rectangle, name)
`) });
```

بعد تعيين `Square(5).side` إلى `2`، يجب أن تكون مساحته `4`، ومحيطه `8`، وقطره `2.8284271247461903`، وصورته `**\n**\n`.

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

يجب أن يرفع إنشاء كائن من `Rectangle` أو `Square` بقيم غير صحيحة استثناء `TypeError` مع الرسالة `Dimension must be an integer.`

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

يجب أن يؤدي تعيين قيم غير صحيحة إلى `width` أو `height` أو `side` إلى رفع استثناء `TypeError` مع الرسالة `Dimension must be an integer.` وترك الأبعاد دون تغيير.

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

يجب أن يرفع إنشاء كائن من `Rectangle` أو `Square` بقيم أقل من أو تساوي صفر استثناء `ValueError` مع الرسالة `Dimension must be positive.`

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

يجب أن يؤدي تعيين قيم أقل من أو تساوي صفر إلى `width` أو `height` أو `side` إلى رفع استثناء `ValueError` مع الرسالة `Dimension must be positive.` وترك الأبعاد دون تغيير.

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

يجب أن تُرجع `str(Rectangle(5, 10))` السلسلة `Rectangle(width=5, height=10)`، ويجب أن تُرجع `str(Square(9))` السلسلة `Square(side=9)`.

```js
({ test: () => runPython(`
assert str(Rectangle(5, 10)) == 'Rectangle(width=5, height=10)'
assert str(Square(9)) == 'Square(side=9)'
`) });
```

بعد تحديث الأبعاد، يجب أن تُرجع `str` السلسلة `Rectangle(width=7, height=2)` لمستطيل عرضه `7` وارتفاعه `2`، و `Square(side=4)` لمربع ضلعه `4`.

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

يجب أن تُرجع `repr(Rectangle(5, 10))` السلسلة `Rectangle(5, 10)`، ويجب أن تُرجع `repr(Square(9))` السلسلة `Square(9)`.

```js
({ test: () => runPython(`
assert repr(Rectangle(5, 10)) == 'Rectangle(5, 10)'
assert repr(Square(9)) == 'Square(9)'
`) });
```

بعد تحديث الأبعاد، يجب أن تُرجع `repr` السلسلة `Rectangle(7, 2)` لمستطيل عرضه `7` وارتفاعه `2`، و `Square(4)` لمربع ضلعه `4`.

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
