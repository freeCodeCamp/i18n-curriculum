---
id: 6afece0acf43c38cd39ad715
title: Construir um Calculador de Área de Polígono
challengeType: 27
dashedName: build-a-polygon-area-calculator
saveSubmissionToDB: true
---

# --description--

Neste laboratório, você vai usar programação orientada a objetos para criar uma classe `Rectangle` e uma classe `Square`. A classe `Square` deve ser uma subclasse de `Rectangle` e herdar seus métodos e atributos.

**Objetivo:** Cumprir as user stories abaixo e fazer todos os testes passarem para completar o laboratório.

**Histórias de Usuário:**

1. Você deve criar uma classe `Rectangle`.

2. Quando um objeto `Rectangle` for criado, ele deve ser inicializado com as propriedades `width` e `height`, suportadas pelos atributos `_width` e `_height`. Defina getters usando `@property` e setters usando `@width.setter` e `@height.setter`. Inicialize as dimensões por meio desses setters. A classe deve conter as seguintes propriedades e método:

    - `width`: Obtém ou atribui a largura do retângulo.
    - `height`: Obtém ou atribui a altura do retângulo.
    - `area`: Uma propriedade somente leitura definida usando `@property` que retorna a área (\\( \text{width} \times \text{height} \\)).
    - `perimeter`: Uma propriedade somente leitura definida usando `@property` que retorna o perímetro \\( 2(\text{width} + \text{height}) \\).
    - `diagonal`: Uma propriedade somente leitura definida usando `@property` que retorna a diagonal \\( \sqrt{\text{width}^2 + \text{height}^2} \\).
    - `picture`: Uma propriedade somente leitura definida usando `@property` que retorna uma string que representa a forma usando linhas de `*`. O número de linhas deve ser igual à altura e o número de `*` em cada linha deve ser igual à largura. Deve haver uma nova linha (`\n`) no final de cada linha. Se a largura ou altura for maior que `50`, deve retornar a string: `Too big for picture.`
    - `amount_inside`: Um método que recebe outra forma (quadrado ou retângulo) como argumento. Retorna o número de vezes que a forma passada pode caber dentro da forma (sem rotações). Por exemplo, dois quadrados com lados de `4` podem caber dentro de um retângulo com largura `4` e altura `8`.

3. Se uma instância de um `Rectangle` for representada como uma string, ela deve ser exibida como: `Rectangle(width=5, height=10)`.

4. Você deve criar uma classe `Square` que seja subclasse de `Rectangle`.
5. Quando um objeto `Square` for criado, ele deve ser inicializado com um único comprimento de lado. O método `__init__` deve chamar `super().__init__(side, side)` para inicializar ambas as dimensões por meio da classe `Rectangle`.
6. A classe `Square` deve conter as seguintes propriedades com getters e setters. Os getters de `width` e `height` podem ser reutilizados da classe `Rectangle` ou definidos em `Square`:

    - `width`: Retorna a largura. Seu setter deve sobrescrever o setter da classe `Rectangle` e definir tanto a largura quanto a altura para o comprimento do lado.
    - `height`: Retorna a altura. Seu setter deve sobrescrever o setter da classe `Rectangle` e definir tanto a largura quanto a altura para o comprimento do lado.
    - `side`: Retorna o comprimento atual do lado. Seu setter define a altura e a largura do quadrado igual ao comprimento do lado. Defina esses usando `@property` e `@side.setter`.

7. A classe `Square` deve herdar as propriedades de cálculo da classe `Rectangle` e o método `amount_inside`.
8. Se uma instância de `Square` for representada como string, deve parecer: `Square(side=9)`.

9. As dimensões devem ser inteiros positivos. Aplique estas regras durante a construção e atribuições para `width`, `height` ou `side`:

    - Para valores que não sejam inteiros, incluindo booleanos, lance um `TypeError` com a mensagem `Dimension must be an integer.`
    - Para inteiros menores ou iguais a zero, lance um `ValueError` com a mensagem `Dimension must be positive.`
    - Se uma atualização for rejeitada, mantenha ambas as dimensões existentes inalteradas.

