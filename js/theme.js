/* ========================================
   ingu Personal Portfolio
   Theme Management
   ======================================== */


// ========================================
// 1. 설정값
// ========================================

const THEME_STORAGE_KEY = "ingu-theme";

const LIGHT_THEME = "light";
const DARK_THEME = "dark";


// ========================================
// 2. 저장된 테마 확인
// ========================================

const getSavedTheme = () => {

    try {

        const savedTheme = localStorage.getItem(
            THEME_STORAGE_KEY
        );

        if (
            savedTheme === LIGHT_THEME ||
            savedTheme === DARK_THEME
        ) {

            return savedTheme;

        }

        return null;

    } catch (error) {

        console.warn(
            "Theme storage is unavailable:",
            error
        );

        return null;

    }

};


// ========================================
// 3. 사용자 선택 테마 저장
// ========================================

const saveTheme = (theme) => {

    try {

        localStorage.setItem(
            THEME_STORAGE_KEY,
            theme
        );

    } catch (error) {

        console.warn(
            "Unable to save theme:",
            error
        );

    }

};


// ========================================
// 4. 테마 초기화
// ========================================

export const initializeTheme = () => {

    // HTML 루트 요소
    const root = document.documentElement;

    // 테마 전환 버튼
    const themeToggle = document.querySelector(
        "#theme-toggle"
    );

    // 운영체제 테마 설정 감지
    const systemTheme = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );


    // ========================================
    // 5. 테마 상태 관리
    // ========================================

    const savedTheme = getSavedTheme();

    let hasUserPreference = savedTheme !== null;

    let currentTheme = savedTheme ??
        (
            systemTheme.matches
                ? DARK_THEME
                : LIGHT_THEME
        );


    // ========================================
    // 6. 테마 렌더링
    // ========================================

    const renderTheme = () => {

        // HTML 속성 변경
        root.dataset.theme = currentTheme;

        // 다크 모드 활성화 여부
        const isDark =
            currentTheme === DARK_THEME;

        // 버튼 상태 업데이트
        themeToggle.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        themeToggle.title = isDark
            ? "라이트 모드로 전환"
            : "다크 모드로 전환";

    };


    // ========================================
    // 7. 사용자 테마 전환 이벤트
    // ========================================

    themeToggle.addEventListener("click", () => {

        // 상태 변경
        currentTheme =
            currentTheme === DARK_THEME
                ? LIGHT_THEME
                : DARK_THEME;

        // 사용자 선택 여부 기록
        hasUserPreference = true;

        // 설정 저장
        saveTheme(currentTheme);

        // 화면 업데이트
        renderTheme();

    });


    // ========================================
    // 8. 시스템 테마 변경 감지
    // ========================================

    systemTheme.addEventListener(
        "change",
        (event) => {

            // 사용자 선택이 있으면 변경하지 않음
            if (hasUserPreference) {

                return;

            }

            // 시스템 설정에 따른 상태 변경
            currentTheme = event.matches
                ? DARK_THEME
                : LIGHT_THEME;

            // 화면 업데이트
            renderTheme();

        }
    );


    // ========================================
    // 9. 최초 테마 적용
    // ========================================

    renderTheme();

};