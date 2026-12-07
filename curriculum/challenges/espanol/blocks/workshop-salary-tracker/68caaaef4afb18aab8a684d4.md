---
id: 68caaaef4afb18aab8a684d4
title: Paso 34
challengeType: 20
dashedName: step-34
---

# --description--

Es hora de probar tu nuevo setter. Intenta asignar valores inválidos como una cadena aleatoria o el nivel actual (`trainee`) a `charlie_brown.level` y observa los mensajes de error en la terminal.

Una vez que hayas hecho eso, elimina las líneas que generan errores y asigna a `charlie_brown.level` la cadena `junior`.

Luego, imprime `charlie_brown` de nuevo y, como hiciste antes, imprime `Base salary: $` seguido del salario de `charlie_brown` formateado a dos decimales. Así podrás ver el nuevo nivel y el nuevo salario en la terminal.

# --hints--

Debes establecer `charlie_brown.level` en la cadena `junior`.

```js
({ test: () => assert(runPython(`_Node(_code).has_stmt("charlie_brown.level = 'junior'")`)) })
```

Debes imprimir `charlie_brown` después de asignar `charlie_brown.level` a `junior`.

```js
({ test: () => assert(runPython(`_Node(_code).is_ordered("charlie_brown.level = 'junior'", "print(charlie_brown)")`)) })
```

Debes imprimir `Base salary: $` seguido del salario de `charlie_brown` formateado a dos decimales después de asignar `charlie_brown.level` a `junior`.

```js
({ test: () => assert(runPython(`_Node(_code).is_ordered("charlie_brown.level = 'junior'", "print(charlie_brown)", "print(f'Base salary: \${charlie_brown.salary:.2f}')")`)) })
```

# --seed--

## --seed-contents--

```py
class Employee:
    _base_salaries = {
        'trainee': 1000,
        'junior': 2000,
        'mid-level': 3000,
        'senior': 4000,
    }

    def __init__(self, name, level):
        self.name = name
        self.level = level
        self._salary = Employee._base_salaries[level]

    def __str__(self):
        return f'{self.name}: {self.level}'

    def __repr__(self):
        return f'Employee({self.name!r}, {self.level!r})'

    @property
    def name(self):
        return self._name

    @name.setter
    def name(self, new_name):
        if not isinstance(new_name, str):
            raise TypeError("'name' must be a string.")
        self._name = new_name

    @property
    def level(self):
        return self._level

    @level.setter
    def level(self, new_level):
        if not isinstance(new_level, str):
            raise TypeError("'level' must be a string.")
        if new_level not in Employee._base_salaries:
            raise ValueError(f"Invalid value '{new_level}' for 'level' attribute.")
        if hasattr(self, '_level'):
            if new_level == self.level:
                raise ValueError(f"'{self.level}' is already the selected level.")
            if Employee._base_salaries[new_level] < Employee._base_salaries[self.level]:
                raise ValueError("Cannot change to lower level.")
        self._level = new_level
        self._salary = Employee._base_salaries[new_level]

    @property
    def salary(self):
        return self._salary

charlie_brown = Employee('Charlie Brown', 'trainee')
print(charlie_brown)
print(f'Base salary: ${charlie_brown.salary:.2f}')
--fcc-editable-region--

--fcc-editable-region--

```
