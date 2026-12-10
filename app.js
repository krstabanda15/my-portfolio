"use strict";

const STORAGE_KEY = "kim-reuben-tabanda-portfolio-content-v10";
const SESSION_KEY = "kim-reuben-tabanda-portfolio-admin";
const ADMIN_PASSCODE = "change-me-2026";
const ADMIN_IDLE_LIMIT_MS = 15 * 60 * 1000;
const ADMIN_IDLE_WARNING_MS = 60 * 1000;
const defaultContent = {
  name: "Kim Reuben Tabanda",
  username: "@kimreuben",
  logoImage: "",
  title: "Programmer building web, mobile, and database-backed applications",
  headline:
    "Entry-level programmer focused on practical applications, clean interfaces, and reliable data-driven workflows.",
  about:
    "I build web and mobile projects using Python, HTML, CSS, JavaScript, TypeScript, React, PHP, and Supabase. My recent work is PawMap Mobile, a rescue app designed to help submit reports, organize rescue information, and monitor case progress. I am looking for a programmer or junior developer role where I can contribute to real products, learn from production code, and keep improving my engineering fundamentals.",
  location: "Philippines",
  availability: "Open to programmer roles",
  email: "k.tabanda29@gmail.com",
  github: "https://github.com/krstabanda15",
  linkedin: "https://www.linkedin.com/in/kim-reuben-tabanda-90872640b/",
  vercel: "https://vercel.com/kim-reuben-tabanda-s-projects",
  stats: [
    { label: "Recent project", value: "PawMap Mobile" },
    { label: "Frontend", value: "React" },
    { label: "Backend/data", value: "Supabase" },
    { label: "Main languages", value: "Python + JS" },
  ],
  skills: {
    Languages: ["Python", "JavaScript", "TypeScript", "PHP"],
    "Web & Mobile": ["HTML", "CSS", "React", "React Native", "Expo", "Mobile UI"],
    "Backend & Data": ["Supabase", "REST APIs", "Database Design"],
    Tools: ["Git"],
  },
  projects: [
    {
      name: "PawMap Mobile Rescue App",
      type: "Mobile App",
      description:
        "A mobile rescue-reporting app for submitting cases, tracking progress, and keeping rescue information organized. My work covered app screens, navigation, data handling, and user-facing workflows using React Native, Expo, TypeScript, and Supabase.",
      tech: ["React Native", "Expo", "TypeScript", "Supabase"],
      status: "Recent project",
      link: "https://pawmapph.vercel.app",
    },
    {
      name: "My Portfolio",
      type: "Website",
      description:
        "A resume-style portfolio with a private admin editor for updating profile, projects, skills, and experience without editing the HTML directly.",
      tech: ["HTML", "CSS", "JavaScript"],
      status: "Current website",
      link: "https://kimreubentabanda.vercel.app",
    },
    {
      name: "KRST Mobile Website",
      type: "Web Application",
      description:
        "A recent mobile-friendly website project focused on responsive layouts, clean presentation, and accessible web delivery.",
      tech: ["HTML", "CSS", "JavaScript", "Vercel"],
      status: "Recent project",
      link: "https://krst.vercel.app",
    },
    {
      "name": "Efetebe Aqua and Agricultural Corp Payroll System",
      "type": "Web Application",
      "status": "Recent Project",
      "description": "A responsive payroll system for employee records, salary computation, and payroll management, accessible on desktop and mobile browsers.",
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "Bootstrap",
        "Vercel"
      ],
      "link": "https://efetebeaquaandagriculturalcorp.vercel.app"
    },
    {
      "name": "PTA Cybersecurity Awareness Website",
      "type": "Web Application",
      "status": "Recent Project",
      "description": "A web-based cybersecurity awareness platform promoting safe online practices through the ?Pause, Think, Act? framework with an accessible and responsive design.",
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "Bootstrap",
        "Netlify"
      ],
      "link": "https://ptacybersite.netlify.app"
    },
    {
      "name": "TabandaTato Game",
      "type": "Web Game",
      "status": "Recent Project",
      "description": "A browser-based interactive game project focused on engaging gameplay, user interaction, and responsive web accessibility.",
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "GitHub Pages"
      ],
      "link": "https://krstabanda15.github.io/TabandaTato-game"
    },
    {
      "name": "KADATech",
      "type": "E-Commerce Website",
      "status": "Recent Project",
      "description": "A modern and responsive front-end e-commerce website for tech and gaming products, focused on clean UI/UX, easy product browsing, and a user-friendly shopping experience.",
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "Vercel"
      ],
      "link": "https://kadatech.vercel.app/"
    },
  ],
  experience: [
    {
      role: "Independent Software Projects",
      period: "Ongoing",
      description:
        "Building portfolio applications, including PawMap Mobile, using React Native, Expo, TypeScript, Supabase, and web technologies.",
    },
    {
      role: "Technical Service Representative — Concentrix",
      period: "December 07, 2022 – May 20, 2025",
      description:
        "Supported home internet, digital cable, and home phone services. Diagnosed connectivity and gateway issues, guided customers through modem and router setup, and used diagnostic and CRM tools to investigate service problems.",
    },
    {
      role: "Technical and Sales Representative — Teleperformance",
      period: "June 8, 2022 – November 26, 2022",
      description:
        "Provided technical support for SiriusXM subscribers, troubleshooting hardware, activation, connectivity, and mobile streaming issues while assisting with sales and customer accounts.",
    },
    {
      role: "Customer Service Representative — iQor",
      period: "April 22–May 15, 2022",
      description:
        "Supported the 1-800-Flowers portfolio by phone, chat, and email. Helped with orders and deliveries, resolved customer concerns, and processed refunds, exchanges, and order changes.",
    },
    {
      role: "Online ESL Teacher — 51Talk",
      period: "May 2018–April 2022",
      description:
        "Taught English to Chinese students using lessons and activities for speaking, writing, reading, and listening. Assessed progress and gave feedback on assignments.",
    },
  ],
  education: [
    {
      role: "Bachelor of Science in Information System",
      period: "Fourth-year undergraduate",
      description:
        "Currently pursuing the BSIS program at the University of Negros Occidental - Recoletos.",
    },
    {
      role: "Secondary — High School Diploma",
      period: "2014–2015",
      description:
        "Dr. Vicente F. Gustilo Memorial National High School. Cadiz City, Negros Occidental.",
    },
    {
      role: "Primary — Elementary Diploma",
      period: "2010–2011",
      description:
        "Cadiz East Elementary School - 1. Cadiz City, Negros Occidental.",
    },
  ],
};

