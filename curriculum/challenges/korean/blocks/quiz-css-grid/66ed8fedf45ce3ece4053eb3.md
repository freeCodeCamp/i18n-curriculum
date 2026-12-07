---
id: 66ed8fedf45ce3ece4053eb3
title: CSS 그리드 퀴즈
challengeType: 8
dashedName: quiz-css-grid
---

# --description--

퀴즈를 통과하려면 아래 20문제 중 최소 18문제를 올바르게 답하세요.

# --quizzes--

## --quiz--

### --question--

#### --text--

CSS 그리드란 무엇인가요?

#### --distractors--

웹사이트에서 표를 표시하는 데 사용되는 방법입니다.

---

이미지를 타일처럼 배열하는 방법입니다.

---

HTML 요소 주위에 윤곽선을 표시하는 방법입니다.

#### --answer--

HTML 문서에 2차원 레이아웃을 제공하는 방법입니다.

### --question--

#### --text--

그리드 컨테이너를 만드는 올바른 방법은 무엇인가요?

#### --distractors--

`display: grid-area;`

---

`grid: grid-template;`

---

`grid-template: set;`

#### --answer--

`display: grid;`

### --question--

#### --text--

`grid-template-columns` 속성은 무엇을 하나요?

#### --distractors--

그리드 컨테이너에 두 개의 열과 세 개의 행을 정의합니다.

---

그리드 레이아웃의 모든 열을 고정 길이로 설정합니다.

---

두 열로 된 그리드 레이아웃 컨테이너를 만듭니다.

#### --answer--

그리드 레이아웃에서 열의 개수를 정의합니다.

### --question--

#### --text--

`grid-template-rows` 속성은 무엇을 하나요?

#### --distractors--

그리드 항목의 크기와 위치를 지정합니다.

---

새로운 그리드 행을 만들기 위한 템플릿을 생성합니다.

---

그리드 컨테이너에서 기본 행 크기를 지정합니다.

#### --answer--

그리드 레이아웃에서 각 행의 개수와 높이를 지정합니다.

### --question--

#### --text--

`minmax()` 함수는 무엇을 하나요?

#### --distractors--

사용 가능한 공간에 따라 첫 번째 값과 두 번째 값 사이를 전환합니다.

---

두 입력값의 평균을 반환합니다.

---

전체 화면 모드에서 브라우저가 요소의 최소 크기를 설정합니다.

#### --answer--

트랙의 최소 및 최대 크기를 설정합니다.

### --question--

#### --text--

`column-gap`와 `row-gap` 속성의 축약형은 무엇인가요?

#### --distractors--

`gap-column-row`

---

`gutters`

---

`grid-space`

#### --answer--

`gap`

### --question--

#### --text--

암시적 그리드와 명시적 그리드의 차이는 무엇인가요?

#### --distractors--

암시적 그리드는 `grid-template-columns` 속성을 사용하고, 명시적 그리드는 `grid-template-rows` 속성을 사용합니다.

---

명시적 그리드는 `grid-template-columns` 속성을 사용하고, 암시적 그리드는 `grid-template-rows` 속성을 사용합니다.

---

암시적 그리드는 `grid-template-columns` 또는 `grid-template-rows` 속성으로 열과 행을 만들고, 명시적 그리드에서는 추가 열과 행이 자동으로 생성됩니다.

#### --answer--

명시적 그리드는 `grid-template-columns` 또는 `grid-template-rows` 속성으로 열과 행을 만들고, 암시적 그리드에서는 추가 열과 행이 자동으로 생성됩니다.

### --question--

#### --text--

그리드 컨테이너 내 공간의 분수를 나타내는 단위는 무엇인가요?

#### --distractors--

`fractional`

---

`frac`

---

`f`

#### --answer--

`fr`

### --question--

#### --text--

그리드 선이란 무엇인가요?

#### --distractors--

행과 열의 축약형입니다.

---

그리드 요소의 윤곽선입니다.

---

그리드 열과 행이 생성되는 선입니다.

#### --answer--

각 그리드 항목이 시작하고 끝나는 선입니다.

### --question--

#### --text--

`grid-column` 속성은 무엇을 하나요?

#### --distractors--

적용된 요소의 자식으로 새로운 그리드 요소를 추가합니다.

