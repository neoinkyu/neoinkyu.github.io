# ingu | Personal Portfolio

> 경험에 기술을 더하고, 아이디어를 현실로 만듭니다.

## 1. 프로젝트 개요

### 1.1 프로젝트 소개

실무 경험과 기술 역량, 개발 프로젝트를 소개하기 위해 제작한 개인 포트폴리오 웹사이트입니다.

HTML, CSS, JavaScript의 기본 문법과 동작 원리를 이해하기 위해 별도의 프론트엔드 프레임워크 없이 Vanilla JavaScript 기반으로 구현하였습니다.

단순히 과제 제출을 위한 웹페이지를 만드는 데 그치지 않고, 향후 새로운 경력과 기술, 개발 프로젝트를 지속적으로 추가하며 실제 개인 포트폴리오로 활용할 수 있도록 설계하였습니다.

### 1.2 프로젝트 기본 정보

| 구분 | 내용 |
|---|---|
| 과제명 | [도구학습1-1] 나를 소개하는 웹페이지 처음부터 만들기 |
| 프로젝트명 | ingu Personal Portfolio |
| 개발자 | 이인규 (ingu) |
| 개발환경 | Visual Studio Code, Live Server |
| 버전관리 | Git, GitHub |
| 배포환경 | GitHub Pages |
| 서비스 URL | https://neoinkyu.github.io/ |

### 1.3 개발 목표

- HTML 시맨틱 태그를 활용한 웹페이지 구조 설계
- CSS를 활용한 반응형 웹 디자인 구현
- JavaScript를 활용한 사용자 인터랙션 구현
- 이벤트, 상태 관리, 화면 렌더링의 관계 이해
- 외부 API 연동 및 비동기 데이터 처리
- GitHub를 활용한 버전관리 및 웹서비스 배포
- 지속적인 콘텐츠 업데이트가 가능한 구조 설계

---

## 2. 구현 결과

### 2.1 데스크톱 화면

데스크톱 환경에서는 넓은 화면을 활용하여 프로필, 기술 스택, 개발 프로젝트 등을 효과적으로 배치하였습니다.

![Desktop Preview](screenshots/01_desktop.png)

### 2.2 모바일 화면

Mobile First 방식으로 CSS를 작성하고, 화면 크기에 따라 메뉴, 카드, 프로젝트 영상 및 문의 폼의 배치가 변경되도록 구현하였습니다.

![Mobile Preview](screenshots/02_mobile.png)

### 2.3 다크 모드 화면

CSS 변수와 JavaScript를 활용하여 전체 웹페이지의 색상 테마를 전환할 수 있도록 구현하였습니다.

![Dark Mode Preview](screenshots/03_darkmode.png)

---

## 3. 기술 스택

| 구분 | 사용 기술 |
|---|---|
| HTML | HTML5, Semantic HTML |
| CSS | CSS3, CSS Variables, Flexbox, Grid, Media Query |
| JavaScript | Vanilla JavaScript, ES6+, JavaScript Modules |
| 데이터 관리 | JSON |
| 외부 API | GitHub REST API, Formspree |
| 브라우저 API | Fetch API, IntersectionObserver, Web Storage API |
| 디자인 | Google Fonts, Font Awesome |
| 개발 도구 | Visual Studio Code, Live Server |
| 버전관리 | Git, GitHub |
| 배포 | GitHub Pages |

React, Vue, jQuery, Bootstrap, Tailwind CSS 등 프론트엔드 프레임워크 및 라이브러리를 사용하지 않았으며, 주요 기능은 HTML, CSS, JavaScript로 직접 구현하였습니다.

Google Fonts와 Font Awesome은 글꼴 및 아이콘 표현을 위해 사용하였습니다.

---

## 4. 웹사이트 구성

| 영역 | 주요 내용 |
|---|---|
| Header | 개인 브랜드 로고, 네비게이션, 테마 전환 |
| Hero | 핵심 소개 문구, 타이핑 애니메이션 |
| About | 자기소개, 실무경력, 자격증, 포상, 대외평가 및 교육 이력 |
| Skills | 분야별 기술 스택 및 활용 도구 |
| Projects | 대표 프로젝트 소개 및 GitHub 공개 저장소 |
| Contact | 문의 폼 및 실제 이메일 전송 |
| Footer | 저작권, GitHub 링크 및 안내 문구 |

---

