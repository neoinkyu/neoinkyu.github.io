/* ========================================
   ingu Personal Portfolio
   Profile Data Management & Rendering
   ======================================== */


// ========================================
// 1. 공통 함수
// ========================================

// HTML 특수문자 변환
const escapeHTML = (value) => {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
};

// 특정 요소의 텍스트 변경
const setText = (selector, value) => {
    const element = document.querySelector(selector);

    if (element) {
        element.textContent = value ?? "";
    }
};

// 특정 요소의 HTML 변경
const setHTML = (selector, value) => {
    const element = document.querySelector(selector);

    if (element) {
        element.innerHTML = value;
    }
};

// 날짜 기준 최신순 정렬
const sortByDate = (items, key = "date") => {
    return [...items].sort((a, b) => {
        return b[key].localeCompare(a[key]);
    });
};

// 기간 표시
const formatPeriod = (startDate, endDate) => {
    return `${startDate} ~ ${endDate ?? "현재"}`;
};

// 연월을 월 단위 숫자로 변환
const toMonthIndex = (date) => {
    const [year, month] = date.split(".").map(Number);

    return year * 12 + month - 1;
};

// 전체 실무 경력 계산
const calculateCareerYears = (career) => {

    const now = new Date();

    const currentMonth =
        now.getFullYear() * 12 + now.getMonth();

    const workedMonths = new Set();

    career.forEach(({ startDate, endDate }) => {

        const start = toMonthIndex(startDate);

        const end = endDate
            ? toMonthIndex(endDate) + 1
            : currentMonth;

        for (let month = start; month < end; month++) {
            workedMonths.add(month);
        }
    });

    return Math.floor(workedMonths.size / 12);
};


// ========================================
// 2. 프로필 데이터 불러오기
// ========================================

export const loadProfile = async () => {

    const response = await fetch("data/profile.json");

    if (!response.ok) {
        throw new Error(
            `프로필 데이터 요청 실패: ${response.status}`
        );
    }

    return await response.json();
};


// ========================================
// 3. 사이트 기본 정보
// ========================================

const renderSite = (site) => {

    document.title = site.title;
    document.documentElement.lang = site.language;

    const description = document.querySelector(
        'meta[name="description"]'
    );

    if (description) {
        description.content = site.description;
    }
};


// ========================================
// 4. Hero
// ========================================

const renderHero = (hero) => {

    const {
        greeting,
        headline,
        description,
        typingTexts
    } = hero;

    setText("#hero-greeting", greeting);
    setText("#hero-headline", headline);
    setText("#hero-description", description);

    // 타이핑 효과 구현 전 첫 번째 문구 표시
    setText("#typing-text", typingTexts[0] ?? "");
};


// ========================================
// 5. About
// ========================================

const renderAbout = (personal, about) => {

    const {
        name,
        brandName,
        profileImage,
        profileImageAlt
    } = personal;

    setText("#profile-name", `${name} | ${brandName}`);

    const paragraphs = about.paragraphs.map((paragraph) => {
        return `<p>${escapeHTML(paragraph)}</p>`;
    }).join("");

    setHTML("#profile-description", paragraphs);

    const image = document.querySelector(
        ".profile-image img"
    );

    if (image) {
        image.src = profileImage;
        image.alt = profileImageAlt;
    }

    // Header와 Footer 브랜드 로고 설정
    document.querySelectorAll(".brand-logo")
        .forEach((element) => {

            const logo = element.querySelector("img");

            if (logo) {
                logo.src = personal.brandLogo;
                logo.alt = `${brandName} 홈`;
            } else {
                element.textContent = brandName;
            }

        });

};


// ========================================
// 6. Key Highlights
// ========================================

const renderHighlights = (profile) => {

    const highlights = [
        {
            value: `${calculateCareerYears(profile.career)}+`,
            label: "Years of Experience",
            description: "실무 경력"
        },
        {
            value: profile.certifications.length,
            label: "Certifications",
            description: "보유 자격증"
        },
        {
            value: profile.awards.length,
            label: "Awards & Honors",
            description: "포상 및 입상"
        },
        {
            value: profile.evaluationActivities.length,
            label: "Evaluation Activities",
            description: "대외평가 활동"
        }
    ];

    const html = highlights.map((item) => `
        <article class="highlight-card">
            <strong class="highlight-value">
                ${escapeHTML(item.value)}
            </strong>
            <h4>${escapeHTML(item.label)}</h4>
            <p>${escapeHTML(item.description)}</p>
        </article>
    `).join("");

    setHTML("#highlights-list", html);
};


// ========================================
// 7. Career
// ========================================

const renderCareer = (career) => {

    const sortedCareer = sortByDate(career, "startDate");

    const html = sortedCareer.map((item) => {

        const {
            organization,
            startDate,
            endDate,
            responsibilities
        } = item;

        return `
            <article class="career-item">

                <p class="career-period">
                    ${escapeHTML(
                        formatPeriod(startDate, endDate)
                    )}
                </p>

                <h4>${escapeHTML(organization)}</h4>

                <p>
                    ${escapeHTML(
                        responsibilities.join(" · ")
                    )}
                </p>

            </article>
        `;

    }).join("");

    setHTML("#career-list", html);
};


