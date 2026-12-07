---
id: 6afece0acf43c38cd39ad715
title: Costruisci un calcolatore di area di un poligono
challengeType: 27
dashedName: build-a-polygon-area-calculator
saveSubmissionToDB: true
---

# --description--

In questo laboratorio userai la programmazione orientata agli oggetti per creare una classe `Rectangle` e una classe `Square`. La classe `Square` dovrebbe essere una sottoclasse di `Rectangle` e ereditare i suoi metodi e attributi.

**Obiettivo:** Completa le storie utente qui sotto e fai passare tutti i test per completare il laboratorio.

**Storie utente:**

1. Dovresti creare una classe `Rectangle`.

2. Quando viene creato un oggetto `Rectangle`, dovrebbe essere inizializzato con le proprietà `width` e `height`, supportate dagli attributi `_width` e `_height`. Definisci i getter usando `@property` e i setter usando `@width.setter` e `@height.setter`. Inizializza le dimensioni tramite questi setter. La classe dovrebbe contenere le seguenti proprietà e metodo:

    - `width`: Ottiene o assegna la larghezza del rettangolo.
    - `height`: Ottiene o assegna l'altezza del rettangolo.
    - `area`: Una proprietà di sola lettura definita usando `@property` che restituisce l'area (\\( \text{width} \times \text{height} \\)).
    - `perimeter`: Una proprietà di sola lettura definita usando `@property` che restituisce il perimetro \\( 2(\text{width} + \text{height}) \\).
    - `diagonal`: Una proprietà di sola lettura definita usando `@property` che restituisce la diagonale \\( \sqrt{\text{width}^2 + \text{height}^2} \\).
    - `picture`: Una proprietà di sola lettura definita usando `@property` che restituisce una stringa che rappresenta la forma usando righe di `*`. Il numero di righe deve essere uguale all'altezza e il numero di `*` in ogni riga deve essere uguale alla larghezza. Alla fine di ogni riga deve esserci un a capo (`\n`). Se la larghezza o l'altezza sono maggiori di `50`, deve restituire la stringa: `Too big for picture.`
    - `amount_inside`: Un metodo che prende un'altra forma (quadrato o rettangolo) come argomento. Restituisce quante volte la forma passata può entrare nella forma (senza rotazioni). Per esempio, due quadrati con lati di `4` possono entrare in un rettangolo con larghezza `4` e altezza `8`.

3. Se un'istanza di `Rectangle` viene rappresentata come stringa, dovrebbe apparire così: `Rectangle(width=5, height=10)`.

4. Devi creare una classe `Square` che sia sottoclasse di `Rectangle`.
5. Quando viene creato un oggetto `Square`, deve essere inizializzato con una singola lunghezza del lato. Il metodo `__init__` deve chiamare `super().__init__(side, side)` per inizializzare entrambe le dimensioni tramite la classe `Rectangle`.
6. La classe `Square` deve contenere le seguenti proprietà con getter e setter. I getter di `width` e `height` possono essere riutilizzati da `Rectangle` o definiti in `Square`:

    - `width`: Restituisce la larghezza. Il suo setter deve sovrascrivere il setter della classe `Rectangle` e impostare sia larghezza che altezza alla lunghezza del lato.
    - `height`: Restituisce l'altezza. Il suo setter deve sovrascrivere il setter della classe `Rectangle` e impostare sia larghezza che altezza alla lunghezza del lato.
    - `side`: Restituisce la lunghezza attuale del lato. Il suo setter imposta altezza e larghezza del quadrato uguali alla lunghezza del lato. Definisci questi usando `@property` e `@side.setter`.

7. La classe `Square` deve ereditare le proprietà di calcolo della classe `Rectangle` e il metodo `amount_inside`.
8. Se un'istanza di `Square` è rappresentata come stringa, dovrebbe apparire così: `Square(side=9)`.

9. Le dimensioni devono essere numeri interi positivi. Applica queste regole durante la costruzione e le assegnazioni a `width`, `height` o `side`:

    - Per valori che non sono numeri interi, inclusi i booleani, solleva un `TypeError` con il messaggio `Dimension must be an integer.`
    - Per numeri interi minori o uguali a zero, solleva un `ValueError` con il messaggio `Dimension must be positive.`
    - Se un aggiornamento viene rifiutato, lascia entrambe le dimensioni esistenti invariate.

