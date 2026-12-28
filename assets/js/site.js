(() => {
  document.querySelectorAll("[data-lang]").forEach((a) =>
    a.addEventListener("click", () => {
      try { localStorage.setItem("portfolio-lang", a.dataset.lang); } catch {}
    }));

  // Sections scroll without adding a hash to the address.
  document.querySelectorAll('nav a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelector(a.hash).scrollIntoView();
    }));

  const track = (eventType, page, ref) =>
    fetch("https://track.zefarkov.uz/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventType, page, ref, ua: navigator.userAgent }),
    }).catch(() => {});
  track("visit", location.pathname, document.referrer || "");
  document.getElementById("cv").addEventListener("click", () => track("download", "cv", location.pathname));
})();
