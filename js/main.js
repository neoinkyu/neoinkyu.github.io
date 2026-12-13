/* ========================================
   ingu Personal Portfolio
   Main JavaScript
   ======================================== */

import {
    loadProfile,
    renderProfile
} from "./profile.js";

import {
    initializeNavigation
} from "./navigation.js";

import {
    initializeTheme
} from "./theme.js";

import {
    initializeGitHub
} from "./github.js";

import {
    initializeContact
} from "./contact.js";

import {
    initializeAnimations
} from "./animation.js";

import {
    initializeProjectMedia
} from "./media.js";

// 웹사이트 초기화
const initializeApp = async () => {

    try {

        // 테마 설정 초기화
        initializeTheme();

        // 1. JSON 데이터 불러오기
        const profile = await loadProfile();

        // 2. 전체 콘텐츠 화면 표시
        renderProfile(profile);

        // 네비게이션 및 스크롤 기능 초기화
        initializeNavigation();

        // GitHub API 연동 초기화
        initializeGitHub(profile.github);

        // 문의 폼 초기화
        initializeContact(profile.contact);

        // 타이핑 및 스크롤 등장 애니메이션 초기화
        initializeAnimations(profile.hero.typingTexts);

        // 프로젝트 영상 자동 재생 초기화
        initializeProjectMedia();

        // 3. 실행 결과 확인
        console.log("ingu Portfolio initialized.");
        console.log("Profile data loaded successfully.");
        console.log("Profile rendered successfully.");

        console.log("Career:", profile.career.length);
        console.log(
            "Certifications:",
            profile.certifications.length
        );
        console.log("Awards:", profile.awards.length);
        console.log(
            "Evaluation Activities:",
            profile.evaluationActivities.length
        );
        console.log(
            "Skill Categories:",
            profile.skills.length
        );
        console.log(
            "Featured Projects:",
            profile.featuredProjects.length
        );

    } catch (error) {

        console.error(
            "Portfolio initialization failed:",
            error
        );

        const description = document.querySelector(
            "#hero-description"
        );

        if (description) {
            description.textContent =
                "프로필 정보를 불러올 수 없습니다.";
        }
    }
};


// 웹사이트 초기화 실행
initializeApp();