---

그리드 항목 내 텍스트를 수직으로 정렬합니다.

---

그리드 컨테이너에 두 개의 열을 설정합니다.

#### --answer--

그리드 항목이 시작하고 끝날 그리드 선을 지정합니다.

### --question--

#### --text--

같은 너비의 네 개 열을 만드는 방법은 무엇인가요?

#### --distractors--

`grid-template-columns: repeat(4);`

---

`grid-template-columns: repeat(1, 4);`

---

`grid-template-columns: repeat(1fr, 4);`

#### --answer--

`grid-template-columns: repeat(4, 1fr);`

### --question--

#### --text--

`grid-template-areas` 속성은 무엇을 하나요?

#### --distractors--

그리드 컨테이너 내에서 항목이 시작하는 위치를 지정합니다.

---

컨테이너 내 트랙 사이의 간격을 만듭니다.

---

트랙 목록에서 섹션을 반복하는 데 사용됩니다.

#### --answer--

그리드에서 위치시킬 항목에 이름을 부여하는 데 사용됩니다.

### --question--

#### --text--

`grid-auto-flow` 속성은 무엇을 하나요?

#### --distractors--

그리드 항목이 표시되는 순서를 제어합니다.

---

그리드 요소 사이 간격을 조절합니다.

---

요소가 그리드에 맞게 자동 조절됩니다.

#### --answer--

자동 배치된 요소가 그리드에 삽입되는 방식을 제어합니다.

### --question--

#### --text--

`grid-template-areas` 속성을 올바르게 사용하는 방법은 무엇인가요?

#### --distractors--

```css
.container {
  display: grid;
  grid-template-columns: 200px 1fr; 
  grid-template-rows: auto 1fr auto; 
  grid-template-areas: set(
    "header header"
    "sidebar main"
    "footer footer" 
  );
  gap: 20px; 
}
```

---

```css
.container {
  display: grid;
  grid-template-columns: 200px 1fr; 
  grid-template-rows: auto 1fr auto; 
  grid-template-areas: apply(
    "header header"
    "sidebar main"
    "footer footer" 
  );
  gap: 20px; 
}
```

---

```css
.container {
  display: grid;
  grid-template-columns: 200px 1fr; 
  grid-template-rows: auto 1fr auto; 
  grid-template-areas: set-areas;
  gap: 20px; 
}
```

#### --answer--

```css
.container {
  display: grid;
  grid-template-columns: 200px 1fr; 
  grid-template-rows: auto 1fr auto; 
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer"; 
  gap: 20px; 
}
```

### --question--

#### --text--

`grid-auto-flow` 속성을 올바르게 사용하는 방법은 무엇인가요?

#### --distractors--

```css
.social-icons {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-flow: none;
  grid-auto-columns: 1fr;
}
```

---

```css
.social-icons {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-flow: allow;
  grid-auto-columns: 1fr;
}
```

---

```css
.social-icons {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-flow: set;
  grid-auto-columns: 1fr;
}
```

#### --answer--

```css
.social-icons {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
}
```

### --question--

#### --text--

다음 중 유효하지 않은 그리드 속성은 무엇인가요?

#### --distractors--

`gap`

---

`grid-column`

---

`grid-template-columns`

#### --answer--

`grid-set`

### --question--

#### --text--

그리드 요소 내부 항목을 가운데 정렬하는 데 사용할 수 있는 속성은 무엇인가요?

#### --distractors--

`allow-items`

---

`set-items`

---

`center-items`

#### --answer--

`align-items`

### --question--

#### --text--

`grid-auto-columns` 속성에 사용할 수 있는 올바른 값은 무엇인가요?

#### --distractors--

`grid-auto-columns: unset-grid;`

---

`grid-auto-columns: revert-grid;`

---

`grid-auto-columns: set-content(20%);`

#### --answer--

`grid-auto-columns: 1fr;`

### --question--

#### --text--

그리드 트랙이란 무엇인가요?

#### --distractors--

행과 열의 축약형입니다.

---

그리드 항목의 움직임을 애니메이션할 수 있는 선입니다.

---

각 그리드 항목이 시작하고 끝나는 선입니다.

#### --answer--

인접한 두 그리드 선 사이의 공간입니다.

