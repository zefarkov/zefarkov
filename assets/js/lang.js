// First visit to "/": open the page in the browser's language. A chosen language wins afterwards.
(() => {
  if (location.hostname === "www.zefarkov.uz") {
    location.replace("https://zefarkov.uz" + location.pathname);
    return;
  }
  if (location.pathname !== "/" || /bot|crawl|spider/i.test(navigator.userAgent)) return;
  let lang = null;
  try { lang = localStorage.getItem("portfolio-lang"); } catch {}
  if (!lang) {
    const own = (navigator.language || "").slice(0, 2).toLowerCase();
    lang = own === "uz" ? "uz" : ["ru", "be", "kk", "ky", "tg", "uk"].includes(own) ? "ru" : "en";
  }
  if (lang === "uz" || lang === "en") location.replace(`/${lang}/`);
})();
