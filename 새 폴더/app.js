let map;
let userMarker = null;
let userId = null;
let roomCode = null;
let role = null;

document.addEventListener("DOMContentLoaded", () => {
  const joinBtn = document.getElementById("joinBtn");
  const rulesBtn = document.getElementById("rulesBtn");
  const closeRulesBtn = document.getElementById("closeRulesBtn");

  joinBtn.addEventListener("click", joinGame);
  rulesBtn.addEventListener("click", () => {
    document.getElementById("rulesModal").style.display = "block";
  });
  closeRulesBtn.addEventListener("click", () => {
    document.getElementById("rulesModal").style.display = "none";
  });
});

function joinGame() {
  roomCode = document.getElementById("roomCode").value.trim();
  const nickname = document.getElementById("nickname").value.trim();
  role = document.getElementById("role").value;

  if (!roomCode || !nickname) {
    alert("방 코드와 닉네임을 입력하세요.");
    return;
  }

  userId = `${roomCode}_${nickname}`;

  document.getElementById("login").style.display = "none";
  document.getElementById("game").style.display = "block";

  if (navigator.geolocation) {
    navigator.geolocation.watchPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        if (!map) {
          map = new google.maps.Map(document.getElementById("map"), {
            center: { lat, lng },
            zoom: 16,
          });
          userMarker = new google.maps.Marker({
            position: { lat, lng },
            map: map,
            label: role === "tagger" ? "T" : "R",
          });
        } else {
          userMarker.setPosition({ lat, lng });
          map.setCenter({ lat, lng });
        }

        // TODO: 서버에 위치 저장 및 거리 판정
      },
      (error) => {
        alert("위치 정보를 사용할 수 없습니다.");
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 5000 }
    );
  } else {
    alert("이 기기는 위치 정보를 지원하지 않습니다.");
  }
}
