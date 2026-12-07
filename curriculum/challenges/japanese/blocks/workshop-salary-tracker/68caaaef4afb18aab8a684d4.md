---
id: 68caaaef4afb18aab8a684d4
title: ステップ 34
challengeType: 20
dashedName: step-34
---

# --description--

新しいセッターをテストする時間です。`charlie_brown.level`にランダムな文字列や現在のレベル（`trainee`）などの無効な値を代入して、ターミナルに表示されるエラーメッセージを確認してください。

それができたら、エラーを発生させている行を削除し、`charlie_brown.level` に文字列の `junior` を設定してください。

その後、`charlie_brown`を再度出力し、前と同様に`Base salary: $`を出力してから、`charlie_brown`の給与を小数点以下2桁でフォーマットして出力してください。これで、新しいレベルと新しい給与をターミナルで確認できます。

# --hints--

`charlie_brown.level`に文字列`junior`を代入してください。

```js
({ test: () => assert(runPython(`_Node(_code).has_stmt("charlie_brown.level = 'junior'")`)) })
```

`charlie_brown.level`を`junior`に代入した後、`charlie_brown`を出力してください。

```js
({ test: () => assert(runPython(`_Node(_code).is_ordered("charlie_brown.level = 'junior'", "print(charlie_brown)")`)) })
```

`charlie_brown.level`を`junior`に代入した後、`Base salary: $`を出力し、その後に`charlie_brown`の給与を小数点以下2桁でフォーマットして出力してください。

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
