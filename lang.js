/* 언어 고르기(사장님 2026-12-22 "영어가 기본, 한국어는 한국 사람만"). 홈(index.html 맨 위)과 같은 규칙:
   ①주소의 ?lang= ②홈에서 고른 것 ③한국 시간대이거나 브라우저가 한국어면 한국어, 아니면 영어. 검색 로봇은 있는 그대로 본다.
   <script src="lang.js" data-en="영어판 주소"> 로 쓰면 영어 손님을 그 주소로 보낸다. */
window.AW_EN = (function () {
  var m = /[?&]lang=(en|ko|id|tw|th|es|fr|de|pt|ja)(&|$)/.exec(location.search), p = m && m[1];
  if (!p) try { p = localStorage.getItem('aw_sitelang'); } catch (e) {}
  if (p) return p !== 'ko';
  if (/bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|kakaotalk-scrap|yeti/i.test(navigator.userAgent)) return false;
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  return !(tz === 'Asia/Seoul' || /^ko/i.test(navigator.language || ''));
})();
/* 게시판·로그인은 나라별 언어로(사장님 2026-12-27): <script src="lang.js" data-more="board|login|pay">
   AW_LANG = ko·en·id·tw·th·es·fr·de·pt·ja, 글은 lang/<말>.js 의 AW_T. ①주소의 ?lang= ②홈에서 고른 것(aw_local) ③브라우저 말, 영어 브라우저면 시간대(영어 홈 index-en.html 맨 위와 같은 규칙).
   앱·확장·메일은 한국어가 아니면 다 ?lang=en 으로 여니, 로그인에서는 en 이어도 ②③을 본다. 게시판이 넘긴 것(lx=1)은 그대로 쓴다. */
(function () {
  var more = document.currentScript.dataset.more, s = location.search;
  if (!more) return;
  var m = /[?&]lang=(en|ko|id|tw|th|es|fr|de|pt|ja)(&|$)/.exec(s), pay = more === 'pay', p = pay ? (m && m[1] !== 'ko' && m[1]) || '' : window.AW_EN ? (m && m[1]) || '' : 'ko';   // pay = 달러 결제(buy-en)·영어 약관(terms-en): 한국 손님이 일부러 열어도 영어
  if (p === 'en' && more === 'login' && !/[?&]lx=1(&|$)/.test(s)) p = '';
  if (!p) try { p = localStorage.getItem('aw_local') || ''; } catch (e) {}
  if (!p && !/bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|kakaotalk-scrap|yeti/i.test(navigator.userAgent)) {
    var l = (navigator.language || '').toLowerCase(), tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    p=/^(id|in)\b/.test(l)?'id':/^zh/.test(l)?'tw':/^th\b/.test(l)?'th':(/^(es|fr|de|pt|ja)\b/.exec(l)||[])[1]||(/^en/.test(l)?({'Asia/Jakarta':'id','Asia/Pontianak':'id','Asia/Makassar':'id','Asia/Jayapura':'id','Asia/Taipei':'tw','Asia/Bangkok':'th','Asia/Tokyo':'ja','Europe/Paris':'fr','Europe/Berlin':'de','Europe/Vienna':'de','Europe/Madrid':'es','Atlantic/Canary':'es','Europe/Lisbon':'pt','Atlantic/Madeira':'pt','Atlantic/Azores':'pt'})[tz]||(/^America\/(Argentina\/.*|Buenos_Aires|Cordoba|Mexico_City|Monterrey|Merida|Cancun|Tijuana|Chihuahua|Hermosillo|Mazatlan|Bogota|Lima|Santiago|Caracas|Guayaquil|Montevideo|Asuncion|La_Paz|Panama|Costa_Rica|Guatemala|El_Salvador|Tegucigalpa|Managua|Santo_Domingo|Havana)$/.test(tz)?'es':/^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Rio_Branco|Boa_Vista|Maceio|Araguaina|Santarem|Noronha)$/.test(tz)?'pt':''):'');
  }
  window.AW_LANG = /^(ko|id|tw|th|es|fr|de|pt|ja)$/.test(p) ? p : 'en';
  if (p !== 'ko' && window.AW_LANG !== 'en') document.write('<script src="lang/' + (pay ? 'pay-' : '') + window.AW_LANG + '.js?v=1"><\/script>');
})();
// 화면에 쓸 글: 영어 위에 그 나라 말을 덮는다(빠진 글은 영어)
window.awText = function (en, k) { return Object.assign({}, en, window.AW_T && window.AW_T[k]); };
window.AW_HTML = window.AW_LANG === 'tw' ? 'zh-Hant' : window.AW_LANG;                                              // html lang
window.AW_LOC = { ko: 'ko-KR', en: 'en-US', tw: 'zh-TW', pt: 'pt-BR' }[window.AW_LANG] || window.AW_LANG;          // 날짜
window.AW_GLOC = { tw: 'zh_TW', pt: 'pt_BR' }[window.AW_LANG] || window.AW_LANG;                                   // 구글 단추
(function () {
  var to = document.currentScript.dataset.en;
  // #자리(키 다시 받기 등)를 콕 집어 온 사람, 원화 결제가 안 돼 돌아온 사람(?code=)은 그대로 둔다. 옛 주소(github.io)는 새 주소로 넘어간 뒤에 고른다
  if (!to || !window.AW_EN || location.hash || /[?&]code=/.test(location.search) || location.hostname === 'lovesjy201201.github.io') return;
  if (to.charAt(0) === '#') { document.documentElement.lang = 'en'; addEventListener('DOMContentLoaded', function () { location.replace(to); }); }
  else location.replace(to + location.search);
})();
// 화면 아래 상호 줄·로고처럼 늘 있는 글: data-awen에 영어를 적어 둔다
if (window.AW_EN) addEventListener('DOMContentLoaded', function () { document.querySelectorAll('[data-awen]').forEach(function (e) { e.textContent = e.dataset.awen; }); });
