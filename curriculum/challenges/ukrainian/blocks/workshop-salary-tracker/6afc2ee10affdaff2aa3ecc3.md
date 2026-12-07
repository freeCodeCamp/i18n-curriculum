---
id: 6afc2ee10affdaff2aa3ecc3
title: Крок 41
challengeType: 20
dashedName: step-41
---

# --description--

Тепер настав час підвищити зарплату `charlie_brown`. Внизу свого коду встановіть `charlie_brown.salary` рівним `2550.5`. Потім виведіть `New salary: $`, а далі зарплату `charlie_brown`, відформатовану до двох десяткових знаків.

Після цього подивіться на термінал. Ви побачите `New salary: $2550.50` замість `New salary: $2550.5`, тому що `.2f` завжди показує два десяткові знаки.

На цьому ваше практичне заняття зі слідкування за зарплатою завершене!

# --hints--

Ви повинні встановити `charlie_brown.salary` на `2550.5` внизу вашого коду.

```js
({ test: () => assert(runPython(`_Node(_code).has_stmt("charlie_brown.salary = 2550.5")`)) })
```

Зарплата `charlie_brown` має бути `2550.5` після зміни рівня на `junior`.

```js
({ test: () => runPython(`
  assert charlie_brown.level == 'junior'
  assert charlie_brown.salary == 2550.5
`) })
```

Ви повинні вивести `New salary: $`, а далі зарплату `charlie_brown`, відформатовану до двох десяткових знаків після того, як встановите її.

```js
({ test: () => assert(runPython(`_Node(_code).is_ordered("charlie_brown.salary = 2550.5", "print(f'New salary: \${charlie_brown.salary:.2f}')")`)) })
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
        self.salary = Employee._base_salaries[new_level]

    @property
    def salary(self):
        return self._salary

    @salary.setter
    def salary(self, new_salary):
        if not isinstance(new_salary, (int, float)):
            raise TypeError("'salary' must be a number.")
        if new_salary < Employee._base_salaries[self.level]:
            raise ValueError(f'Salary cannot be lower than minimum salary ${Employee._base_salaries[self.level]:.2f}.')
        self._salary = new_salary

charlie_brown = Employee('Charlie Brown', 'trainee')
print(charlie_brown)
print(f'Base salary: ${charlie_brown.salary:.2f}')

charlie_brown.level = 'junior'
print(charlie_brown)
print(f'Base salary: ${charlie_brown.salary:.2f}')

--fcc-editable-region--

--fcc-editable-region--
```

# --solutions--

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
        self.salary = Employee._base_salaries[new_level]

    @property
    def salary(self):
        return self._salary

    @salary.setter
    def salary(self, new_salary):
        if not isinstance(new_salary, (int, float)):
            raise TypeError("'salary' must be a number.")
        if new_salary < Employee._base_salaries[self.level]:
            raise ValueError(f'Salary cannot be lower than minimum salary ${Employee._base_salaries[self.level]:.2f}.')
        self._salary = new_salary

charlie_brown = Employee('Charlie Brown', 'trainee')
print(charlie_brown)
print(f'Base salary: ${charlie_brown.salary:.2f}')

charlie_brown.level = 'junior'
print(charlie_brown)
print(f'Base salary: ${charlie_brown.salary:.2f}')

charlie_brown.salary = 2550.5
print(f'New salary: ${charlie_brown.salary:.2f}')
```