10. Entrambe le classi devono definire metodi `__repr__` che restituiscono rappresentazioni in stile costruttore usando le dimensioni correnti. Per esempio, `repr(Rectangle(5, 10))` dovrebbe restituire `Rectangle(5, 10)`, e `repr(Square(9))` dovrebbe restituire `Square(9)`.

## Esempio di utilizzo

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

Quel codice dovrebbe stampare:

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

Devi definire una classe `Rectangle`.

```js
({ test: () => runPython(`
assert _Node(_code).has_class("Rectangle")
`) });
```

`Rectangle.width` deve avere un getter decorato con `@property` e un setter decorato con `@width.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("width")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("width.setter") for method in methods)
assert isinstance(Rectangle.width, property)
assert Rectangle.width.fget is not None and Rectangle.width.fset is not None
`) });
```

`Rectangle.height` deve avere un getter decorato con `@property` e un setter decorato con `@height.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("height")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("height.setter") for method in methods)
assert isinstance(Rectangle.height, property)
assert Rectangle.height.fget is not None and Rectangle.height.fset is not None
`) });
```

`Rectangle(3, 6)` deve inizializzare `width` e `_width` a `3`, e `height` e `_height` a `6`.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
assert (rect.width, rect.height, rect._width, rect._height) == (3, 6, 3, 6)
other = Rectangle(7, 2)
assert (other.width, other.height) == (7, 2)
assert (rect.width, rect.height) == (3, 6)
`) });
```

Il costruttore di `Rectangle` deve inizializzare le sue dimensioni tramite i setter delle proprietà.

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

Assegnare `8` a `width` di `Rectangle(3, 6)` deve aggiornare `width` e `_width` senza modificare l'altra dimensione.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.width = 8
assert (rect.width, rect.height, rect._width, rect._height) == (8, 6, 8, 6)
`) });
```

Assegnare `8` a `height` di `Rectangle(3, 6)` deve aggiornare `height` e `_height` senza modificare l'altra dimensione.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.height = 8
assert (rect.width, rect.height, rect._width, rect._height) == (3, 8, 3, 8)
`) });
```

`Rectangle(3, 6).area` deve restituire `18` e riflettere eventuali modifiche successive alle dimensioni.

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

`Rectangle(3, 6).perimeter` deve restituire `18` e riflettere eventuali modifiche successive alle dimensioni.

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

`Rectangle(3, 6).diagonal` deve restituire `6.708203932499369` e riflettere eventuali modifiche successive alle dimensioni.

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

`Rectangle.area` deve essere una proprietà di sola lettura definita usando `@property`.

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

`Rectangle.perimeter` deve essere una proprietà di sola lettura definita usando `@property`.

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

`Rectangle.diagonal` deve essere una proprietà di sola lettura definita usando `@property`.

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

`Rectangle.picture` deve essere una proprietà di sola lettura definita usando `@property`.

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

`Rectangle(3, 2).picture` deve restituire la stringa `***\n***\n`.

```js
({ test: () => runPython(`
assert Rectangle(3, 2).picture == '***\\n***\\n'
for width, height in [(1, 4), (50, 1), (1, 50), (50, 50)]:
    assert Rectangle(width, height).picture == ('*' * width + '\\n') * height
`) });
```

`Rectangle(51, 1).picture` e `Rectangle(1, 51).picture` devono restituire la stringa `Too big for picture.`

```js
({ test: () => runPython(`
for width, height in [(51, 1), (1, 51), (60, 70)]:
    assert Rectangle(width, height).picture == 'Too big for picture.'
`) });
```

`Rectangle(15, 10).amount_inside(Square(5))` deve restituire `6` senza ruotare nessuna delle due forme.

```js
({ test: () => runPython(`
assert Rectangle(15, 10).amount_inside(Square(5)) == 6
`) });
```

`Rectangle(4, 8).amount_inside(Rectangle(3, 6))` deve restituire `1` senza ruotare nessuna delle due forme.

