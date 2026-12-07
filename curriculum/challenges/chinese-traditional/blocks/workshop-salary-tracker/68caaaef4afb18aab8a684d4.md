---
id: 68caaaef4afb18aab8a684d4
title: 步驟 34
challengeType: 20
dashedName: step-34
---

# --description--

現在是測試你新的設值函式的時候了。試著將無效的值，例如隨機字串或目前的層次（`trainee`）指定給 `charlie_brown.level`，並在終端機中查看錯誤訊息。

完成後，移除引發錯誤的程式碼行，並將 `charlie_brown.level` 設為字串 `junior`。

接著，再次列印 `charlie_brown`，並且像之前一樣，列印 `Base salary: $`，後面接著以兩位小數格式列印 `charlie_brown` 的薪資。這樣你就能在終端機看到新的層次和新的薪資。

# --hints--

你應該將 `charlie_brown.level` 設定為字串 `junior`。

```js
({ test: () => assert(runPython(`_Node(_code).has_stmt("charlie_brown.level = 'junior'")`)) })
```

你應該在將 `charlie_brown.level` 設為 `junior` 後列印 `charlie_brown`。

```js
({ test: () => assert(runPython(`_Node(_code).is_ordered("charlie_brown.level = 'junior'", "print(charlie_brown)")`)) })
```

你應該在將 `charlie_brown.level` 設為 `junior` 後，列印 `Base salary: $`，後面接著以兩位小數格式列印 `charlie_brown` 的薪資。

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
