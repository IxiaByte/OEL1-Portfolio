document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const roles = [
    "AI-Integrated Systems",
    "Cyber Security & Linux",
    "Community Leader",
    "Academic Tutor"
  ];
  const typedEl = document.getElementById("typedText");
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!typedEl) return;
    const current = roles[roleIndex];
    typedEl.textContent = isDeleting
      ? current.substring(0, charIndex - 1)
      : current.substring(0, charIndex + 1);

    charIndex += isDeleting ? -1 : 1;
    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeLoop, speed);
  }
  typeLoop();

  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("progressBar");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) progressBar.style.width = `${progress}%`;
    if (navbar) navbar.classList.toggle("scrolled", scrollTop > 40);
  });

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => observer.observe(el));

  const filterBtns = document.querySelectorAll(".filter-btn");
  let activeFilter = "all";

  function applyProjectFilter(filter) {
    activeFilter = filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      const category = card.getAttribute("data-category");
      card.classList.toggle("hidden", filter !== "all" && category !== filter);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyProjectFilter(btn.getAttribute("data-filter"));
    });
  });

  const projectsGrid = document.querySelector(".projects-grid");
  if (projectsGrid && window.location.protocol.startsWith("http")) {
    fetch("/api/projects", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((payload) => {
        if (!payload.success || !Array.isArray(payload.data) || payload.data.length === 0) return;

        projectsGrid.innerHTML = payload.data
          .map(
            (project) => `
              <article class="project-card reveal visible" data-category="${project.category}">
                <div class="project-top">
                  <span class="project-type">${project.category.toUpperCase()}</span>
                  <span class="project-year">${project.year}</span>
                </div>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-stack">
                  ${project.stack.map((tech) => `<span>${tech}</span>`).join("")}
                </div>
              </article>
            `
          )
          .join("");

        applyProjectFilter(activeFilter);
      })
      .catch(() => {});
  }
});