## 5. 주요 기능 및 구현 방법

### 5.1 반응형 레이아웃

Mobile First 방식으로 CSS를 작성하고, 768px과 1024px을 기준으로 화면 배치를 변경하였습니다.

| 화면 너비 | 적용 레이아웃 |
|---|---|
| 768px 미만 | 모바일 |
| 768px 이상 ~ 1024px 미만 | 태블릿 |
| 1024px 이상 | 데스크톱 |

Header와 버튼, 기술 태그 등의 배치에는 Flexbox를 사용하였으며, 기술 스택과 프로젝트 카드에는 CSS Grid를 활용하였습니다.

```css
.projects-grid {
    display: grid;

    grid-template-columns:
        repeat(
            auto-fit,
            minmax(min(100%, 280px), 1fr)
        );
}
```

auto-fit과 minmax()를 활용하여 화면 너비 및 프로젝트 수에 따라 카드의 배치가 자동으로 조정되도록 구현하였습니다.

### 5.2 햄버거 메뉴

모바일 환경에서는 네비게이션 메뉴가 기본적으로 숨겨지고, 햄버거 버튼을 클릭하면 메뉴가 표시됩니다.

메뉴의 열림 여부를 JavaScript 상태 변수로 관리하고, classList.toggle()을 이용하여 화면에 반영하였습니다.

```javascript
let isMenuOpen = false;

menuToggle.addEventListener("click", () => {

    isMenuOpen = !isMenuOpen;

    renderMenu();

});
```

메뉴 선택, 메뉴 외부 클릭, ESC 키 입력 및 데스크톱 화면 전환 시 메뉴가 닫히도록 추가 구현하였습니다.

### 5.3 스크롤 인터랙션

사용자의 스크롤 위치를 감지하여 다음과 같은 기능을 구현하였습니다.

| 스크롤 조건 | 동작 |
|---|---|
| 60px 이상 | Header 배경색 및 그림자 변경 |
| 300px 이상 | 페이지 상단 이동 버튼 표시 |
| 섹션 이동 | 현재 위치에 해당하는 메뉴 강조 |
| 상단 이동 버튼 클릭 | 페이지 최상단으로 이동 |

CSS의 scroll-behavior 속성을 활용하여 섹션 간 이동 시 부드러운 스크롤 효과를 적용하였습니다.

### 5.4 다크 모드

HTML 요소의 data-theme 속성과 CSS 변수를 활용하여 전체 웹페이지의 색상 테마를 변경하였습니다.

```css
[data-theme="dark"] {

    --color-background: #020617;
    --color-text: #F8FAFC;
    --color-primary: #60A5FA;

}
```

JavaScript에서는 사용자의 선택에 따라 HTML 요소의 테마 속성을 변경합니다.

```javascript
root.dataset.theme = currentTheme;
```

선택한 테마는 localStorage에 저장하여 새로고침하거나 웹사이트에 다시 접속하더라도 유지되도록 하였습니다.

또한 별도의 사용자 설정이 없는 경우 prefers-color-scheme을 활용하여 운영체제의 테마 설정을 자동으로 반영하도록 구현하였습니다.

### 5.5 스크롤 등장 애니메이션

IntersectionObserver를 활용하여 콘텐츠가 화면에 진입할 때 부드럽게 나타나는 효과를 구현하였습니다.

```javascript
const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (
                entry.isIntersecting &&
                entry.intersectionRatio >= 0.2
            ) {

                entry.target.classList.remove(
                    "reveal-pending"
                );

                entry.target.classList.add(
                    "reveal-visible"
                );

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.2
    }
);
```

대상 요소의 20% 이상이 화면에 진입하면 애니메이션을 실행하며, 최초 1회만 실행되도록 구성하였습니다.

### 5.6 Hero 타이핑 애니메이션

JavaScript의 setTimeout()을 활용하여 다음 문구가 순차적으로 입력되고 삭제되는 애니메이션을 구현하였습니다.

- Problem Solver
- AI Enthusiast
- Service Builder
- Lifelong Learner

글자가 모두 삭제되었을 때 주변 콘텐츠의 위치가 변경되는 레이아웃 시프트 현상을 방지하기 위해 타이핑 영역의 최소 높이와 줄 높이를 동일한 비율로 설정하였습니다.

```css
.typing-wrapper {
    min-height: 1.7em;
    line-height: 1.7;
}
```

