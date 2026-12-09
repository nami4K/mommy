'use strict';
/* 모든 스크립트를 읽은 뒤에 시작합니다 */
boot();
/* 새로 추가된 꾸미기 중 이미 조건을 채운 것은 바로 열어 줘요 */
if (P()) setTimeout(() => announceUnlocks(), 800);
/* 앱이 열려 있을 때 받은 링크(#add=…)를 눌러도 받기 */
window.addEventListener('hashchange', () => {
  const m = location.hash.match(/^#add=(.+)$/);
  if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  pendingImport = decodeURIComponent(m[1]);
  checkPendingImport();
});
