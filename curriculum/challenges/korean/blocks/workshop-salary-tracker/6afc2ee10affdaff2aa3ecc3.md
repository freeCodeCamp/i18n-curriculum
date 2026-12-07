---
id: 6afc2ee10affdaff2aa3ecc3
title: 41단계
challengeType: 20
dashedName: step-41
---

# --description--

이제 `charlie_brown`에게 급여 인상을 해주세요. 코드 맨 아래에 `charlie_brown.salary`를 `2550.5`로 설정하세요. 그런 다음 `New salary: $`를 출력하고 `charlie_brown`의 급여를 소수점 둘째 자리까지 형식화해서 출력하세요.

그렇게 한 후 터미널을 확인하세요. `.2f`는 항상 소수점 둘째 자리까지 표시하기 때문에 `New salary: $2550.5` 대신 `New salary: $2550.50`이 보일 거예요.

이로써 월급 추적기 워크숍이 완료되었습니다!

# --hints--

코드 맨 아래에 `charlie_brown.salary`를 `2550.5`로 설정하세요.

```js
({ test: () => assert(runPython(`_Node(_code).has_stmt("charlie_brown.salary = 2550.5")`)) })
```

`charlie_brown`의 월급은 `junior`로 레벨이 변경된 후 `2550.5`여야 합니다.

```js
({ test: () => runPython(`
  assert charlie_brown.level == 'junior'
  assert charlie_brown.salary == 2550.5
`) })
```

설정한 후 `New salary: $`를 출력하고 `charlie_brown`의 급여를 소수점 둘째 자리까지 형식화해서 출력하세요.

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
