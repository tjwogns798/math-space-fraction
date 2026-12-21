// ===== 설정 =====
// API_URL: Apps Script 웹 앱 주소(…/exec). 비워 두면 "테스트 모드"로 동작합니다.
//          (테스트 모드에서는 이 기기 안에만 기록되고, 교사 비밀번호는 snow1234)
window.APP_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbzDt_MgZ7cBlY1c5dbx53B5SQk8FbL-Iwxbuf3lwVVBcisWe84lZ7bnO28FsQqgTqL6zw/exec',
  QUIZ_INTERVAL: 25,   // 몇 초마다 문제가 나올지
  START_LIVES: 3,
  MAX_LIVES: 5,
};

// 차시 목록 (id는 구글 시트 [설정] 탭의 차시ID와 같아야 합니다)
window.LESSONS = [
  { id: '1', no: '1차시', title: '분수로 나타내기', sub: '묶음 · 부분과 전체', icon: '🍬', ready: true },
  { id: '2', no: '2차시', title: '전체의 분수만큼 (1)', sub: '몇 개일까요?', icon: '🍓', ready: true },
  { id: '3', no: '3차시', title: '전체의 분수만큼 (2)', sub: '길이 · 시간', icon: '📏', ready: true },
  { id: '4', no: '4차시', title: '진분수와 가분수', sub: '진분수 · 가분수 · 자연수', icon: '🍕', ready: true },
  { id: '5', no: '5차시', title: '대분수', sub: '가분수 ↔ 대분수', icon: '🍰', ready: true },
  { id: '6', no: '6차시', title: '분수의 크기 비교', sub: '분모가 같은 분수', icon: '⚖️', ready: true },
  { id: 'final', no: '단원 평가', title: '외계인 대장전', sub: '열린 차시 문제 모두 · 대왕 외계인 자주 등장', icon: '👑', ready: true },
];
