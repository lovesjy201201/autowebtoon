/* 언어 고르기(사장님 2026-12-22 "영어가 기본, 한국어는 한국 사람만"). 홈(index.html 맨 위)과 같은 규칙:
   ①주소의 ?lang= ②홈에서 고른 것 ③한국 시간대이거나 브라우저가 한국어면 한국어, 아니면 영어. 검색 로봇은 있는 그대로 본다.
   <script src="lang.js" data-en="영어판 주소"> 로 쓰면 영어 손님을 그 주소로 보낸다. */
window.AW_EN = (function () {
  var m = /[?&]lang=(en|ko)(&|$)/.exec(location.search), p = m && m[1];
  if (!p) try { p = localStorage.getItem('aw_sitelang'); } catch (e) {}
  if (p) return p === 'en';
  if (/bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|kakaotalk-scrap|yeti/i.test(navigator.userAgent)) return false;
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  return !(tz === 'Asia/Seoul' || /^ko/i.test(navigator.language || ''));
})();
(function () {
  var to = document.currentScript.dataset.en;
  // #자리(키 다시 받기 등)를 콕 집어 온 사람, 원화 결제가 안 돼 돌아온 사람(?code=)은 그대로 둔다. 옛 주소(github.io)는 새 주소로 넘어간 뒤에 고른다
  if (!to || !window.AW_EN || location.hash || /[?&]code=/.test(location.search) || location.hostname === 'lovesjy201201.github.io') return;
  if (to.charAt(0) === '#') { document.documentElement.lang = 'en'; addEventListener('DOMContentLoaded', function () { location.replace(to); }); }
  else location.replace(to + location.search);
})();
// 화면 아래 상호 줄·로고처럼 늘 있는 글: data-awen에 영어를 적어 둔다
if (window.AW_EN) addEventListener('DOMContentLoaded', function () { document.querySelectorAll('[data-awen]').forEach(function (e) { e.textContent = e.dataset.awen; }); });