### 5.7 GitHub API 연동

GitHub REST API를 활용하여 사용자의 공개 저장소를 자동으로 조회하고 프로젝트 카드 형태로 표시하였습니다.

```text
https://api.github.com/users/neoinkyu/repos
```

Fetch API와 async/await를 활용하여 비동기 요청을 처리하고, API 응답 결과에 따라 화면을 변경하였습니다.

| 상태 | 화면 표시 |
|---|---|
| Loading | 로딩 스피너 및 안내 메시지 |
| Success | 프로젝트 카드 |
| Empty | 표시할 프로젝트가 없다는 안내 |
| Error | 오류 메시지 및 재시도 버튼 |

추가로 API 호출 제한, 페이지네이션, 특정 저장소 표시 제외 기능을 구현하였습니다.

### 5.8 프로젝트 언어별 필터링

GitHub API에서 불러온 저장소의 대표 개발 언어를 기준으로 필터 버튼을 자동 생성하였습니다.

JavaScript의 Set을 활용하여 중복된 언어를 제거하고, filter()를 활용하여 선택한 언어의 프로젝트만 표시하도록 구현하였습니다.

필터를 변경할 때마다 GitHub API를 다시 호출하지 않고, 최초 조회한 데이터를 활용하여 화면을 갱신합니다.

### 5.9 프로젝트 영상 자동 재생

대표 프로젝트의 소개 영상은 화면에 일정 비율 이상 표시되면 자동으로 재생되고, 화면 밖으로 벗어나면 일시 정지되도록 구현하였습니다.

IntersectionObserver를 활용하여 영상의 화면 진입 여부를 감지하며, 자동 재생은 음소거 상태에서 실행됩니다.

### 5.10 문의 폼 및 이메일 전송

이름, 이메일, 문의 유형, 메시지를 입력할 수 있는 문의 폼을 구현하였습니다.

JavaScript를 활용하여 다음 사항을 검사합니다.

- 이름 입력 여부
- 이메일 입력 여부 및 형식
- 메시지 입력 여부
- 입력값의 최대 길이

유효성 검사에 실패한 경우 해당 입력 필드 아래에 오류 메시지를 표시합니다.

Formspree와 Fetch API를 활용하여 별도의 백엔드 서버 없이 실제 이메일 전송 기능을 구현하였습니다.

전송 중에는 중복 제출을 방지하고, 전송 결과에 따라 성공 또는 실패 메시지를 표시합니다.

실제 이메일 수신까지 확인하였습니다.

---

## 6. 이벤트, 상태 관리 및 렌더링

이번 프로젝트에서는 사용자 이벤트에 따라 상태를 변경하고, 변경된 상태를 화면에 반영하는 방식을 여러 기능에 적용하였습니다.

```text
사용자 이벤트 발생
        ↓
상태 변경
        ↓
렌더링 함수 실행
        ↓
화면 업데이트
```

| 구현 기능 | 이벤트 | 상태 변경 | 화면 업데이트 |
|---|---|---|---|
| 햄버거 메뉴 | click | isMenuOpen | 메뉴 표시 및 숨김 |
| 다크 모드 | click | currentTheme | 전체 색상 테마 변경 |
| 프로젝트 필터 | click | selectedLanguage | 프로젝트 카드 갱신 |
| GitHub API | API 응답 | status | 로딩·성공·오류 화면 |
| 문의 폼 | submit | isSubmitting | 전송 상태 및 버튼 변경 |
| 입력값 검사 | input | 유효성 검사 결과 | 오류 메시지 변경 |
| 대외평가 목록 | click | isExpanded | 목록 확장 및 축소 |
| 타이핑 효과 | Timer | characterIndex | 소개 문구 변경 |

이러한 구현을 통해 이벤트, 상태 관리, DOM 조작 및 렌더링 간의 관계를 학습하였습니다.

---

## 7. 프로젝트 구조

```text
neoinkyu.github.io/
│
├── index.html
├── README.md
├── .gitignore
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── profile.js
│   ├── navigation.js
│   ├── theme.js
│   ├── github.js
│   ├── contact.js
│   ├── animation.js
│   └── media.js
│
├── data/
│   └── profile.json
│
├── images/
│   ├── profile.png
│   ├── brand-logo.webp
│   ├── favicon.png
│   └── projects/
│       └── safety-dashboard-poster.jpg
│
├── videos/
│   └── safety-dashboard.mp4
│
└── screenshots/
    ├── 01_desktop.png
    ├── 02_mobile.png
    └── 03_darkmode.png
```