```js
({ test: () => runPython(`
assert Rectangle(4, 8).amount_inside(Rectangle(3, 6)) == 1
`) });
```

`Rectangle(2, 3).amount_inside(Rectangle(3, 6))` deve restituire `0` senza ruotare nessuna delle due forme.

```js
({ test: () => runPython(`
assert Rectangle(2, 3).amount_inside(Rectangle(3, 6)) == 0
`) });
```

`Rectangle(3, 8).amount_inside(Rectangle(4, 2))` deve restituire `0` senza ruotare nessuna delle due forme.

```js
({ test: () => runPython(`
assert Rectangle(3, 8).amount_inside(Rectangle(4, 2)) == 0
`) });
```

`Square(8).amount_inside(Rectangle(3, 2))` deve restituire `8` senza ruotare nessuna delle due forme.

```js
({ test: () => runPython(`
assert Square(8).amount_inside(Rectangle(3, 2)) == 8
`) });
```

`Square` deve ereditare da `Rectangle`.

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Square").inherits_from("Rectangle")
assert issubclass(Square, Rectangle)
`) });
```

`Square(5)` deve chiamare `super().__init__(5, 5)` per inizializzare entrambe le dimensioni.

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

`Square.side` deve avere un getter decorato con `@property` e un setter decorato con `@side.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Square").find_functions("side")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("side.setter") for method in methods)
`) });
```

Assegnare `2` a `width` su `Square(5)` deve impostare `width`, `height` e `side` a `2`.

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

Assegnare `2` a `height` su `Square(5)` deve impostare `width`, `height` e `side` a `2`.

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

Assegnare `2` a `side` su `Square(5)` deve impostare `width`, `height` e `side` a `2`.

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

`Square` deve ereditare `area`, `perimeter`, `diagonal`, `picture` e `amount_inside` da `Rectangle`.

```js
({ test: () => runPython(`
for name in ['area', 'perimeter', 'diagonal', 'picture', 'amount_inside']:
    assert name not in Square.__dict__
    assert getattr(Square, name) is getattr(Rectangle, name)
`) });
```

Dopo aver impostato `Square(5).side` a `2`, la sua area deve essere `4`, il perimetro `8`, la diagonale `2.8284271247461903` e la picture `**\n**\n`.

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

Istanziare `Rectangle` o `Square` con valori non interi deve sollevare un `TypeError` con il messaggio `Dimension must be an integer.`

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

Assegnare valori non interi a `width`, `height` o `side` deve sollevare un `TypeError` con il messaggio `Dimension must be an integer.` e lasciare invariate le dimensioni.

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

Istanziare `Rectangle` o `Square` con valori minori o uguali a zero deve sollevare un `ValueError` con il messaggio `Dimension must be positive.`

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

Assegnare valori minori o uguali a zero a `width`, `height` o `side` deve sollevare un `ValueError` con il messaggio `Dimension must be positive.` e lasciare invariate le dimensioni.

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

`str(Rectangle(5, 10))` deve restituire la stringa `Rectangle(width=5, height=10)`, e `str(Square(9))` deve restituire la stringa `Square(side=9)`.

```js
({ test: () => runPython(`
assert str(Rectangle(5, 10)) == 'Rectangle(width=5, height=10)'
assert str(Square(9)) == 'Square(side=9)'
`) });
```

Dopo gli aggiornamenti delle dimensioni, `str` deve restituire la stringa `Rectangle(width=7, height=2)` per un rettangolo con larghezza `7` e altezza `2`, e `Square(side=4)` per un quadrato con lato `4`.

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

`repr(Rectangle(5, 10))` deve restituire la stringa `Rectangle(5, 10)`, e `repr(Square(9))` deve restituire `Square(9)`.

```js
({ test: () => runPython(`
assert repr(Rectangle(5, 10)) == 'Rectangle(5, 10)'
assert repr(Square(9)) == 'Square(9)'
`) });
```

Dopo gli aggiornamenti delle dimensioni, `repr` deve restituire la stringa `Rectangle(7, 2)` per un rettangolo con larghezza `7` e altezza `2`, e `Square(4)` per un quadrato con lato `4`.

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