### --question--

#### --text--

`minmax()` 함수를 올바르게 사용하는 방법은 무엇인가요?

#### --distractors--

```css
.container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: minmax(apply);
}
```

---

```css
.container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: minmax();
}
```

---

```css
.container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: minmax(set);
}
```

#### --answer--

```css
.container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: minmax(150px, auto);
}
```

## --quiz--

### --question--

#### --text--

`grid-template-areas`로 정의된 레이아웃 내에서 그리드 항목을 어떻게 위치시키나요?

#### --distractors--

`grid-template-rows`와 `grid-template-columns`을 사용해 항목의 크기와 위치를 직접 정의합니다.

---

`grid-area` 속성을 사용해 행과 열의 시작과 끝 위치를 지정합니다.

---

`grid-area`와 명시적 픽셀 좌표를 모두 설정합니다.

#### --answer--

항목의 `grid-area` 속성에 명명된 영역을 할당합니다.

### --question--

#### --text--

`grid-auto-rows` 속성은 무엇을 제어하나요?

#### --distractors--

명시적으로 정의된 행의 높이입니다.

---

그리드 열의 최대 너비입니다.

---

행 사이 간격입니다.

#### --answer--

암시적으로 생성된 행의 크기입니다.

### --question--

#### --text--

그리드 항목이 여러 행에 걸치도록 하려면 어떤 속성을 사용하나요?

#### --distractors--

`grid-row-span`

---

`row-span`

---

`span-rows`

#### --answer--

`grid-row`

### --question--

#### --text--

명시적 그리드를 정의하는 것은 무엇인가요?

#### --distractors--

내용에 맞게 자동으로 생성된 트랙입니다.

---

`fr` 단위로 정의된 트랙입니다.

---

`grid-auto-flow`으로 추가된 트랙입니다.

#### --answer--

`grid-template-columns` 또는 `grid-template-rows`로 명시적으로 설정된 트랙입니다.

### --question--

#### --text--

`grid-auto-flow`에 어떤 값을 주면 새 항목이 열을 먼저 채우게 되나요?

#### --distractors--

`row`

---

`vertical`

---

`row dense`

#### --answer--

`column`

### --question--

#### --text--

`grid-template-areas`의 목적은 무엇인가요?

#### --distractors--

암시적 트랙을 자동 생성합니다.

---

`fr` 단위를 대체합니다.

---

`z-index` 값을 설정합니다.

#### --answer--

항목을 명명된 그리드 영역에 시각적으로 매핑합니다.

### --question--

#### --text--

그리드 항목을 2열 선에서 시작해 4열 선에서 끝나도록 하려면 어떻게 하나요?

#### --distractors--

`grid-column: 2 / span 4;`

---

`grid-column: start 2 / end 4;`

---

`grid-column: from 2 to 4;`

#### --answer--

`grid-column: 2 / 4;`

### --question--

#### --text--

`grid-template-columns: 1fr 2fr 1fr`의 효과는 무엇인가요?

#### --distractors--

세 개의 같은 너비 열을 만듭니다.

---

가운데 열을 다른 열보다 세 배 넓게 만듭니다.

---

모든 열을 정확히 `1fr` 너비로 강제합니다.

#### --answer--

가운데 열이 양쪽 열보다 두 배 넓은 세 개의 열을 만듭니다.

### --question--

#### --text--

3개의 같은 너비 열과 그 사이에 `20px` 간격을 가진 그리드를 만드는 방법은 무엇인가요?

#### --distractors--

```css
.container {
  display: grid;
  grid-template: repeat(3, 1fr) / 20px;
} 
```

---

```css
.container {
  display: grid;
  grid: 1fr 1fr 1fr / gap 20px;
}
```

---

```css
.container {
  display: grid;
  grid-template-columns: 20px 1fr 1fr 1fr;
}
```

