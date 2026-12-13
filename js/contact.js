/* ========================================
   ingu Personal Portfolio
   Contact Form & Validation
   ======================================== */


// ========================================
// 1. 입력 제한 설정
// ========================================

const MAX_NAME_LENGTH = 50;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 2000;


// ========================================
// 2. Formspree Endpoint 검증
// ========================================

const isValidEndpoint = (endpoint) => {

    try {

        const url = new URL(endpoint);

        return (
            url.origin === "https://formspree.io" &&
            /^\/f\/[a-zA-Z0-9]+\/?$/.test(url.pathname) &&
            !url.search &&
            !url.hash
        );

    } catch {

        return false;

    }

};


// ========================================
// 3. 문의 폼 초기화
// ========================================

export const initializeContact = (config) => {

    // DOM 요소 선택
    const form = document.querySelector("#contact-form");

    const fieldset = document.querySelector("#contact-fields");

    const nameInput = document.querySelector("#contact-name");

    const emailInput = document.querySelector("#contact-email");

    const subjectInput = document.querySelector("#contact-subject");

    const messageInput = document.querySelector("#contact-message");

    const submitButton = document.querySelector("#contact-submit");

    const statusContainer = document.querySelector("#form-status");


    // ========================================
    // 4. 상태 관리
    // ========================================

    const state = {

        isSubmitting: false,

        hasSubmitted: false,

        status: "idle",

        message: ""

    };


    // 유효성 검사 대상
    const fields = [

        {
            input: nameInput,
            error: document.querySelector("#name-error")
        },

        {
            input: emailInput,
            error: document.querySelector("#email-error")
        },

        {
            input: messageInput,
            error: document.querySelector("#message-error")
        }

    ];


    // ========================================
    // 5. 입력 길이 제한
    // ========================================

    nameInput.maxLength = MAX_NAME_LENGTH;

    emailInput.maxLength = MAX_EMAIL_LENGTH;

    messageInput.maxLength = MAX_MESSAGE_LENGTH;


    // ========================================
    // 6. 상태 메시지 렌더링
    // ========================================

    const renderStatus = () => {

        statusContainer.classList.remove(
            "loading",
            "success",
            "error"
        );

        if (state.status !== "idle") {

            statusContainer.classList.add(
                state.status
            );

        }

        statusContainer.textContent =
            state.message;

    };


    const setStatus = (status, message = "") => {

        state.status = status;

        state.message = message;

        renderStatus();

    };


    // ========================================
    // 7. Formspree 설정 확인
    // ========================================

    if (
        config.provider !== "formspree" ||
        !isValidEndpoint(config.endpoint)
    ) {

        fieldset.disabled = true;

        setStatus(
            "error",
            "현재 문의 기능을 이용할 수 없습니다."
        );

        return;

    }


    // Formspree 주소 설정
    form.action = config.endpoint;


    // ========================================
    // 8. 입력 오류 표시
    // ========================================

    const setFieldError = (field, message) => {

        const hasError = message !== "";

        field.error.textContent = message;

        field.input.classList.toggle(
            "invalid",
            hasError
        );

        field.input.setAttribute(
            "aria-invalid",
            String(hasError)
        );

    };


    // ========================================
    // 9. 개별 입력 항목 유효성 검사
    // ========================================

    const validateField = (field) => {

        const value = field.input.value.trim();

        let errorMessage = "";


        // 이름 검사
        if (field.input === nameInput) {

            if (value === "") {

                errorMessage =
                    "이름을 입력해 주세요.";

            } else if (
                value.length > MAX_NAME_LENGTH
            ) {

                errorMessage =
                    "이름은 50자 이내로 입력해 주세요.";

            }

        }


        // 이메일 검사
        if (field.input === emailInput) {

            if (value === "") {

                errorMessage =
                    "이메일 주소를 입력해 주세요.";

            } else if (
                field.input.validity.typeMismatch
            ) {

                errorMessage =
                    "올바른 이메일 주소를 입력해 주세요.";

            } else if (
                value.length > MAX_EMAIL_LENGTH
            ) {

                errorMessage =
                    "이메일 주소가 너무 깁니다.";

            }

        }


        // 메시지 검사
        if (field.input === messageInput) {

            if (value === "") {

                errorMessage =
                    "문의 내용을 입력해 주세요.";

            } else if (
                value.length > MAX_MESSAGE_LENGTH
            ) {

                errorMessage =
                    "문의 내용은 2,000자 이내로 입력해 주세요.";

            }

        }


        setFieldError(field, errorMessage);

        return errorMessage === "";

    };


    // ========================================
    // 10. 전체 문의 폼 유효성 검사
    // ========================================

    const validateForm = () => {

        const invalidFields = fields.filter(
            (field) => {

                return !validateField(field);

            }
        );


        // 첫 번째 오류 항목으로 이동
        if (invalidFields.length > 0) {

            invalidFields[0].input.focus();

            return false;

        }

        return true;

    };


    // ========================================
    // 11. 전송 상태 렌더링
    // ========================================

    const renderSubmitting = () => {

        fieldset.disabled = state.isSubmitting;

        submitButton.disabled = state.isSubmitting;

        submitButton.textContent =
            state.isSubmitting
                ? "Sending..."
                : "Send Message";

    };


    // ========================================
    // 12. 입력 내용 초기화
    // ========================================

    const resetForm = () => {

        form.reset();

        state.hasSubmitted = false;

        fields.forEach((field) => {

            setFieldError(field, "");

        });

    };


    // ========================================
    // 13. 문의 데이터 전송
    // ========================================

    const sendMessage = async () => {

        // 비활성화하기 전에 입력 데이터 수집
        const formData = new FormData(form);

        formData.set(
            "name",
            nameInput.value.trim()
        );

        formData.set(
            "email",
            emailInput.value.trim()
        );

        formData.set(
            "message",
            messageInput.value.trim()
        );


        // 문의 유형이 선택되지 않은 경우 제외
        if (subjectInput.value === "") {

            formData.delete("subject");

        }


        // 전송 중 상태 적용
        state.isSubmitting = true;

        renderSubmitting();

        setStatus(
            "loading",
            "메시지를 전송하고 있습니다..."
        );


        try {

            const response = await fetch(
                config.endpoint,
                {

                    method: "POST",

                    headers: {
                        Accept: "application/json"
                    },

                    body: formData

                }
            );


            // 요청 제한 오류
            if (response.status === 429) {

                setStatus(
                    "error",
                    "전송 요청이 너무 많습니다. 잠시 후 다시 시도해 주세요."
                );

                return;

            }


            // 기타 HTTP 오류
            if (!response.ok) {

                setStatus(
                    "error",
                    "문의 전송에 실패했습니다. 잠시 후 다시 시도해 주세요."
                );

                return;

            }


            // 전송 성공
            resetForm();

            setStatus(
                "success",
                "문의가 정상적으로 접수되었습니다. 감사합니다."
            );


        } catch (error) {

            console.error(
                "Contact form submission failed:",
                error
            );

            setStatus(
                "error",
                "네트워크 오류로 문의 접수 여부를 확인할 수 없습니다."
            );


        } finally {

            // 성공·실패와 관계없이 입력 기능 복원
            state.isSubmitting = false;

            renderSubmitting();

        }

    };


    // ========================================
    // 14. 문의 폼 제출 이벤트
    // ========================================

    form.addEventListener("submit", async (event) => {

        // 브라우저의 기본 폼 제출 동작 방지
        event.preventDefault();


        // 중복 전송 방지
        if (state.isSubmitting) {

            return;

        }

        state.hasSubmitted = true;

        setStatus("idle");


        // 유효성 검사 실패 시 전송하지 않음
        if (!validateForm()) {

            return;

        }


        // 문의 유형 검사
        const isValidSubject = [
            ...subjectInput.options
        ].some((option) => {

            return option.value === subjectInput.value;

        });

        if (!isValidSubject) {

            setStatus(
                "error",
                "올바른 문의 유형을 선택해 주세요."
            );

            subjectInput.focus();

            return;

        }


        // 문의 전송
        await sendMessage();

    });


    // ========================================
    // 15. 실시간 유효성 검사
    // ========================================

    form.addEventListener("input", (event) => {

        if (state.isSubmitting) {

            return;

        }


        // 이전 전송 결과 메시지 제거
        if (state.status !== "idle") {

            setStatus("idle");

        }


        // 최초 제출 시도 이후부터 실시간 검사
        if (!state.hasSubmitted) {

            return;

        }


        const field = fields.find(
            (item) => {

                return item.input === event.target;

            }
        );

        if (field) {

            validateField(field);

        }

    });


    // ========================================
    // 16. 문의 폼 활성화
    // ========================================

    renderSubmitting();

    setStatus("idle");

};