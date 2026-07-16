const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
const modal = document.querySelector("#project-modal");
const roleRotator = document.querySelector("#role-rotator");
const modalLiveLink = document.querySelector("#modal-live-link");
const modalGithubLink = document.querySelector("#modal-github-link");

const projects = {
  portfolio: {
    category: "Frontend · 2026",
    title: "Personal Portfolio",
    description: "A simple, responsive portfolio built with plain HTML, CSS, and JavaScript. It includes theme persistence, project filters, accessible project details, and a browser-only contact flow.",
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://example.com/portfolio",
    githubUrl: "https://github.com/",
  },
  urban: {
    category: "Machine learning · 2025",
    title: "Urban Intelligence",
    description: "A decision-support workspace that combines property data, locality insights, and explainable price estimates in one focused experience.",
    stack: ["Python", "Flask", "Scikit-learn", "PostgreSQL"],
    liveUrl: "https://example.com/urban-intelligence",
    githubUrl: "https://github.com/",
  },
  disaster: {
    category: "Full stack · 2025",
    title: "Disaster Preparedness",
    description: "A coordination platform for incident reporting, practical preparedness checklists, and clear resource updates during urgent situations.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    liveUrl: "https://example.com/disaster-preparedness",
    githubUrl: "https://github.com/",
  },
};

function setTheme(theme) {
  const light = theme === "light";
  document.body.classList.toggle("light", light);
  themeToggle.querySelector("span").textContent = light ? "☾" : "☀";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  localStorage.setItem("theme", theme);
}

setTheme(localStorage.getItem("theme") || "dark");
themeToggle.addEventListener("click", () => {
  setTheme(document.body.classList.contains("light") ? "dark" : "light");
});

const roles = ["Software Developer", "AI Enthusiast", "AI Engineer"];
let roleIndex = 0;
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(() => {
    roleRotator.classList.add("changing");
    window.setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleRotator.textContent = roles[roleIndex];
      roleRotator.classList.remove("changing");
    }, 180);
  }, 2400);
}

menuToggle.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll(".project-details").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    document.querySelector("#modal-category").textContent = project.category;
    document.querySelector("#modal-title").textContent = project.title;
    document.querySelector("#modal-description").textContent = project.description;
    document.querySelector("#modal-stack").innerHTML = project.stack.map((item) => `<li>${item}</li>`).join("");
    modalLiveLink.href = project.liveUrl;
    modalGithubLink.href = project.githubUrl;
    modal.showModal();
  });
});

document.querySelector("#close-modal").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
  const message = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
  status.textContent = "Opening your email app…";
  window.location.href = `mailto:hello@aasthashukla.dev?subject=${subject}&body=${message}`;
  form.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