10. Ambas as classes devem definir métodos `__repr__` que retornem representações no estilo construtor usando as dimensões atuais. Por exemplo, `repr(Rectangle(5, 10))` deve retornar `Rectangle(5, 10)`, e `repr(Square(9))` deve retornar `Square(9)`.

## Exemplo de uso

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

Esse código deve imprimir:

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

Você deve definir uma classe `Rectangle`.

```js
({ test: () => runPython(`
assert _Node(_code).has_class("Rectangle")
`) });
```

`Rectangle.width` deve ter um getter decorado com `@property` e um setter decorado com `@width.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("width")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("width.setter") for method in methods)
assert isinstance(Rectangle.width, property)
assert Rectangle.width.fget is not None and Rectangle.width.fset is not None
`) });
```

`Rectangle.height` deve ter um getter decorado com `@property` e um setter decorado com `@height.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Rectangle").find_functions("height")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("height.setter") for method in methods)
assert isinstance(Rectangle.height, property)
assert Rectangle.height.fget is not None and Rectangle.height.fset is not None
`) });
```

`Rectangle(3, 6)` deve inicializar `width` e `_width` com `3`, e `height` e `_height` com `6`.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
assert (rect.width, rect.height, rect._width, rect._height) == (3, 6, 3, 6)
other = Rectangle(7, 2)
assert (other.width, other.height) == (7, 2)
assert (rect.width, rect.height) == (3, 6)
`) });
```

O construtor de `Rectangle` deve inicializar suas dimensões por meio dos setters das propriedades.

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

Atribuir `8` à `width` de `Rectangle(3, 6)` deve atualizar `width` e `_width` sem alterar a outra dimensão.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.width = 8
assert (rect.width, rect.height, rect._width, rect._height) == (8, 6, 8, 6)
`) });
```

Atribuir `8` à `height` de `Rectangle(3, 6)` deve atualizar `height` e `_height` sem alterar a outra dimensão.

```js
({ test: () => runPython(`
rect = Rectangle(3, 6)
rect.height = 8
assert (rect.width, rect.height, rect._width, rect._height) == (3, 8, 3, 8)
`) });
```

`Rectangle(3, 6).area` deve retornar `18` e refletir mudanças posteriores nas dimensões.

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

`Rectangle(3, 6).perimeter` deve retornar `18` e refletir mudanças posteriores nas dimensões.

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

`Rectangle(3, 6).diagonal` deve retornar `6.708203932499369` e refletir mudanças posteriores nas dimensões.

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

`Rectangle.area` deve ser uma propriedade somente leitura definida usando `@property`.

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

`Rectangle.perimeter` deve ser uma propriedade somente leitura definida usando `@property`.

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

`Rectangle.diagonal` deve ser uma propriedade somente leitura definida usando `@property`.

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

`Rectangle.picture` deve ser uma propriedade somente leitura definida usando `@property`.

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

`Rectangle(3, 2).picture` deve retornar a string `***\n***\n`.

```js
({ test: () => runPython(`
assert Rectangle(3, 2).picture == '***\\n***\\n'
for width, height in [(1, 4), (50, 1), (1, 50), (50, 50)]:
    assert Rectangle(width, height).picture == ('*' * width + '\\n') * height
`) });
```

`Rectangle(51, 1).picture` e `Rectangle(1, 51).picture` devem retornar a string `Too big for picture.`

```js
({ test: () => runPython(`
for width, height in [(51, 1), (1, 51), (60, 70)]:
    assert Rectangle(width, height).picture == 'Too big for picture.'
`) });
```

`Rectangle(15, 10).amount_inside(Square(5))` deve retornar `6` sem rotacionar nenhuma das formas.

```js
({ test: () => runPython(`
assert Rectangle(15, 10).amount_inside(Square(5)) == 6
`) });
```

`Rectangle(4, 8).amount_inside(Rectangle(3, 6))` deve retornar `1` sem rotacionar nenhuma das formas.

```js
({ test: () => runPython(`
assert Rectangle(4, 8).amount_inside(Rectangle(3, 6)) == 1
`) });
```