// ========================================
// 8. Certifications
// ========================================

const renderCertifications = (certifications) => {

    const html = sortByDate(certifications)
        .map(({ name, date, issuer }) => `
            <article class="certification-card">

                <h4>${escapeHTML(name)}</h4>

                <p class="certification-issuer">
                    ${escapeHTML(issuer)}
                </p>

                <p class="certification-date">
                    ${escapeHTML(date)}
                </p>

            </article>
        `).join("");

    setHTML("#certifications-list", html);
};


// ========================================
// 9. Awards & Honors
// ========================================

const renderAwards = (awards) => {

    const html = sortByDate(awards)
        .map(({ title, date, issuer }) => `
            <article class="award-item">

                <p class="award-date">
                    ${escapeHTML(date)}
                </p>

                <div class="award-content">
                    <h4>${escapeHTML(title)}</h4>
                    <p>${escapeHTML(issuer)}</p>
                </div>

            </article>
        `).join("");

    setHTML("#awards-list", html);
};


// ========================================
// 10. External Evaluation Activities
// ========================================

const renderEvaluationActivities = (
    activities,
    previewCount
) => {

    const sortedActivities = sortByDate(activities);

    const toggleButton = document.querySelector(
        "#evaluation-toggle"
    );

    // 전체 목록 표시 여부
    let isExpanded = false;

    const renderList = () => {

        const visibleActivities = isExpanded
            ? sortedActivities
            : sortedActivities.slice(0, previewCount);

        const html = visibleActivities
            .map(({ date, title, organization }) => `
                <article class="evaluation-item">

                    <p class="evaluation-date">
                        ${escapeHTML(date)}
                    </p>

                    <div class="evaluation-content">
                        <h4>${escapeHTML(title)}</h4>
                        <p>${escapeHTML(organization)}</p>
                    </div>

                </article>
            `).join("");

        setHTML("#evaluation-list", html);

        toggleButton.textContent = isExpanded
            ? "Show Less"
            : "View All Activities";

        toggleButton.setAttribute(
            "aria-expanded",
            String(isExpanded)
        );
    };

    setText(
        "#evaluation-summary",
        `총 ${activities.length}건의 대외평가 활동`
    );

    toggleButton.hidden =
        activities.length <= previewCount;

    toggleButton.addEventListener("click", () => {

        isExpanded = !isExpanded;

        renderList();
    });

    renderList();
};


// ========================================
// 11. Professional Training
// ========================================

const renderTraining = (training) => {

    const html = sortByDate(training, "startDate")
        .map((item) => {

            const {
                name,
                organization,
                startDate,
                endDate,
                description,
                achievements
            } = item;

            return `
                <article class="training-card">

                    <h4>${escapeHTML(name)}</h4>

                    <p>
                        ${escapeHTML(organization)}
                    </p>

                    <p>
                        ${escapeHTML(
                            formatPeriod(startDate, endDate)
                        )}
                    </p>

                    <p>
                        ${escapeHTML(description)}
                    </p>

                    <div class="training-achievements">
                        ${(achievements ?? []).map(
                            (achievement) => `
                                <span class="badge">
                                    ${escapeHTML(achievement)}
                                </span>
                            `
                        ).join("")}
                    </div>

                </article>
            `;

        }).join("");

    setHTML("#training-list", html);
};


// ========================================
// 12. Skills
// ========================================


const renderSkills = (skills) => {

    const html = skills.map(({
        category,
        icon = "fa-code",
        description = "",
        items
    }) => `

        <article class="skill-card">

            <div class="skill-card-heading">

                <span class="skill-category-icon"
                      aria-hidden="true">

                    <i class="fa-solid ${escapeHTML(icon)}"></i>

                </span>

                <h3>${escapeHTML(category)}</h3>

            </div>

            <p class="skill-description">
                ${escapeHTML(description)}
            </p>

            <ul class="skill-items">

                ${items.map((item) => `
                    <li class="skill-tag">
                        ${escapeHTML(item)}
                    </li>
                `).join("")}

            </ul>

        </article>

    `).join("");

    setHTML("#skills-list", html);

};


// ========================================
// 13. Featured Projects
// ========================================

// 프로젝트 미디어 생성
const renderProjectMedia = (media) => {

    if (!media || !media.src) {
        return "";
    }

    if (media.type === "video") {

        const poster = media.poster
            ? `poster="${escapeHTML(media.poster)}"`
            : "";

        return `
            <div class="project-media">

                <video
                    class="project-video"
                    width="640"
                    controls
                    playsinline
                    preload="none"
                    ${poster}
                    ${media.muted ? "muted" : ""}
                    ${media.loop ? "loop" : ""}
                    data-autoplay="${media.autoplay === true}">

                    <source
                        src="${escapeHTML(media.src)}"
                        type="video/mp4">

                    동영상을 재생할 수 없습니다.

                </video>

            </div>
        `;
    }

    if (media.type === "image") {

        return `
            <div class="project-media">
                <img
                    src="${escapeHTML(media.src)}"
                    alt="${escapeHTML(
                        media.alt ?? "프로젝트 소개 이미지"
                    )}"
                    loading="lazy">
            </div>
        `;
    }

    return "";
};


