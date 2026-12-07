---
id: 68caaaef4afb18aab8a684d4
title: الخطوة 34
challengeType: 20
dashedName: step-34
---

# --description--

حان الوقت لاختبار الـ setter الجديد. جرّب تعيين قيم غير صالحة مثل سلسلة نصية عشوائية أو المستوى الحالي (`trainee`) إلى `charlie_brown.level` وشاهد رسائل الخطأ في الطرفية.

بعد أن تنتهي من ذلك، احذف الأسطر التي تُرجع أخطاء واضبط `charlie_brown.level` على السلسلة النصية `junior`.

ثم، اطبع `charlie_brown` مرة أخرى وكما فعلت سابقًا، اطبع `Base salary: $` متبوعًا براتب `charlie_brown` منسقًا إلى منزلتين عشريتين. بهذه الطريقة، يمكنك رؤية المستوى الجديد والراتب الجديد في الطرفية.

# --hints--

يجب تعيين `charlie_brown.level` إلى السلسلة النصية `junior`.

```js
({ test: () => assert(runPython(`_Node(_code).has_stmt("charlie_brown.level = 'junior'")`)) })
```

يجب أن تطبع `charlie_brown` بعد تعيين `charlie_brown.level` إلى `junior`.

```js
({ test: () => assert(runPython(`_Node(_code).is_ordered("charlie_brown.level = 'junior'", "print(charlie_brown)")`)) })
```

يجب أن تطبع `Base salary: $` متبوعًا براتب `charlie_brown` منسقًا إلى منزلتين عشريتين بعد تعيين `charlie_brown.level` إلى `junior`.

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
