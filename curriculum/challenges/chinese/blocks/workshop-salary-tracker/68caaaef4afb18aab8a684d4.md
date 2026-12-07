---
id: 68caaaef4afb18aab8a684d4
title: 步骤 34
challengeType: 20
dashedName: step-34
---

# --description--

现在是测试你新建的 setter 的时候了。尝试将无效值，比如随机字串或当前等级（`trainee`），赋值给 `charlie_brown.level`，并在终端查看错误信息。

完成后，删除引发误差的代码行，并将 `charlie_brown.level` 设置为字串 `junior`。

然后，再次打印 `charlie_brown`，并像之前一样打印 `Base salary: $`，后面跟着格式化为两位小数的 `charlie_brown` 薪水。这样你就能在终端看到新的等级和新的薪水。

# --hints--

你应该将 `charlie_brown.level` 设置为字串 `junior`。

```js
({ test: () => assert(runPython(`_Node(_code).has_stmt("charlie_brown.level = 'junior'")`)) })
```

你应该在将 `charlie_brown.level` 赋值为 `junior` 后打印 `charlie_brown`。

```js
({ test: () => assert(runPython(`_Node(_code).is_ordered("charlie_brown.level = 'junior'", "print(charlie_brown)")`)) })
```

你应该在将 `charlie_brown.level` 赋值为 `junior` 后打印 `Base salary: $`，后面跟着格式化为两位小数的 `charlie_brown` 薪水。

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
