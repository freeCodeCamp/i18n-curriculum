---
id: 68caaaef4afb18aab8a684d4
title: 34단계
challengeType: 20
dashedName: step-34
---

# --description--

새로운 setter를 테스트할 시간입니다. `charlie_brown.level`에 무작위 문자열이나 현재 레벨인 `trainee` 같은 잘못된 값을 할당해 보고 터미널에 나타나는 오류 메시지를 확인하세요.

그렇게 했으면, 오류를 발생시키는 줄을 제거하고 `charlie_brown.level`을 문자열 `junior`로 설정하세요.

그다음, `charlie_brown`을 다시 출력하고 이전과 같이 `Base salary: $`를 출력한 뒤 `charlie_brown`의 급여를 소수점 둘째 자리까지 포맷해서 출력하세요. 이렇게 하면 터미널에서 새로운 레벨과 새로운 급여를 확인할 수 있습니다.

# --hints--

`charlie_brown.level`에 문자열 `junior`을 할당해야 합니다.

```js
({ test: () => assert(runPython(`_Node(_code).has_stmt("charlie_brown.level = 'junior'")`)) })
```

`charlie_brown.level`을 `junior`로 설정한 후 `charlie_brown`을 출력하세요.

```js
({ test: () => assert(runPython(`_Node(_code).is_ordered("charlie_brown.level = 'junior'", "print(charlie_brown)")`)) })
```

`charlie_brown.level`을 `junior`로 설정한 후 `Base salary: $`를 출력하고 이어서 `charlie_brown`의 급여를 소수점 둘째 자리까지 포맷해서 출력하세요.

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
