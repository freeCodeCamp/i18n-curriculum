---
id: 69cc1a8ddaa61c4ebd2b6d4e
title: 13단계
challengeType: 0
dashedName: step-13
---

# --description--

모든 입력 데이터가 유효성 검사를 통과했으니, 이후 사용을 위해 저장할 수 있습니다.

JavaScript에서 객체는 관련 데이터를 함께 묶는 데 사용됩니다. 이 경우 사용자의 이름과 나이는 같은 사용자에 속하므로, 하나의 객체에 저장하는 것이 합리적입니다.

`try` 블록 안에서 `name`과 `age`를 속성으로 가진 `user`라는 `const` 객체를 선언하세요. 이렇게 하면 입력 유효성 검사가 성공했을 때만 `user`가 생성됩니다.

# --hints--

`try` 블록 안에서 `user`를 객체로 설정한 `const`로 선언하세요.

```js
assert.match(
  __helpers.removeJSComments(code),
  /try\s*\{(?:(?!catch)[\s\S])*?const\s+user\s*=\s*\{[\s\S]*?\}/
);
```

`user` 객체에는 `name` 변수의 값을 가진 `"name"` 속성이 포함되어야 합니다.

```js
const noCommentsCode = __helpers.removeJSComments(code)
const objectMatch = noCommentsCode.match(
  /const\s+user\s*=\s*(\{(?:[^{}]|\{[^{}]*\})*\})/
);
assert.exists(objectMatch);
//const explorer = await __helpers.Explorer(`const user = ${objectMatch[1]}`);
//const { name } = explorer.variables.user.value.objectProps;
//assert.isTrue(name?.value.matches("name"));
const obj = new Function("name", "age", "return " + objectMatch[1])("Alice", "20");
assert.strictEqual(obj.name, "Alice");
```

`user` 객체에는 `age` 변수의 값을 가진 `"age"` 속성이 포함되어야 합니다.

```js
const noCommentsCode = __helpers.removeJSComments(code)
const objectMatch = noCommentsCode.match(
  /const\s+user\s*=\s*(\{(?:[^{}]|\{[^{}]*\})*\})/
);
assert.exists(objectMatch);
//const explorer = await __helpers.Explorer(`const user = ${objectMatch[1]}`);
//const { age } = explorer.variables.user.value.objectProps;
//assert.isTrue(age?.value.matches("age"));
const obj = new Function("name", "age", "return " + objectMatch[1])("Alice", "20");
assert.strictEqual(obj.age, "20");
```

# --seed--

## --seed-contents--

```js
const nameInput = document.getElementById("name-input");
const ageInput = document.getElementById("age-input");
const btn = document.getElementById("submit-btn");
const result = document.getElementById("result");

console.clear();

console.dir(nameInput);
console.dir(ageInput);

btn.addEventListener("click", registerUser);

function registerUser() {
  console.log("Button clicked");
  
  const name = nameInput.value;
  const age = ageInput.value;
  const ageNum = Number(age);

  console.log("Name:", name);
  console.log("Age:", age);

  try {
    if (name.trim() === "") {
      throw new Error("Name is required");
    }
    if (age.trim() === "") {
      throw new Error("Age is required");
    }
    if (!Number.isInteger(ageNum) || ageNum < 13) {
      throw new Error("Invalid value for age");
    }

--fcc-editable-region--
    
--fcc-editable-region--

    result.textContent = "Registration successful";
  } catch (error) {
    console.error(error.message);
    result.textContent = error.message;
  }
}
```

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>User Registration Form</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>

  <body>
    <main>
      <h1>User Registration</h1>

      <form aria-labelledby="registration-heading">
        <fieldset>
          <legend id="registration-heading">Register a new user</legend>

          <label for="name-input">Name</label>
          <input
            type="text"
            id="name-input"
            name="name"
            placeholder="Enter your name"
            autocomplete="name"
            required
          />

          <label for="age-input">Age</label>
          <input
            type="number"
            id="age-input"
            name="age"
            placeholder="Enter your age"
            inputmode="numeric"
            min="13"
            required
            aria-describedby="age-help"
          />
          <p id="age-help">Users must be at least 13 years old.</p>

          <button type="button" id="submit-btn">Register</button>
        </fieldset>
      </form>

      <p id="result" aria-live="polite" aria-atomic="true"></p>
    </main>

    <script src="./script.js"></script>
  </body>
</html>
```

```css
body {
  font-family: Arial, sans-serif;
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: start center;
  padding: 40px 16px;
  background-color: #0a0a23;
  color: #f5f6f7;
}

main {
  width: min(100%, 28rem);
}

h1 {
  margin: 0 0 1rem;
  text-align: center;
}

form {
  text-align: left;
}

fieldset {
  margin: 0;
  padding: 2.5rem;
  border: 1px solid #3b3b4f;
  border-radius: 0.5rem;
  background-color: #1b1b32;
}

legend {
  padding: 0 0.5rem;
  font-weight: 700;
}

label {
  display: block;
  margin-top: 1rem;
  margin-bottom: 0.375rem;
  font-weight: 600;
}

label:first-of-type {
  margin-top: 0;
}

input {
  display: block;
  width: 100%;
  padding: 8px;
  border: 1px solid #d0d0d5;
  border-radius: 0.25rem;
  background-color: #0a0a23;
  color: #f5f6f7;
}

input::placeholder {
  color: #d0d0d5;
}

button {
  margin-top: 1rem;
  padding: 8px 12px;
  cursor: pointer;
  border: 2px solid #ffac33;
  background-image: linear-gradient(#fecc4c, #ffac33);
  transition: all 0.1s ease-in-out;
}

input:focus-visible,
button:focus-visible {
  outline: 3px solid #99c9ff;
  outline-offset: 2px;
}

button:hover {
  background-image: linear-gradient(#ffcc4c);
}

button:active {
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.4);
}

#age-help {
  margin: 0.5rem 0 0;
  font-size: 0.875rem;
  color: #dfdfe2;
}

#result {
  min-height: 1.5rem;
  margin-top: 20px;
  font-weight: 600;
  text-align: center;
}
```