// 외부 링크 생성
const renderExternalLink = (url, label) => {

    if (!url) {
        return "";
    }

    try {

        const parsedUrl = new URL(url);

        if (!["https:", "http:"].includes(
            parsedUrl.protocol
        )) {
            return "";
        }

        return `
            <a
                href="${escapeHTML(parsedUrl.href)}"
                class="button button-secondary"
                target="_blank"
                rel="noopener noreferrer">
                ${escapeHTML(label)} ↗
            </a>
        `;

    } catch {
        return "";
    }
};


// 대표 프로젝트 렌더링
const renderFeaturedProjects = (projects) => {

    const visibleProjects = projects
        .filter((project) => project.visible !== false)
        .sort((a, b) => a.order - b.order);

    if (visibleProjects.length === 0) {

        setHTML(
            "#featured-projects",
            "<p>등록된 프로젝트가 없습니다.</p>"
        );

        return;
    }

    const html = visibleProjects.map((project) => {

        const {
            title,
            englishTitle,
            description,
            features,
            technologies,
            architecture,
            websiteUrl,
            githubUrl,
            media
        } = project;

        return `
            <article class="featured-project-card">

                <div class="featured-project-heading">

                    <h4>${escapeHTML(title)}</h4>

                    <p class="project-english-title">
                        ${escapeHTML(englishTitle)}
                    </p>

                </div>

                <div class="featured-project-layout">

                    ${renderProjectMedia(media)}

                    <div class="project-overview">

                        <p>${escapeHTML(description)}</p>

                        <div class="technology-tags">

                            ${(technologies ?? [])
                                .map((technology) => `
                                    <span class="skill-tag">
                                        ${escapeHTML(technology)}
                                    </span>
                                `).join("")}

                        </div>

                        <div class="project-links">

                            ${renderExternalLink(
                                websiteUrl,
                                "View Live Site"
                            )}

                            ${renderExternalLink(
                                githubUrl,
                                "View GitHub"
                            )}

                        </div>

                    </div>

                </div>

                <details class="project-details">

                    <summary>Technical Details</summary>

                    <div class="project-details-content">

                        <h5>Key Features</h5>

                        <ul class="project-features">

                            ${(features ?? [])
                                .map((feature) => `
                                    <li>
                                        <strong>
                                            ${escapeHTML(feature.title)}
                                        </strong>
                                        <p>
                                            ${escapeHTML(feature.description)}
                                        </p>
                                    </li>
                                `).join("")}

                        </ul>

                        <h5>System Architecture</h5>

                        <ol class="architecture-list">

                            ${(architecture ?? [])
                                .map((step) => `
                                    <li>
                                        ${escapeHTML(step)}
                                    </li>
                                `).join("")}

                        </ol>

                    </div>

                </details>

            </article>
        `;

    }).join("");

    setHTML("#featured-projects", html);
};


// ========================================
// 14. Contact
// ========================================

const renderContact = (contact) => {

    setText(
        "#contact .section-heading h2",
        contact.title
    );

    setText(
        "#contact-description",
        contact.description
    );

    setText(
        "#privacy-notice",
        contact.privacyNotice
    );

    const options = contact.subjects.map(
        ({ value, label }) => `
            <option value="${escapeHTML(value)}">
                ${escapeHTML(label)}
            </option>
        `
    ).join("");

    setHTML(
        "#contact-subject",
        `
        <option value="">
            문의 유형을 선택해 주세요.
        </option>
        ${options}
        `
    );
};


// ========================================
// 15. Footer
// ========================================

const renderFooter = (footer, socialLinks) => {

    const year = new Date().getFullYear();

    setText(
        "#copyright",
        `© ${year} ${footer.copyrightName}. All rights reserved.`
    );

    setText(
        "#footer-disclaimer",
        footer.disclaimer
    );

    const html = socialLinks.map(
        ({ name, url }) => renderExternalLink(url, name)
    ).join("");

    setHTML("#social-links", html);
};


// ========================================
// 16. 전체 콘텐츠 렌더링
// ========================================

export const renderProfile = (profile) => {

    renderSite(profile.site);

    renderHero(profile.hero);

    renderAbout(profile.personal, profile.about);

    renderHighlights(profile);

    renderCareer(profile.career);

    renderCertifications(profile.certifications);

    renderAwards(profile.awards);

    renderEvaluationActivities(
        profile.evaluationActivities,
        profile.settings.evaluationPreviewCount
    );

    renderTraining(profile.training);

    renderSkills(profile.skills);

    renderFeaturedProjects(profile.featuredProjects);

    renderContact(profile.contact);

    renderFooter(profile.footer, profile.socialLinks);
};