let content = loadContent();
let pendingLogoImage = null;
let idleWarningTimer = null;
let idleLogoutTimer = null;
let idleCountdownTimer = null;
let idleLogoutAt = 0;

function normalizeContent(rawContent) {
  const storedSkills = rawContent?.skills;
  const skills = Array.isArray(storedSkills)
    ? { "Core Skills": storedSkills }
    : storedSkills && typeof storedSkills === "object"
      ? storedSkills
      : defaultContent.skills;

  return {
    ...structuredClone(defaultContent),
    ...rawContent,
    stats: Array.isArray(rawContent?.stats) ? rawContent.stats : defaultContent.stats,
    skills,
    projects: Array.isArray(rawContent?.projects) ? rawContent.projects : defaultContent.projects,
    experience: Array.isArray(rawContent?.experience) ? rawContent.experience : defaultContent.experience,
    education: Array.isArray(rawContent?.education) ? rawContent.education : defaultContent.education,
  };
}

function loadContent() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return normalizeContent(JSON.parse(saved));

    // Preserve profile edits while updating corrected timeline data.
    const previousV9 = localStorage.getItem("kim-reuben-tabanda-portfolio-content-v9");
    const previousV8 = localStorage.getItem("kim-reuben-tabanda-portfolio-content-v8");
    const previousV7 = localStorage.getItem("kim-reuben-tabanda-portfolio-content-v7");
    const previousV6 = localStorage.getItem("kim-reuben-tabanda-portfolio-content-v6");
    const previousV5 = localStorage.getItem("kim-reuben-tabanda-portfolio-content-v5");
    const previousV4 = localStorage.getItem("kim-reuben-tabanda-portfolio-content-v4");
    const previous = previousV9 || previousV8 || previousV7 || previousV6 || previousV5 || previousV4 ||
      localStorage.getItem("kim-reuben-tabanda-portfolio-content-v3") ||
      localStorage.getItem("kim-reuben-tabanda-portfolio-content-v2");
    const migrated = normalizeContent(previous ? JSON.parse(previous) : {});
    migrated.education = structuredClone(defaultContent.education);
    migrated.experience = structuredClone(defaultContent.experience);
    if (!previousV9 && !previousV8 && !previousV7 && !previousV6 && !previousV5 && !previousV4) {
      migrated.projects = structuredClone(defaultContent.projects);
      migrated.skills = structuredClone(defaultContent.skills);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    return migrated;
  } catch {
    return normalizeContent({});
  }
}

