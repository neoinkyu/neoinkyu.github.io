/* ========================================
   ingu Personal Portfolio
   Navigation & Scroll Management
   ======================================== */


// ========================================
// 1. 설정값
// ========================================

const HEADER_SCROLL_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;
const MOBILE_BREAKPOINT = 768;


// ========================================
// 2. 네비게이션 초기화
// ========================================

export const initializeNavigation = () => {

    // DOM 요소 선택
    const header = document.querySelector("#header");

    const navigation =
        document.querySelector("#navigation");

    const menuToggle =
        document.querySelector("#menu-toggle");

    const scrollTopButton =
        document.querySelector("#scroll-top");

    const navLinks =
        document.querySelectorAll(".nav-list a");

    const sections =
        document.querySelectorAll("main > section[id]");


    // ========================================
    // 3. 햄버거 메뉴 상태 관리
    // ========================================

    let isMenuOpen = false;


    // 메뉴 상태에 따른 화면 업데이트
    const renderMenu = () => {

        navigation.classList.toggle(
            "active",
            isMenuOpen
        );

        menuToggle.classList.toggle(
            "active",
            isMenuOpen
        );

        menuToggle.setAttribute(
            "aria-expanded",
            String(isMenuOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isMenuOpen ? "메뉴 닫기" : "메뉴 열기"
        );
    };


    // 메뉴 닫기
    const closeMenu = () => {

        isMenuOpen = false;

        renderMenu();
    };


    // 햄버거 버튼 클릭 이벤트
    menuToggle.addEventListener("click", () => {

        isMenuOpen = !isMenuOpen;

        renderMenu();
    });


    // 메뉴 선택 시 모바일 메뉴 닫기
    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            closeMenu();

        });

    });


    // 메뉴 외부 클릭 시 닫기
    document.addEventListener("click", (event) => {

        if (
            isMenuOpen &&
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });


    // ESC 키 입력 시 메뉴 닫기
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && isMenuOpen) {

            closeMenu();

            menuToggle.focus();

        }

    });


    // 화면 크기 변경 시 메뉴 상태 초기화
    window.addEventListener("resize", () => {

        if (window.innerWidth >= MOBILE_BREAKPOINT) {

            closeMenu();

        }

        updateScrollState();

    });


    // ========================================
    // 4. 현재 섹션 강조
    // ========================================

    const updateActiveSection = () => {

        const scrollPosition =
            window.scrollY + header.offsetHeight + 40;

        let currentSection = sections[0]?.id ?? "";


        // 현재 스크롤 위치에 해당하는 섹션 확인
        sections.forEach((section) => {

            if (scrollPosition >= section.offsetTop) {

                currentSection = section.id;

            }

        });


        // 페이지 최하단에서는 Contact 강조
        const isPageBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5;

        if (isPageBottom && sections.length > 0) {

            currentSection =
                sections[sections.length - 1].id;

        }


        // 해당 메뉴에 active 클래스 적용
        navLinks.forEach((link) => {

            const isActive =
                link.getAttribute("href") ===
                `#${currentSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    };


    // ========================================
    // 5. 스크롤 상태 관리
    // ========================================

    const updateScrollState = () => {

        const scrollY = window.scrollY;


        // Header 스타일 변경
        header.classList.toggle(
            "scrolled",
            scrollY >= HEADER_SCROLL_THRESHOLD
        );


        // 스크롤 탑 버튼 표시 여부
        scrollTopButton.hidden =
            scrollY < SCROLL_TOP_THRESHOLD;


        // 현재 섹션 강조
        updateActiveSection();
    };


    // 스크롤 이벤트 등록
    window.addEventListener(
        "scroll",
        updateScrollState,
        { passive: true }
    );


    // ========================================
    // 6. 스크롤 탑 버튼
    // ========================================

    scrollTopButton.addEventListener("click", () => {

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({

            top: 0,

            behavior: prefersReducedMotion
                ? "instant"
                : "smooth"

        });

    });


    // ========================================
    // 7. 최초 화면 상태 적용
    // ========================================

    renderMenu();

    updateScrollState();

};