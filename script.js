// 카테고리 필터링 처리 (게임 / 애니 페이지 탭 버튼용)
function filterCategory(category, btnElement) {
  const buttons = document.querySelectorAll(".tab-btn");
  const items = document.querySelectorAll(".filter-item");

  buttons.forEach(function (btn) {
    btn.classList.remove("active-tab");
  });
  if (btnElement) {
    btnElement.classList.add("active-tab");
  }

  for (let idx = 0; idx < items.length; idx++) {
    const itemCategory = items[idx].getAttribute("data-category");
    const isMatch = category === "all" || itemCategory === category;
    items[idx].style.display = isMatch ? "block" : "none";
  }
}

// 추천 코스 문구 생성
function buildRecommendationText(nickname, interestKey) {
  switch (interestKey) {
    case "anime":
      return nickname + "님께는 [애니메이션 페이지]의 '2023년 포켓몬스터' 시리즈나 극장판 '너로 정했다!' 감상을 추천합니다!";
    case "game":
      return nickname + "님께는 [게임 페이지]의 9세대 '포켓몬스터 스칼렛·바이올렛' 또는 모바일 '포켓몬 카드 게임 Pocket'을 추천합니다!";
    case "goods":
      return nickname + "님께는 [문화 페이지]에서 '포켓몬 스토어 온라인'과 팝업스토어 정보를 확인해 보시는 것을 추천합니다!";
    default:
      return nickname + "님께는 [IP 소개 페이지]에서 포켓몬의 역사와 세계 1위 기록부터 가볍게 둘러보시는 것을 추천합니다!";
  }
}

// 문서 로드 후 입문자 추천 폼 연결
window.onload = function () {
  const recommendForm = document.getElementById("starter-form");
  if (!recommendForm) {
    return;
  }

  recommendForm.onsubmit = function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("user-name");
    const interestSelect = document.getElementById("user-interest");
    const resultBox = document.getElementById("recommend-result");
    const nickname = nameInput.value.trim();

    if (!nickname) {
      alert("닉네임을 입력해 주세요!");
      return;
    }

    const guideText = buildRecommendationText(nickname, interestSelect.value);
    resultBox.innerHTML = "<strong>[입문 추천 결과]</strong> " + guideText;
    resultBox.style.backgroundColor = "#ffffff";
    resultBox.style.border = "1px solid #ff0000";
    resultBox.style.marginTop = "12px";
    resultBox.style.padding = "12px";
  };
};