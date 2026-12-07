---
id: 68f1196f0fedc6f6ecc9aba6
title: Paso 4
challengeType: 20
dashedName: step-4
---

# --description--

En Python, una pista de tipo de retorno indica el tipo de retorno esperado de una función o método. Esto lo haces agregando `-> return_type` después de la lista de parámetros en la definición del método.

Aquí tienes un ejemplo de un método con indicaciones de tipo tanto para el parámetro como para el valor de retorno cuyo tipo de retorno es `bool`:

```py
def example_method(self, value: int) -> bool:
    pass
```

Otros indicios de tipo de retorno que podrías usar incluyen `str`, `None`, `float` y más.

En el método `__init__` existente, agrega una pista de tipo de retorno de `None` ya que el método `__init__` es un inicializador cuyo valor de retorno debe ser `None`.

# --hints--

Tu método `__init__` debe tener una indicación de tipo de retorno de `None`.

```js
({
  test: () => runPython(`assert _Node(_code).find_class("Product").find_function("__init__").has_returns("None")`)
})
```

# --seed--

## --seed-contents--

```py
class Product:
--fcc-editable-region--
    def __init__(self, name: str, price: float):
--fcc-editable-region--
        self.name = name
        self.price = price

    def __str__(self):
        return f'{self.name} - ${self.price:.2f}'
```
