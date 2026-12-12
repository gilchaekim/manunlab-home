/** 첫 화면이 깜빡이지 않도록 렌더 전에 테마를 적용하는 인라인 스크립트. "use client" 모듈 밖에 둬야 서버 레이아웃이 실제 문자열을 받는다. */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;