### 7.1 JavaScript 모듈 구성

| 파일명 | 주요 역할 |
|---|---|
| main.js | 전체 애플리케이션 초기화 및 모듈 연결 |
| profile.js | JSON 데이터 조회 및 콘텐츠 렌더링 |
| navigation.js | 햄버거 메뉴 및 스크롤 기능 |
| theme.js | 테마 전환 및 설정 저장 |
| github.js | GitHub API 및 프로젝트 필터링 |
| contact.js | 유효성 검사 및 문의 전송 |
| animation.js | 타이핑 및 등장 애니메이션 |
| media.js | 프로젝트 영상 재생 관리 |

기능별로 JavaScript 파일을 분리하여 코드의 가독성과 유지관리 편의성을 높였습니다.

### 7.2 콘텐츠와 화면의 분리

개인 프로필, 경력, 자격증, 포상, 기술 스택, 대표 프로젝트 등의 콘텐츠를 profile.json에서 관리하도록 설계하였습니다.

```text
profile.json
      ↓
profile.js
      ↓
동적 HTML 생성
      ↓
웹페이지 렌더링
```

이를 통해 콘텐츠를 추가하거나 수정할 때 HTML 구조를 직접 변경하지 않아도 됩니다.

향후 별도의 콘텐츠 관리 시스템을 구축할 수 있도록 확장성을 고려하였습니다.

---

## 8. 과제 요구사항 구현 현황

### 8.1 필수 요구사항

| 구분 | 요구사항 | 구현 여부 |
|---|---|:---:|
| HTML | 시맨틱 태그 활용 | ✅ |
| HTML | 이미지 alt 속성 | ✅ |
| HTML | label 및 입력 필드 연결 | ✅ |
| HTML | 앵커 링크 | ✅ |
| HTML | 외부 JavaScript 및 defer | ✅ |
| CSS | CSS 변수 | ✅ |
| CSS | 다크 모드 스타일 | ✅ |
| CSS | Flexbox | ✅ |
| CSS | Grid, auto-fit, minmax | ✅ |
| CSS | Mobile First | ✅ |
| CSS | 768px, 1024px 브레이크포인트 | ✅ |
| CSS | Hover, Transition, Shadow | ✅ |
| JavaScript | const, let | ✅ |
| JavaScript | querySelector, querySelectorAll | ✅ |
| JavaScript | textContent, innerHTML | ✅ |
| JavaScript | classList.add/remove/toggle | ✅ |
| JavaScript | addEventListener | ✅ |
| JavaScript | click, submit, scroll, input | ✅ |
| JavaScript | preventDefault | ✅ |
| ES6+ | 화살표 함수 | ✅ |
| ES6+ | 템플릿 리터럴 | ✅ |
| ES6+ | 구조 분해 할당 | ✅ |
| ES6+ | map, forEach, filter | ✅ |
| 기능 | 햄버거 메뉴 | ✅ |
| 기능 | 부드러운 스크롤 | ✅ |
| 기능 | 상단 이동 버튼 | ✅ |
| 기능 | Header 배경색 변경 | ✅ |
| 기능 | 다크 모드 및 localStorage | ✅ |
| 기능 | IntersectionObserver | ✅ |
| 기능 | 문의 폼 유효성 검사 | ✅ |
| API | GitHub REST API | ✅ |
| API | fetch, async/await | ✅ |
| API | try/catch | ✅ |
| API | 로딩·성공·오류 상태 | ✅ |
| API | 빈 상태 및 재시도 | ✅ |
| 상태 관리 | 이벤트·상태·렌더링 구현 | ✅ |
| 배포 | GitHub Pages | ✅ |

### 8.2 보너스 요구사항

| 번호 | 보너스 기능 | 구현 여부 |
|---:|---|:---:|
| 1 | GitHub 프로젝트 언어별 필터링 | ✅ |
| 2 | Hero 타이핑 애니메이션 | ✅ |
| 3 | Formspree 실제 이메일 전송 | ✅ |
| 4 | 시스템 다크 모드 자동 감지 | ✅ |

**보너스 요구사항 4개 모두 구현 완료**

---

## 9. 개발 과정 및 문제 해결

### 9.1 다중 GitHub 계정 인증 문제