async function saveContent(nextContent) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextContent));
  content = nextContent;
  renderPublicView();
}

function text(value) {
  return value || "";
}

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = text(value);
  });
}

function setLinks() {
  document.querySelectorAll("[data-link='email']").forEach((link) => {
    link.href = content.email ? `mailto:${content.email}` : "#contact";
    if (!link.textContent.trim() || link.dataset.bind === "email") {
      link.textContent = content.email || "Email";
    }
  });

  document.querySelectorAll("[data-link='github']").forEach((link) => {
    link.href = content.github || "#";
  });

  document.querySelectorAll("[data-link='linkedin']").forEach((link) => {
    link.href = content.linkedin || "#";
  });

  document.querySelectorAll("[data-link='vercel']").forEach((link) => {
    link.href = content.vercel || "#";
  });
}

function renderPublicView() {
  document.querySelectorAll("[data-bind]").forEach((node) => {
    const key = node.dataset.bind;
    node.textContent = text(content[key]);
  });

  renderLogo();
  setLinks();
  renderStats();
  renderProjects();
  renderSkills();
  renderTimeline("experience-list", content.experience);
  renderTimeline("education-list", content.education);
}

function renderLogo() {
  document.querySelectorAll("[data-logo-mark]").forEach((node) => {
    node.textContent = "";

    if (content.logoImage) {
      const image = document.createElement("img");
      image.src = content.logoImage;
      image.alt = "Kim Reuben Tabanda logo";
      node.appendChild(image);
      return;
    }

    node.textContent = "KR";
  });
}

function renderLogoPreview(value = content.logoImage) {
  const preview = document.getElementById("logo-preview");
  if (!preview) return;

  preview.textContent = "";

  if (value) {
    const image = document.createElement("img");
    image.src = value;
    image.alt = "Logo preview";
    preview.appendChild(image);
    return;
  }

  preview.textContent = "KR";
}

function renderStats() {
  const list = document.getElementById("stats");
  list.innerHTML = content.stats
    .map(
      (item) => `
        <div class="col-6 col-lg-3">
          <div class="stat reveal-up">
            <strong>${escapeHtml(item.value)}</strong>
            <span>${escapeHtml(item.label)}</span>
          </div>
        </div>
      `,
    )
    .join("");
}

let activeProjectFilter = "all";

function getProjectCategory(project) {
  const type = String(project.type || "").toLowerCase();
  if (/e[ -]?commerce|ecommerce/.test(type)) return "ecommerce";
  if (/game/.test(type)) return "games";
  if (/mobile|app/.test(type) && !/web application/.test(type)) return "mobile";
  return "websites";
}

function renderProjects() {
  const list = document.getElementById("projects-list");
  const projects = content.projects.filter((project) =>
    activeProjectFilter === "all" || getProjectCategory(project) === activeProjectFilter
  );
  list.innerHTML = projects.length ? projects
    .map(
      (project) => `
        <div class="col-md-6">
          <article class="project-card reveal-up">
            <header>
              <div>
                <h3>${escapeHtml(project.name)}</h3>
                <p>${escapeHtml(project.status)}</p>
              </div>
              <span class="repo-type">${escapeHtml(project.type)}</span>
            </header>
            <p>${escapeHtml(project.description)}</p>
            <div class="tech-row">
              ${(project.tech || []).map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
            </div>
            <div class="project-footer">
              <span>Featured build</span>
              ${project.link ? `<a href="${escapeAttribute(project.link)}" target="_blank" rel="noreferrer">View project</a>` : ""}
            </div>
          </article>
        </div>
      `,
    )
    .join("") : `<div class="col-12"><p class="project-empty">No projects in this category yet.</p></div>`;
}

document.getElementById("project-filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-project-filter]");
  if (!button) return;
  activeProjectFilter = button.dataset.projectFilter;
  document.querySelectorAll("#project-filters [data-project-filter]").forEach((filterButton) => {
    const isActive = filterButton === button;
    filterButton.classList.toggle("is-active", isActive);
    filterButton.setAttribute("aria-pressed", String(isActive));
  });
  renderProjects();
});

