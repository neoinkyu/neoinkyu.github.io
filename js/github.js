/* ========================================
   ingu Personal Portfolio
   GitHub API & Repository Management
   ======================================== */


// ========================================
// 1. 공통 함수
// ========================================

// HTML 특수문자 처리
const escapeHTML = (value) => {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

};


// 날짜 표시 (YYYY.MM)
const formatDate = (date) => {

    if (!date) {
        return "";
    }

    return date.slice(0, 7).replace("-", ".");

};


// 개발 언어 표시
const getLanguage = (repository) => {

    return repository.language ?? "Other";

};


// GitHub 링크 검증
const getSafeGitHubUrl = (url) => {

    try {

        const parsedUrl = new URL(url);

        if (
            parsedUrl.protocol === "https:" &&
            parsedUrl.hostname === "github.com"
        ) {
            return parsedUrl.href;
        }

    } catch {
        return "";
    }

    return "";

};


// ========================================
// 2. GitHub API 호출
// ========================================

const fetchRepositories = async (config) => {

    const {
        username,
        apiBaseUrl,
        excludedRepositories = []
    } = config;

    const repositories = [];

    let page = 1;

    const perPage = 100;

    let hasNextPage = true;


    // 페이지별 저장소 조회
    while (hasNextPage) {

        const url = new URL(
            `/users/${encodeURIComponent(username)}/repos`,
            apiBaseUrl
        );

        url.searchParams.set("per_page", perPage);
        url.searchParams.set("page", page);
        url.searchParams.set("sort", "updated");
        url.searchParams.set("direction", "desc");
        url.searchParams.set("type", "owner");


        const response = await fetch(url, {

            headers: {
                Accept: "application/vnd.github+json"
            }

        });


        // HTTP 오류 처리
        if (!response.ok) {

            if (
                response.status === 403 ||
                response.status === 429
            ) {

                throw new Error(
                    "GitHub API 접근이 제한되었습니다. 잠시 후 다시 시도해 주세요."
                );

            }

            if (response.status === 404) {

                throw new Error(
                    "GitHub 사용자 정보를 찾을 수 없습니다."
                );

            }

            throw new Error(
                `GitHub API 요청 실패: ${response.status}`
            );

        }


        const data = await response.json();


        // 응답 데이터 검증
        if (!Array.isArray(data)) {

            throw new Error(
                "올바르지 않은 GitHub API 응답입니다."
            );

        }


        repositories.push(...data);


        // 다음 페이지 존재 여부 확인
        const linkHeader =
            response.headers.get("Link") ?? "";

        hasNextPage =
            linkHeader.includes('rel="next"');

        page++;

    }


    // 제외할 저장소 필터링
    return repositories.filter((repository) => {

        return !excludedRepositories.includes(
            repository.name
        );

    });

};


// ========================================
// 3. GitHub 기능 초기화
// ========================================

