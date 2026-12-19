window.DawAnim = {
  toast(message) {
    let el = document.getElementById("daw-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "daw-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(window.__dawToastTimer);
    window.__dawToastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 2200);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".card, .prayer-card, .stat-card, .hero");
  targets.forEach(el => el.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach(el => observer.observe(el));
});