#### --answer--

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
```

### --question--

#### --text--

`grid-template-columns`와 함께 사용될 때 `repeat(3, minmax(100px, 1fr))`는 무엇을 만드나요?

#### --distractors--

`100px`보다 커질 수 없는 세 개의 열입니다.

---

고정된 `100px` 너비의 세 개 열입니다.

---

최대 높이가 `1fr`인 세 개 행입니다.

#### --answer--

비례적으로 커지지만 `100px` 이하로 줄어들지 않는 세 개 열입니다.

### --question--

#### --text--

암시적 그리드에 관한 올바른 설명은 무엇인가요?

#### --distractors--

암시적 그리드는 `gap` 속성을 무시합니다.

---

암시적 트랙은 `grid-template-areas`로 정의해야 합니다.

---

암시적 트랙은 `grid-auto-flow` 속성만으로 생성할 수 있습니다.

#### --answer--

내용이 명시적 트랙에 맞지 않을 때 암시적 트랙이 생성됩니다.

### --question--

#### --text--

CSS 그리드에서 `place-items` 속성은 무엇을 하나요?

#### --distractors--

사용 가능한 공간에 따라 그리드 항목 크기를 자동으로 설정합니다.

---

그리드 템플릿의 열과 행 정의를 제어합니다.

---

컨테이너 내 그리드 항목의 순서를 조절합니다.

#### --answer--

그리드 항목을 블록 축과 인라인 축 모두에서 정렬하는 축약형입니다.

### --question--

#### --text--

다음 CSS가 하는 일은 무엇인가요?

```css
.container {
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
}
```

#### --distractors--

컨테이너를 고정된 `150px` 너비 열로 만들고 오버플로우가 발생합니다.

---

내용과 상관없이 정확히 `1fr` 너비 열을 만듭니다.

---

각 행에 가능한 한 많은 `150px` 열을 채우고, 채울 아이템이 부족할 때는 빈 트랙을 예약합니다.

#### --answer--

최소 `150px` 너비를 가진 유연한 열을 만들고 공간이 부족하면 축소합니다.

### --question--

#### --text--

비대칭 그리드 레이아웃을 만드는 방법은 무엇인가요?

#### --distractors--

`fr` 단위만 사용합니다.

---

`grid-template-columns`에서 서로 다른 길이 단위를 혼합합니다.

---

`grid-asymmetric: true`을 설정합니다.

#### --answer--

각 트랙에 대해 서로 다른 크기를 정의합니다.

### --question--

#### --text--

`grid-column-start: 2`이 그리드 항목에 하는 일은 무엇인가요?

#### --distractors--

2열에 걸치게 만듭니다.

---

2픽셀만큼 오프셋합니다.

---

두 번째 행 선에서 시작하게 만듭니다.

#### --answer--

두 번째 열 선에서 시작하도록 만듭니다.

### --question--

#### --text--

그리드 트랙에서 오버플로우 동작을 제어하려면 어떤 속성을 사용하나요?

#### --distractors--

`grid-overflow`

---

`track-sizing`

---

`fit-content`

#### --answer--

`minmax()`

### --question--

#### --text--

다음 코드의 결과는 무엇일까요?

```css
.container {
  display: grid;
  grid-template-columns: 100px 1fr 2fr;
  grid-template-rows: auto 150px;
  gap: 10px;
}
```

#### --distractors--

컨테이너는 같은 너비의 세 열과 각각 `150px` 높이인 두 행을 가집니다.

---

컨테이너는 모두 `100px` 너비인 세 열과 각각 `150px` 높이인 두 행을 가집니다.

---

컨테이너는 각각 `1fr` 높이인 두 행을 가집니다.

#### --answer--

컨테이너는 100px, `1fr`, `2fr` 너비의 세 열과 auto와 `150px` 높이인 두 행을 가집니다.

### --question--

#### --text--

그리드 항목이 모든 행을 차지하도록 하려면 어떻게 하나요?

#### --distractors--

`grid-row: full;`

---

`grid-row: auto / -1;`

---

`grid-row: 1 / span infinite;`

#### --answer--

`grid-row: 1 / -1;`

### --question--

#### --text--

그리드 항목의 블록 축 정렬을 제어하는 속성은 무엇인가요?

#### --distractors--

`justify-items`

---

`place-items`

---

`align-content`

#### --answer--

`align-items`

### --question--

#### --text--

그리드가 변경되어도 그리드 항목이 첫 번째 열에 머무르게 하려면 어떻게 해야 하나요?

#### --distractors--

`grid-column: fixed;`

---

`grid-column: first;`

---

`grid-lock: column;`

#### --answer--

`grid-column: 1;`