`Rectangle(2, 3).amount_inside(Rectangle(3, 6))` deve retornar `0` sem rotacionar nenhuma das formas.

```js
({ test: () => runPython(`
assert Rectangle(2, 3).amount_inside(Rectangle(3, 6)) == 0
`) });
```

`Rectangle(3, 8).amount_inside(Rectangle(4, 2))` deve retornar `0` sem rotacionar nenhuma das formas.

```js
({ test: () => runPython(`
assert Rectangle(3, 8).amount_inside(Rectangle(4, 2)) == 0
`) });
```

`Square(8).amount_inside(Rectangle(3, 2))` deve retornar `8` sem rotacionar nenhuma das formas.

```js
({ test: () => runPython(`
assert Square(8).amount_inside(Rectangle(3, 2)) == 8
`) });
```

`Square` deve herdar de `Rectangle`.

```js
({ test: () => runPython(`
assert _Node(_code).find_class("Square").inherits_from("Rectangle")
assert issubclass(Square, Rectangle)
`) });
```

`Square(5)` deve chamar `super().__init__(5, 5)` para inicializar ambas as dimensões.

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

`Square.side` deve ter um getter decorado com `@property` e um setter decorado com `@side.setter`.

```js
({ test: () => runPython(`
methods = _Node(_code).find_class("Square").find_functions("side")
assert any(method.has_decorators("property") for method in methods)
assert any(method.has_decorators("side.setter") for method in methods)
`) });
```

Atribuir `2` a `width` em `Square(5)` deve definir `width`, `height` e `side` para `2`.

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

Atribuir `2` a `height` em `Square(5)` deve definir `width`, `height` e `side` para `2`.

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

Atribuir `2` a `side` em `Square(5)` deve definir `width`, `height` e `side` para `2`.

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

`Square` deve herdar `area`, `perimeter`, `diagonal`, `picture` e `amount_inside` de `Rectangle`.

```js
({ test: () => runPython(`
for name in ['area', 'perimeter', 'diagonal', 'picture', 'amount_inside']:
    assert name not in Square.__dict__
    assert getattr(Square, name) is getattr(Rectangle, name)
`) });
```

Após definir `Square(5).side` para `2`, sua área deve ser `4`, perímetro `8`, diagonal `2.8284271247461903` e picture `**\n**\n`.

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

Instanciar `Rectangle` ou `Square` com valores não inteiros deve lançar um `TypeError` com a mensagem `Dimension must be an integer.`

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

Atribuir valores não inteiros a `width`, `height` ou `side` deve lançar um `TypeError` com a mensagem `Dimension must be an integer.` e deixar as dimensões inalteradas.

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

Instanciar `Rectangle` ou `Square` com valores menores ou iguais a zero deve lançar um `ValueError` com a mensagem `Dimension must be positive.`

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

Atribuir valores menores ou iguais a zero a `width`, `height` ou `side` deve lançar um `ValueError` com a mensagem `Dimension must be positive.` e deixar as dimensões inalteradas.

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

`str(Rectangle(5, 10))` deve retornar a string `Rectangle(width=5, height=10)`, e `str(Square(9))` deve retornar a string `Square(side=9)`.

```js
({ test: () => runPython(`
assert str(Rectangle(5, 10)) == 'Rectangle(width=5, height=10)'
assert str(Square(9)) == 'Square(side=9)'
`) });
```

Após atualizações nas dimensões, `str` deve retornar a string `Rectangle(width=7, height=2)` para um retângulo com largura `7` e altura `2`, e `Square(side=4)` para um quadrado com lado `4`.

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

`repr(Rectangle(5, 10))` deve retornar a string `Rectangle(5, 10)`, e `repr(Square(9))` deve retornar `Square(9)`.

```js
({ test: () => runPython(`
assert repr(Rectangle(5, 10)) == 'Rectangle(5, 10)'
assert repr(Square(9)) == 'Square(9)'
`) });
```

Após atualizações nas dimensões, `repr` deve retornar a string `Rectangle(7, 2)` para um retângulo com largura `7` e altura `2`, e `Square(4)` para um quadrado com lado `4`.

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
