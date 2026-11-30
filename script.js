// HTML 문서 로드 완료 후 실행 (window.onload 활용)
window.onload = function () {
  // 메인 페이지 입문자 성향 추천 폼 이벤트 처리
  let recommendForm = document.getElementById("starter-form");
  if (recommendForm) {
    recommendForm.onsubmit = function (event) {
      event.preventDefault(); // 기본 제출 새로고침 방지

      let userName = document.getElementById("user-name").value;
      let interest = document.getElementById("user-interest").value;
      let resultBox = document.getElementById("recommend-result");

      if (userName === "") {
        alert("닉네임을 입력해 주세요!");
        return;
      }

      let message = "";
      if (interest === "anime") {
        message = userName + "님께는 [애니메이션 페이지]의 '2023년 포켓몬스터' 시리즈나 극장판 '너로 정했다!' 감상을 추천합니다!";
      } else if (interest === "game") {
        message = userName + "님께는 [게임 페이지]의 9세대 '포켓몬스터 스칼렛·바이올렛' 또는 모바일 '포켓몬 카드 게임 Pocket'을 추천합니다!";
      } else if (interest === "goods") {
        message = userName + "님께는 [문화 페이지]에서 '포켓몬 스토어 온라인'과 팝업스토어 정보를 확인해 보시는 것을 추천합니다!";
      } else {
        message = userName + "님께는 [IP 소개 페이지]에서 포켓몬의 역사와 세계 1위 기록부터 가볍게 둘러보시는 것을 추천합니다!";
      }

      resultBox.innerHTML = "<strong>[입문 추천 결과]</strong> " + message;
      resultBox.style.padding = "12px";
      resultBox.style.marginTop = "12px";
      resultBox.style.backgroundColor = "#ffffff";
      resultBox.style.border = "1px solid #ff0000";
    };
  }
};

// 게임 페이지 및 애니 페이지 카테고리 필터 함수
function filterCategory(category, btnElement) {
  let items = document.querySelectorAll(".filter-item");
  let buttons = document.querySelectorAll(".tab-btn");

  // 버튼 활성화 스타일 초기화 및 적용
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active-tab");
  }
  if (btnElement) {
    btnElement.classList.add("active-tab");
  }

  // 선택한 카테고리만 화면에 표시
  for (let i = 0; i < items.length; i++) {
    if (category === "all" || items[i].getAttribute("data-category") === category) {
      items[i].style.display = "block";
    } else {
      items[i].style.display = "none";
    }
  }
}