
const testButton = document.querySelector("#test-button");
const testResult = document.querySelector("#test-result");
const jsonResult = document.querySelector("#json-result");

// JavaScript 연결 테스트
testButton.addEventListener("click", () => {
    testResult.textContent = "JavaScript 연결 성공!";
});

// JSON 데이터 불러오기 테스트
const loadProfile = async () => {
    try {
        const response = await fetch("data/profile.json");

        if (!response.ok) {
            throw new Error("JSON 데이터를 불러올 수 없습니다.");
        }

        const profile = await response.json();

        jsonResult.textContent = `JSON 연결 성공: ${profile.englishName}`;

    } catch (error) {
        jsonResult.textContent = "JSON 연결 실패";
        console.error(error);
    }
};

loadProfile();
