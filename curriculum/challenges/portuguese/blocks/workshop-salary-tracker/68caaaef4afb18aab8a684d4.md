---
id: 68caaaef4afb18aab8a684d4
title: Passo 34
challengeType: 20
dashedName: step-34
---

# --description--

É hora de testar seu novo setter. Tente atribuir valores inválidos, como uma string aleatória ou o nível atual (`trainee`), a `charlie_brown.level` e veja as mensagens de erro no terminal.

Depois de fazer isso, remova as linhas que geram erros e defina `charlie_brown.level` para a string `junior`.

Depois, imprima `charlie_brown` novamente e, como fez antes, imprima `Base salary: $` seguido do salário de `charlie_brown` formatado com duas casas decimais. Assim, você pode ver o novo nível e o novo salário no terminal.

# --hints--

Você deve definir `charlie_brown.level` para a string `junior`.

```js
({ test: () => assert(runPython(`_Node(_code).has_stmt("charlie_brown.level = 'junior'")`)) })
```

Você deve imprimir `charlie_brown` depois de atribuir `junior` a `charlie_brown.level`.

```js
({ test: () => assert(runPython(`_Node(_code).is_ordered("charlie_brown.level = 'junior'", "print(charlie_brown)")`)) })
```

Você deve imprimir `Base salary: $` seguido do salário de `charlie_brown` formatado com duas casas decimais depois de atribuir `junior` a `charlie_brown.level`.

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