export const initializeGitHub = (config) => {

    const filtersContainer =
        document.querySelector("#github-filters");

    const statusContainer =
        document.querySelector("#github-status");

    const projectsContainer =
        document.querySelector("#github-projects");


    // ========================================
    // 4. 상태 관리
    // ========================================

    const state = {

        status: "idle",

        repositories: [],

        selectedLanguage: "all",

        errorMessage: ""

    };


    // ========================================
    // 5. 필터링
    // ========================================

    const getFilteredRepositories = () => {

        if (state.selectedLanguage === "all") {

            return state.repositories;

        }

        return state.repositories.filter(
            (repository) => {

                return getLanguage(repository) ===
                    state.selectedLanguage;

            }
        );

    };


    // ========================================
    // 6. 필터 버튼 렌더링
    // ========================================

    const renderFilters = () => {

        if (state.repositories.length === 0) {

            filtersContainer.innerHTML = "";

            return;

        }


        // 중복을 제거한 개발 언어 목록
        const languages = [

            ...new Set(
                state.repositories.map(getLanguage)
            )

        ].sort((a, b) => a.localeCompare(b));


        const options = [

            {
                value: "all",
                label: "All"
            },

            ...languages.map((language) => ({

                value: language,
                label: language

            }))

        ];


        filtersContainer.innerHTML = options.map(
            ({ value, label }) => {

                const isActive =
                    state.selectedLanguage === value;

                return `
                    <button
                        type="button"
                        class="filter-button ${isActive ? "active" : ""}"
                        data-language="${escapeHTML(value)}"
                        aria-pressed="${isActive}">

                        ${escapeHTML(label)}

                    </button>
                `;

            }
        ).join("");

    };


    // ========================================
    // 7. 저장소 카드 렌더링
    // ========================================

    const renderRepositories = () => {

        const filteredRepositories =
            getFilteredRepositories();


        if (filteredRepositories.length === 0) {

            projectsContainer.innerHTML =
                "<p>표시할 프로젝트가 없습니다.</p>";

            return;

        }


        projectsContainer.innerHTML =
            filteredRepositories.map((repository) => {

                const {
                    name,
                    description,
                    stargazers_count,
                    forks_count,
                    updated_at,
                    html_url
                } = repository;

                const language =
                    getLanguage(repository);

                const safeUrl =
                    getSafeGitHubUrl(html_url);


                return `
                    <article class="project-card">

                        <h4>
                            ${escapeHTML(name)}
                        </h4>

                        <p class="project-description">
                            ${escapeHTML(
                                description ||
                                "등록된 프로젝트 설명이 없습니다."
                            )}
                        </p>

                        <div class="project-meta">

                            <span class="skill-tag">
                                ${escapeHTML(language)}
                            </span>

                            <span>
                                ★ ${escapeHTML(stargazers_count)}
                            </span>

                            <span>
                                Forks ${escapeHTML(forks_count)}
                            </span>

                        </div>

                        <p class="project-updated">
                            업데이트:
                            ${escapeHTML(formatDate(updated_at))}
                        </p>

                        <div class="project-links">

                            ${
                                safeUrl
                                    ? `
                                        <a
                                            href="${escapeHTML(safeUrl)}"
                                            class="button button-secondary"
                                            target="_blank"
                                            rel="noopener noreferrer">

                                            View Repository ↗

                                        </a>
                                    `
                                    : ""
                            }

                        </div>

                    </article>
                `;

            }).join("");

    };


    // ========================================
    // 8. 상태 메시지 렌더링
    // ========================================

    const renderStatus = () => {

        statusContainer.hidden = false;

        statusContainer.classList.remove(
            "loading",
            "error",
            "empty",
            "success"
        );


        // 로딩 상태
        if (state.status === "loading") {

            statusContainer.classList.add("loading");

            statusContainer.innerHTML = `
                <span
                    class="loading-spinner"
                    aria-hidden="true">
                </span>

                <p>프로젝트를 불러오는 중...</p>
            `;

            return;

        }


        // 에러 상태
        if (state.status === "error") {

            statusContainer.classList.add("error");

            statusContainer.innerHTML = `
                <p>
                    <strong>
                        프로젝트를 불러올 수 없습니다.
                    </strong>
                </p>

                <p>
                    ${escapeHTML(state.errorMessage)}
                </p>

                <button
                    id="github-retry"
                    type="button"
                    class="button button-secondary">

                    다시 시도

                </button>
            `;

            return;

        }


        // 빈 상태
        if (state.status === "empty") {

            statusContainer.classList.add("empty");

            statusContainer.textContent =
                "표시할 프로젝트가 없습니다.";

            return;

        }


        // 성공 상태
        if (state.status === "success") {

            statusContainer.classList.add("success");

            const count =
                getFilteredRepositories().length;

            statusContainer.textContent =
                `전체 ${state.repositories.length}개 중 ${count}개의 프로젝트를 표시하고 있습니다.`;

            return;

        }

    };


    // ========================================
    // 9. 전체 GitHub 영역 렌더링
    // ========================================

    const render = () => {

        renderStatus();


        if (state.status === "success") {

            renderFilters();

            renderRepositories();

        } else {

            filtersContainer.innerHTML = "";

            projectsContainer.innerHTML = "";

        }

    };


    // ========================================
    // 10. API 데이터 요청 및 상태 변경
    // ========================================

    const loadRepositories = async () => {

        // 중복 요청 방지
        if (state.status === "loading") {

            return;

        }


        // 로딩 상태
        state.status = "loading";

        state.errorMessage = "";

        state.selectedLanguage = "all";

        render();


        try {

            const repositories =
                await fetchRepositories(config);

            state.repositories = repositories;


            // 성공 또는 빈 상태
            state.status =
                repositories.length > 0
                    ? "success"
                    : "empty";


        } catch (error) {

            state.repositories = [];

            state.status = "error";

            state.errorMessage =
                error.message ||
                "알 수 없는 오류가 발생했습니다.";

            console.error(
                "GitHub API request failed:",
                error
            );

        }


        render();

    };


    // ========================================
    // 11. 필터 버튼 클릭 이벤트
    // ========================================

    filtersContainer.addEventListener(
        "click",
        (event) => {

            const button = event.target.closest(
                ".filter-button"
            );

            if (!button) {
                return;
            }


            // 상태 변경
            state.selectedLanguage =
                button.dataset.language;


            // 화면 업데이트
            render();


            // 다시 생성된 버튼에 포커스 유지
            [...filtersContainer.querySelectorAll(
                ".filter-button"
            )].find((item) => {

                return item.dataset.language ===
                    state.selectedLanguage;

            })?.focus();

        }
    );


    // ========================================
    // 12. 재시도 버튼 이벤트
    // ========================================

    statusContainer.addEventListener(
        "click",
        (event) => {

            if (event.target.closest("#github-retry")) {

                loadRepositories();

            }

        }
    );


    // ========================================
    // 13. 최초 API 요청
    // ========================================

    loadRepositories();

};