function renderSkills() {
  const list = document.getElementById("skills-list");
  const groups = Array.isArray(content.skills) ? { "Core Skills": content.skills } : content.skills;
  list.innerHTML = Object.entries(groups)
    .map(([category, skills]) => `
      <section class="skill-group">
        <h3>${escapeHtml(category)}</h3>
        <div class="skill-cloud">${(skills || []).map((skill) => `<span class="skill">${escapeHtml(skill)}</span>`).join("")}</div>
      </section>
    `)
    .join("");
}

function renderTimeline(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = items
    .map(
      (item) => `
        <article class="timeline-item">
          <h3>${escapeHtml(item.role)}</h3>
          ${item.period ? `<time>${escapeHtml(item.period)}</time>` : ""}
          <p>${escapeHtml(item.description)}</p>
        </article>
      `,
    )
    .join("");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}

function route() {
  const isAdmin = window.location.hash === "#admin";
  document.getElementById("public-view").hidden = isAdmin;
  document.getElementById("admin-view").hidden = !isAdmin;

  if (isAdmin) {
    syncAdminState();
  }
}

function syncBackToTop() {
  const button = document.querySelector(".back-to-top");
  if (!button) return;

  button.classList.toggle("is-visible", window.scrollY > 520);
}

function isLoggedIn() {
  return sessionStorage.getItem(SESSION_KEY) === "true";
}

function getIdleWarning() {
  return document.getElementById("idle-warning");
}

function setIdleWarningVisible(isVisible) {
  const warning = getIdleWarning();
  if (!warning) return;

  warning.hidden = !isVisible;
}

function updateIdleCountdown() {
  const countdown = document.getElementById("idle-countdown");
  if (!countdown) return;

  const secondsLeft = Math.max(0, Math.ceil((idleLogoutAt - Date.now()) / 1000));
  countdown.textContent = String(secondsLeft);
}

function clearIdleTimers() {
  window.clearTimeout(idleWarningTimer);
  window.clearTimeout(idleLogoutTimer);
  window.clearInterval(idleCountdownTimer);
  idleWarningTimer = null;
  idleLogoutTimer = null;
  idleCountdownTimer = null;
  idleLogoutAt = 0;
}

async function logoutAdmin(message = "") {
  clearIdleTimers();
  setIdleWarningVisible(false);

  sessionStorage.removeItem(SESSION_KEY);
  syncAdminState();

  const loginHint = document.getElementById("login-hint");
  if (message && loginHint) {
    loginHint.textContent = message;
  }
}

function showIdleWarning() {
  if (!isLoggedIn()) return;

  idleLogoutAt = Date.now() + ADMIN_IDLE_WARNING_MS;
  setIdleWarningVisible(true);
  updateIdleCountdown();

  window.clearInterval(idleCountdownTimer);
  idleCountdownTimer = window.setInterval(updateIdleCountdown, 1000);

  window.clearTimeout(idleLogoutTimer);
  idleLogoutTimer = window.setTimeout(() => {
    logoutAdmin("You were logged out after no response to the activity check.");
  }, ADMIN_IDLE_WARNING_MS);
}

function resetAdminIdleTimer() {
  if (!isLoggedIn()) {
    clearIdleTimers();
    setIdleWarningVisible(false);
    return;
  }

  clearIdleTimers();
  setIdleWarningVisible(false);
  idleWarningTimer = window.setTimeout(showIdleWarning, ADMIN_IDLE_LIMIT_MS);
}

function syncAdminState() {
  const unlocked = isLoggedIn();
  document.getElementById("login-form").hidden = unlocked;
  document.getElementById("editor-form").hidden = !unlocked;

  if (unlocked) {
    fillEditor();
    resetAdminIdleTimer();
  } else {
    clearIdleTimers();
    setIdleWarningVisible(false);
  }
}

function fillEditor() {
  const form = document.getElementById("editor-form");
  pendingLogoImage = null;
  const fields = [
    "name",
    "username",
    "title",
    "headline",
    "about",
    "location",
    "availability",
    "email",
    "github",
    "linkedin",
    "vercel",
  ];

  fields.forEach((field) => {
    form.elements[field].value = content[field] || "";
  });

  form.elements.stats.value = content.stats.map((item) => `${item.label} | ${item.value}`).join("\n");
  const skillGroups = Array.isArray(content.skills) ? { "Core Skills": content.skills } : content.skills;
  form.elements.skills.value = Object.entries(skillGroups)
    .map(([category, skills]) => `${category} | ${skills.join(", ")}`)
    .join("\n");
  form.elements.projects.value = content.projects.map(formatProject).join("\n\n");
  form.elements.projectLinks.value = content.projects
    .filter((project) => project.link)
    .map((project) => `${project.name} | ${project.link}`)
    .join("\n");
  form.elements.experience.value = content.experience
    .map((item) => `${item.role} | ${item.period} | ${item.description}`)
    .join("\n");
  form.elements.education.value = content.education
    .map((item) => `${item.role} | ${item.period} | ${item.description}`)
    .join("\n");
  form.elements.logoUpload.value = "";
  renderLogoPreview();
}

function resizeLogoImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.addEventListener("error", () => reject(new Error("Could not read logo file.")));
    reader.addEventListener("load", () => {
      if (file.type === "image/svg+xml") {
        resolve(reader.result);
        return;
      }

      const image = new Image();
      image.addEventListener("error", () => reject(new Error("Could not load logo image.")));
      image.addEventListener("load", () => {
        const size = 256;
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        const sourceSize = Math.min(image.width, image.height);
        const sourceX = (image.width - sourceSize) / 2;
        const sourceY = (image.height - sourceSize) / 2;

        canvas.width = size;
        canvas.height = size;
        context.drawImage(image, sourceX, sourceY, sourceSize, sourceSize, 0, 0, size, size);
        resolve(canvas.toDataURL("image/webp", 0.86));
      });
      image.src = reader.result;
    });

    reader.readAsDataURL(file);
  });
}

function formatProject(project) {
  return [
    project.name,
    project.type,
    project.status,
    project.description,
    (project.tech || []).join(", "),
    project.link || "",
  ].join(" | ");
}

function parseStats(value) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label = "", valueText = ""] = line.split("|").map((part) => part.trim());
      return { label, value: valueText };
    });
}

function parseSkills(value) {
  const lines = value.split("\n").map((line) => line.trim()).filter(Boolean);
  if (!lines.some((line) => line.includes("|"))) {
    const flatSkills = value.split(",").map((skill) => skill.trim()).filter(Boolean);
    return { "Core Skills": flatSkills };
  }

  return Object.fromEntries(
    lines.map((line) => {
      const [category = "", skills = ""] = line.split("|");
      return [category.trim(), skills.split(",").map((skill) => skill.trim()).filter(Boolean)];
    }).filter(([category]) => category),
  );
}

function parseProjects(value) {
  return value
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const [name = "", type = "", status = "", description = "", tech = "", link = ""] = block
        .split("|")
        .map((part) => part.trim());

      return {
        name,
        type,
        status,
        description,
        tech: parseSkills(tech),
        link,
      };
    });
}

function parseProjectLinks(value) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name = "", link = ""] = line.split("|").map((part) => part.trim());
      return { name, link };
    })
    .filter((item) => item.name && item.link);
}

function applyProjectLinks(projects, projectLinks) {
  return projects.map((project) => {
    const matchingLink = projectLinks.find(
      (item) => item.name.toLowerCase() === project.name.toLowerCase(),
    );

    if (!matchingLink) return project;

    return {
      ...project,
      link: matchingLink.link,
    };
  });
}

function parseTimeline(value) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [role = "", period = "", description = ""] = line.split("|").map((part) => part.trim());
      return { role, period, description };
    });
}

document.getElementById("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = document.getElementById("admin-password");

  if (input.value === ADMIN_PASSCODE) {
    sessionStorage.setItem(SESSION_KEY, "true");
    input.value = "";
    syncAdminState();
    return;
  }

  input.setCustomValidity("Incorrect passcode");
  input.reportValidity();
  input.setCustomValidity("");
});

document.getElementById("editor-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const projects = applyProjectLinks(
    parseProjects(form.elements.projects.value),
    parseProjectLinks(form.elements.projectLinks.value),
  );
  const nextContent = {
    ...content,
    name: form.elements.name.value.trim(),
    username: form.elements.username.value.trim(),
    title: form.elements.title.value.trim(),
    headline: form.elements.headline.value.trim(),
    about: form.elements.about.value.trim(),
    location: form.elements.location.value.trim(),
    availability: form.elements.availability.value.trim(),
    email: form.elements.email.value.trim(),
    github: form.elements.github.value.trim(),
    linkedin: form.elements.linkedin.value.trim(),
    vercel: form.elements.vercel.value.trim(),
    logoImage: pendingLogoImage === null ? content.logoImage : pendingLogoImage,
    stats: parseStats(form.elements.stats.value),
    skills: parseSkills(form.elements.skills.value),
    projects,
    experience: parseTimeline(form.elements.experience.value),
    education: parseTimeline(form.elements.education.value),
  };

  const status = document.getElementById("save-status");
  status.textContent = "Saving...";

  try {
    await saveContent(nextContent);
    status.textContent = "Saved locally. Open Public view to see the updates on this browser.";
  } catch (error) {
    status.textContent = `Could not save locally: ${error.message}`;
  }
});