하나의 PC에서 여러 GitHub 계정을 사용하면서 저장소 접근 및 Push 과정에서 인증 문제가 발생하였습니다.

Git Credential Manager와 저장소별 Git 인증 설정을 활용하여 해당 프로젝트에서 사용할 GitHub 계정을 지정하는 방식으로 해결하였습니다.

### 9.2 타이핑 애니메이션의 레이아웃 시프트

타이핑 문구가 입력되거나 삭제되는 과정에서 Hero 영역의 높이가 미세하게 변경되는 문제가 발생하였습니다.

타이핑 영역의 최소 높이와 줄 높이를 글자 크기에 비례하도록 설정하여 주변 콘텐츠의 위치가 변경되지 않도록 개선하였습니다.

### 9.3 CSS 연결 코드 누락

기술 스택 아이콘을 추가하는 과정에서 기존 CSS 파일 연결 코드가 누락되어 웹페이지 전체의 디자인이 적용되지 않는 문제가 발생하였습니다.

HTML의 스타일시트 연결 상태를 확인하고 누락된 코드를 복원하여 해결하였습니다.

### 9.4 운영체제별 아이콘 표시 차이

Unicode 문자로 구현한 다크 모드 아이콘이 Windows와 iOS 환경에서 서로 다르게 표시되는 문제가 발생하였습니다.

Font Awesome 아이콘으로 교체하여 기기와 운영체제에 관계없이 일관된 디자인이 적용되도록 개선하였습니다.

---

## 10. 실행 방법

### 10.1 저장소 복제

```bash
git clone https://github.com/neoinkyu/neoinkyu.github.io.git
```

### 10.2 프로젝트 실행

1. Visual Studio Code에서 프로젝트 폴더를 엽니다.
2. Live Server 확장 프로그램을 설치합니다.
3. index.html 파일을 엽니다.
4. Open with Live Server를 실행합니다.

JSON 파일과 JavaScript 모듈을 사용하므로 HTML 파일을 직접 실행하는 것보다 로컬 웹 서버를 이용하는 것을 권장합니다.

### 10.3 배포 웹사이트

https://neoinkyu.github.io/

별도의 프로그램 설치 없이 웹브라우저에서 접속할 수 있습니다.

---

## 11. 테스트 및 검증

| 검증 항목 | 결과 |
|---|:---:|
| 데스크톱 레이아웃 | PASS |
| 모바일 레이아웃 | PASS |
| 태블릿 레이아웃 | PASS |
| 햄버거 메뉴 | PASS |
| 부드러운 스크롤 | PASS |
| 상단 이동 버튼 | PASS |
| Header 스타일 변경 | PASS |
| 다크 모드 전환 | PASS |
| 테마 설정 저장 및 복원 | PASS |
| 시스템 테마 감지 | PASS |
| Hero 타이핑 애니메이션 | PASS |
| 스크롤 등장 애니메이션 | PASS |
| GitHub API 연동 | PASS |
| 프로젝트 언어별 필터링 | PASS |
| 프로젝트 영상 자동 재생 | PASS |
| 문의 폼 유효성 검사 | PASS |
| Formspree 실제 이메일 수신 | PASS |
| GitHub Pages 배포 | PASS |

---

## 12. 프로젝트 수행 소감 및 향후 계획

이번 프로젝트를 통해 HTML은 웹페이지의 구조를 정의하고, CSS는 화면의 디자인과 배치를 담당하며, JavaScript는 사용자와 웹페이지 간의 상호작용을 구현한다는 점을 실제 개발 과정을 통해 이해할 수 있었습니다.

특히 이벤트 발생, 상태 변경, 화면 업데이트의 관계를 학습하였으며, 외부 API 연동과 비동기 데이터 처리 과정에서 발생할 수 있는 오류와 예외 상황에 대해서도 고려할 수 있었습니다.

또한 AI 코딩 도구를 활용하여 개발을 진행하되, 생성된 코드의 역할을 이해하고 직접 실행·검증·수정하는 과정에 중점을 두었습니다.

향후에는 새로운 개발 프로젝트를 지속적으로 추가하고, 콘텐츠 관리 기능과 웹사이트 접근성, 성능 등을 개선하여 실제 개인 포트폴리오로 발전시킬 계획입니다.

---

© 2026 ingu.

본 프로젝트는 개인 포트폴리오 및 학습 목적으로 제작되었습니다.