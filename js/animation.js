/* ========================================
   ingu Personal Portfolio
   Animation Management
   ======================================== */


// ========================================
// 1. 타이핑 애니메이션 설정
// ========================================

const TYPING_SPEED = 90;

const DELETING_SPEED = 45;

const TEXT_HOLD_TIME = 1800;

const NEXT_TEXT_DELAY = 300;


// ========================================
// 2. Hero 타이핑 애니메이션
// ========================================

const initializeTyping = (typingTexts) => {

    const typingElement =
        document.querySelector("#typing-text");

    const accessibleElement =
        document.querySelector("#typing-accessible");

    const wrapper =
        document.querySelector(".typing-wrapper");

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    const texts = (typingTexts ?? []).filter(
        (text) => {

            return typeof text === "string" &&
                text.trim() !== "";

        }
    );


    if (texts.length === 0) {

        wrapper.hidden = true;

        return;

    }


    // 접근성 전용 문구
    accessibleElement.textContent =
        texts.join(", ");


    // 상태 관리
    let textIndex = 0;

    let characterIndex = 0;

    let isDeleting = false;

    let timerId = null;


    // 타이핑 실행
    const type = () => {

        const currentText = texts[textIndex];

        if (isDeleting) {

            characterIndex--;

        } else {

            characterIndex++;

        }


        typingElement.textContent =
            currentText.slice(0, characterIndex);


        let delay = isDeleting
            ? DELETING_SPEED
            : TYPING_SPEED;


        // 문구 입력 완료
        if (
            !isDeleting &&
            characterIndex === currentText.length
        ) {

            isDeleting = true;

            delay = TEXT_HOLD_TIME;

        }


        // 문구 삭제 완료
        else if (
            isDeleting &&
            characterIndex === 0
        ) {

            isDeleting = false;

            textIndex =
                (textIndex + 1) % texts.length;

            delay = NEXT_TEXT_DELAY;

        }


        timerId = window.setTimeout(type, delay);

    };


    // 애니메이션 시작 또는 중단
    const applyMotionPreference = () => {

        window.clearTimeout(timerId);

        textIndex = 0;

        characterIndex = 0;

        isDeleting = false;


        if (motionPreference.matches) {

            wrapper.classList.remove("typing-active");

            typingElement.textContent = texts[0];

            return;

        }


        wrapper.classList.add("typing-active");

        typingElement.textContent = "";

        timerId = window.setTimeout(
            type,
            NEXT_TEXT_DELAY
        );

    };


    // 시스템 모션 설정 변경 감지
    motionPreference.addEventListener(
        "change",
        applyMotionPreference
    );


    applyMotionPreference();

};

// ========================================
// 3. 스크롤 등장 애니메이션
// ========================================

const initializeScrollReveal = () => {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // 미지원 브라우저 및 모션 감소 설정 대응
    if (
        !("IntersectionObserver" in window) ||
        prefersReducedMotion
    ) {

        return;

    }


    // 애니메이션 대상 선택
    const elements = document.querySelectorAll(`
        .section-heading,
        .profile-layout,
        .highlight-card,
        .career-item,
        .certification-card,
        .award-item,
        .evaluation-item,
        .training-card,
        .skill-card,
        .featured-project-heading,
        .project-overview,
        .contact-form
    `);


    // 화면 진입 감지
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


                    // 최초 1회 실행 후 감시 종료
                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.2
        }

    );


    // 각 요소 감시 시작
    elements.forEach((element) => {

        element.classList.add("reveal-pending");

        observer.observe(element);

    });

};


// ========================================
// 4. 애니메이션 모듈 초기화
// ========================================

export const initializeAnimations = (typingTexts) => {

    initializeTyping(typingTexts);

    initializeScrollReveal();

};