document.getElementById("editor-form").elements.logoUpload.addEventListener("change", async (event) => {
  const [file] = event.currentTarget.files;
  const status = document.getElementById("save-status");

  if (!file) return;

  try {
    pendingLogoImage = await resizeLogoImage(file);
    renderLogoPreview(pendingLogoImage);
    status.textContent = "Logo ready. Click Save changes to save it on this browser.";
  } catch (error) {
    status.textContent = error.message;
  }
});

document.getElementById("remove-logo-button").addEventListener("click", () => {
  pendingLogoImage = "";
  document.getElementById("editor-form").elements.logoUpload.value = "";
  renderLogoPreview("");
  document.getElementById("save-status").textContent = "Text logo ready. Click Save changes to save it on this browser.";
});

document.getElementById("logout-button").addEventListener("click", async () => {
  await logoutAdmin();
});

document.getElementById("stay-logged-in-button").addEventListener("click", resetAdminIdleTimer);

document.getElementById("reset-button").addEventListener("click", async () => {
  await saveContent(structuredClone(defaultContent));
  fillEditor();
  document.getElementById("save-status").textContent = "Default content restored.";
});

window.addEventListener("hashchange", route);
window.addEventListener("scroll", syncBackToTop, { passive: true });
["click", "keydown", "input", "touchstart"].forEach((eventName) => {
  document.addEventListener(
    eventName,
    (event) => {
      if (!isLoggedIn() || window.location.hash !== "#admin") return;
      if (event.target instanceof Element && event.target.closest("#idle-warning")) return;
      resetAdminIdleTimer();
    },
    { passive: true }
  );
});
document.getElementById("footer-year").textContent = new Date().getFullYear();
const cvModal = document.getElementById("cv-modal");
const openCvButton = document.getElementById("open-cv-button");
const closeCvButton = document.getElementById("close-cv-button");

function closeCvModal() {
  if (cvModal.hidden) return;
  cvModal.classList.remove("is-open");
  document.body.classList.remove("modal-open");
  window.setTimeout(() => {
    cvModal.hidden = true;
    openCvButton.focus();
  }, 180);
}

openCvButton.addEventListener("click", () => {
  cvModal.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => cvModal.classList.add("is-open"));
  closeCvButton.focus();
});
closeCvButton.addEventListener("click", closeCvModal);
cvModal.addEventListener("click", (event) => {
  if (event.target === cvModal) closeCvModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCvModal();
});
const certificateModal = document.getElementById("certificate-modal");
const certificateModalImage = document.getElementById("certificate-modal-image");
const certificateModalTitle = document.getElementById("certificate-modal-title");
const closeCertificateButton = document.getElementById("close-certificate-button");
let activeCertificateButton = null;

function closeCertificateModal() {
  if (certificateModal.hidden) return;
  certificateModal.classList.remove("is-open");
  document.body.classList.remove("modal-open");
  window.setTimeout(() => {
    certificateModal.hidden = true;
    certificateModalImage.src = "";
    activeCertificateButton?.focus();
  }, 180);
}

document.querySelectorAll("[data-certificate-src]").forEach((button) => {
  button.addEventListener("click", () => {
    activeCertificateButton = button;
    certificateModalTitle.textContent = button.dataset.certificateTitle || "Certificate";
    certificateModalImage.src = button.dataset.certificateSrc;
    certificateModalImage.alt = button.querySelector("img")?.alt || certificateModalTitle.textContent;
    certificateModal.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => certificateModal.classList.add("is-open"));
    closeCertificateButton.focus();
  });
});
closeCertificateButton.addEventListener("click", closeCertificateModal);
certificateModal.addEventListener("click", (event) => {
  if (event.target === certificateModal) closeCertificateModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCertificateModal();
});
renderPublicView();
route();
syncBackToTop();
document.querySelectorAll("#mainNav .nav-link, #mainNav .admin-pill").forEach((link) => {
  link.addEventListener("click", () => {
    const nav = document.getElementById("mainNav");

    if (nav.classList.contains("show")) {
      const collapse = bootstrap.Collapse.getOrCreateInstance(nav);
      collapse.hide();
    }
  });
});
