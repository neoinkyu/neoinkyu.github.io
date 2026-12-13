/* ========================================
   ingu Personal Portfolio
   Project Media Management
   ======================================== */


// ========================================
// 1. 프로젝트 영상 초기화
// ========================================

export const initializeProjectMedia = () => {

    const videos = document.querySelectorAll(
        '.project-video[data-autoplay="true"]'
    );


    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    if (!("IntersectionObserver" in window)) {

        return;

    }


    // ========================================
    // 2. 영상 화면 진입 여부 감지
    // ========================================

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                const video = entry.target;


                const isVisible =
                    entry.isIntersecting &&
                    entry.intersectionRatio >= 0.5;


                // 화면에 충분히 표시되는 경우
                if (isVisible) {

                    if (motionPreference.matches) {

                        return;

                    }


                    // 자동 재생을 위한 음소거
                    video.muted = true;


                    // 브라우저 자동 재생 제한 대응
                    video.play().catch(() => {

                        // 자동 재생이 차단되면
                        // 기본 재생 버튼으로 이용

                    });

                } else {

                    // 화면 밖으로 벗어나면 정지
                    video.pause();

                }

            });

        },

        {
            threshold: 0.5
        }

    );


    // ========================================
    // 3. 영상 감시 시작
    // ========================================

    videos.forEach((video) => {

        observer.observe(video);

    });


    // ========================================
    // 4. 모션 감소 설정 변경 대응
    // ========================================

    motionPreference.addEventListener(
        "change",
        (event) => {

            if (event.matches) {

                videos.forEach((video) => {

                    video.pause();

                });

            }

        }
    );

};