document.addEventListener("DOMContentLoaded", () => {
  // --- TEMA DEĞİŞTİRİCİ ---
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = themeToggle.querySelector("i");
  const htmlElement = document.documentElement;

  const savedTheme = localStorage.getItem("theme") || "dark";
  htmlElement.setAttribute("data-theme", savedTheme);
  if (savedTheme === "light") {
    themeIcon.classList.replace("fa-sun", "fa-moon");
  }

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    if (currentTheme === "dark") {
      htmlElement.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
      themeIcon.classList.replace("fa-sun", "fa-moon");
    } else {
      htmlElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      themeIcon.classList.replace("fa-moon", "fa-sun");
    }
  });

  // --- KAYDIRMA ANİMASYONU ---
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    {
      threshold: 0.1, // Elementin %10'u göründüğünde animasyonu başlat
    }
  );

  // Animasyon uygulanacak tüm bölümleri seç
  const sections = document.querySelectorAll(".fade-in-section");
  sections.forEach((section) => {
    observer.observe(section);
  });
});
