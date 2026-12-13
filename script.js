/* ==========================================================================
   PORTFOLIO RENDERING & INTERACTIONS
   ========================================================================== */

(function () {
  "use strict";

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderProfile(data) {
    const p = data.profile;
    document.title = `${p.fullName} | AI & Data Science Portfolio`;

    setText("brand-mark", p.initials);
    setText("brand-text", p.fullName);
    setText("hero-eyebrow", p.eyebrow);
    setText("hero-first-name", p.firstName);
    setText("hero-last-name", p.lastName);
    setText("hero-role", p.role);
    setText("hero-bio", p.bio);

    setText("identity-mark", p.initials);
    setText("identity-name", p.fullName);
    setText("identity-tagline", p.tagline);
    setText("identity-location", p.location);
    setText("identity-role-short", p.institution);
    setText("availability-text", p.availability);
    setText("footer-name", p.fullName);
    setText("footer-year", String(new Date().getFullYear()));

    if (Array.isArray(p.floatingBadges)) {
      setText("badge-1", p.floatingBadges[0] || "Python");
      setText("badge-2", p.floatingBadges[1] || "AI & DS");
      setText("badge-3", p.floatingBadges[2] || "Computer Vision");
    }

    const resumeBtn = document.getElementById("hero-resume-btn");
    if (resumeBtn) {
      if (p.resumeUrl) {
        resumeBtn.href = p.resumeUrl;
        resumeBtn.setAttribute("download", "");
        resumeBtn.target = "_blank";
        resumeBtn.rel = "noopener noreferrer";
      } else {
        resumeBtn.title = "Add resumeUrl in data.js to enable PDF download";
      }
    }

    const portraitContainer = document.getElementById("portrait-container");
    if (portraitContainer && p.profilePhoto) {
      portraitContainer.innerHTML = `<img src="${escapeHtml(p.profilePhoto)}" alt="Portrait of ${escapeHtml(p.fullName)}" />`;
    }
  }

  function renderAbout(about) {
    const container = document.getElementById("about-grid");
    if (!container) return;

    const buildItems = about.whatIBuild.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const goalItems = about.myGoals.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const paragraphsHtml = about.summaryParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    const factsHtml = about.quickFacts
      .map(
        (fact) => `
        <div class="summary-meta-item">
          <span class="summary-meta-label">${escapeHtml(fact.label)}</span>
          <span class="summary-meta-value">${escapeHtml(fact.value)}</span>
        </div>
      `
      )
      .join("");

    container.innerHTML = `
      <div class="about-stack">
        <article class="cyber-card about-card">
          <span class="about-card-label">What I Build</span>
          <ul class="bullet-list">${buildItems}</ul>
        </article>
        <article class="cyber-card about-card">
          <span class="about-card-label">How I Work</span>
          <p>${escapeHtml(about.howIWork)}</p>
        </article>
        <article class="cyber-card about-card">
          <span class="about-card-label">My Goals</span>
          <ul class="bullet-list">${goalItems}</ul>
        </article>
      </div>

      <div class="cyber-card summary-card">
        <div>
          <span class="summary-badge">${escapeHtml(about.summaryBadge)}</span>
          <h3 class="font-display">${escapeHtml(about.summaryTitle)}</h3>
          <div class="summary-paragraphs">${paragraphsHtml}</div>
        </div>
        <div class="summary-meta-grid">${factsHtml}</div>
      </div>
    `;
  }

  function renderEducation(education) {
    const container = document.getElementById("education-grid");
    if (!container) return;

    container.innerHTML = education
      .map(
        (edu) => `
        <article class="cyber-card edu-card">
          <div>
            <span class="edu-badge">${escapeHtml(edu.badge)}</span>
            <h3 class="edu-degree font-display">${escapeHtml(edu.degree)}</h3>
            <p class="edu-inst">${escapeHtml(edu.institution)}</p>
          </div>
          <div class="edu-meta">${escapeHtml(edu.meta)}</div>
        </article>
      `
      )
      .join("");
  }

  function renderSkills(categories) {
    const container = document.getElementById("skills-categories-grid");
    if (!container) return;

    container.innerHTML = categories
      .map((cat) => {
        const pills = cat.items
          .map(
            (item) => `
            <span class="skill-pill">
              <span>${escapeHtml(item.name)}</span>
              ${item.level ? `<span class="skill-level-tag">${escapeHtml(item.level)}</span>` : ""}
            </span>
          `
          )
          .join("");

        return `
          <article class="cyber-card panel">
            <h3 class="panel-title font-display">${escapeHtml(cat.title)}</h3>
            <div class="skill-pill-wrap">${pills}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderProjects(projects) {
    const container = document.getElementById("projects-grid");
    if (!container) return;

    container.innerHTML = projects
      .map((proj, idx) => {
        const cardId = `project-card-${idx}`;
        const detailsId = `project-details-${idx}`;
        const tagsHtml = (proj.tags || [])
          .map((tag) => `<span class="project-tag">${escapeHtml(tag)}</span>`)
          .join("");

        const featuresHtml = (proj.features || [])
          .map((f) => `<li>${escapeHtml(f)}</li>`)
          .join("");

        const links = [];
        if (proj.liveUrl) {
          links.push(
            `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">Live Demo &nearr;</a>`
          );
        }
        if (proj.repoUrl) {
          links.push(
            `<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">GitHub &nearr;</a>`
          );
        }

        return `
          <article class="cyber-card project-card" id="${cardId}">
            <div>
              <button
                type="button"
                class="project-card-trigger"
                aria-expanded="false"
                aria-controls="${detailsId}"
                data-project-target="${cardId}"
              >
                <div>
                  <span class="project-category">${escapeHtml(proj.category)}</span>
                  <h3 class="project-title font-display">${escapeHtml(proj.title)}</h3>
                  <p class="project-summary">${escapeHtml(proj.summary)}</p>
                  ${proj.status ? `<span class="project-status-badge">${escapeHtml(proj.status)}</span>` : ""}
                </div>
                <span class="project-toggle" aria-hidden="true">+</span>
              </button>

              <div class="project-details" id="${detailsId}">
                <strong>Key Features &amp; Highlights:</strong>
                <ul class="bullet-list">${featuresHtml}</ul>
              </div>
            </div>

            <div class="project-meta-row">
              <div class="project-tags">${tagsHtml}</div>
              <div class="project-links">${links.join("")}</div>
            </div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll("[data-project-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-project-target");
        const card = targetId ? document.getElementById(targetId) : null;
        if (!card) return;
        const isOpen = card.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  function renderCredentials(certifications, achievements) {
    const container = document.getElementById("credentials-grid");
    if (!container) return;

    const certItems = certifications
      .map(
        (c) => `
        <li class="cred-item">
          <div>
            <span class="cred-title">${escapeHtml(c.title)}</span>
            <span class="cred-issuer">${escapeHtml(c.issuer)}</span>
          </div>
          <div class="cred-actions">
            ${c.url ? `<a href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer" class="project-link">View &nearr;</a>` : ""}
            <span class="cred-type-badge">${escapeHtml(c.type)}</span>
          </div>
        </li>
      `
      )
      .join("");

    const achItems = achievements
      .map(
        (a) => `
        <li class="cred-item${a.featured ? " featured" : ""}">
          <div class="cred-info">
            <div class="cred-title-row">
              <span class="cred-title">${escapeHtml(a.title)}</span>
              ${a.year ? `<span class="cred-year">${escapeHtml(a.year)}</span>` : ""}
            </div>
            <span class="cred-issuer">${escapeHtml(a.detail)}</span>
          </div>
          <span class="cred-type-badge ${a.type === "Award" || a.type === "Qualification" || a.type === "Finalist" || a.type === "Top 3 Team Achievement" ? "award" : ""}">${escapeHtml(a.type)}</span>
        </li>
      `
      )
      .join("");

    container.innerHTML = `
      <div class="cyber-card panel">
        <h3 class="panel-title font-display">Certifications &amp; Workshops</h3>
        <ul class="cred-list">${certItems}</ul>
      </div>
      <div class="cyber-card panel">
        <h3 class="panel-title font-display">Achievements &amp; Participation</h3>
        <ul class="cred-list">${achItems}</ul>
      </div>
    `;
  }

  function renderInterests(interests, additionalExperience) {
    const container = document.getElementById("interests-grid");
    if (!container) return;

    const interestPills = interests
      .map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`)
      .join("");

    const expItems = additionalExperience
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    container.innerHTML = `
      <div class="cyber-card panel">
        <h3 class="panel-title font-display">Areas of Interest</h3>
        <div class="skill-pill-wrap">${interestPills}</div>
      </div>
      <div class="cyber-card panel">
        <h3 class="panel-title font-display">Additional Experience</h3>
        <ul class="bullet-list">${expItems}</ul>
      </div>
    `;
  }

  function renderContact(data) {
    const contact = data.contact;
    const directEl = document.getElementById("direct-contact-list");
    if (directEl) {
      directEl.innerHTML = `
        <a href="mailto:${escapeHtml(contact.email)}" class="direct-contact-item">
          <span class="contact-dot" style="background: var(--emerald-bright);" aria-hidden="true"></span>
          <span>${escapeHtml(contact.email)}</span>
        </a>
        <div class="direct-contact-item">
          <span class="contact-dot" style="background: var(--blue);" aria-hidden="true"></span>
          <span>${escapeHtml(data.profile.location)}</span>
        </div>
        <div class="direct-contact-item">
          <span class="contact-dot" style="background: var(--emerald);" aria-hidden="true"></span>
          <span>${escapeHtml(data.profile.availability)}</span>
        </div>
      `;
    }

    const platformsEl = document.getElementById("platform-links");
    if (platformsEl) {
      platformsEl.innerHTML = contact.platforms
        .map((p) => {
          const isResume = p.short === "CV" && Boolean(data.profile.resumeUrl);
          const href = isResume ? data.profile.resumeUrl : p.url;
          const isExternal = /^https?:\/\//i.test(href);
          const attrs = isResume
            ? `download="" target="_blank" rel="noopener noreferrer"`
            : isExternal
              ? `target="_blank" rel="noopener noreferrer"`
              : "";
          return `
            <a href="${escapeHtml(href)}" ${attrs} class="platform-link-card">
              <div class="platform-short">${escapeHtml(p.short)}</div>
              <div class="platform-label">${escapeHtml(p.label)}</div>
            </a>
          `;
        })
        .join("");
    }

    const footerLinksEl = document.getElementById("footer-social-links");
    if (footerLinksEl) {
      footerLinksEl.innerHTML = contact.platforms
        .filter((p) => p.short !== "CV")
        .map((p) => `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="footer-link">${escapeHtml(p.label)}</a>`)
        .join("");
    }
  }

  function initTypewriter(words) {
    const typingEl = document.getElementById("typing-text");
    if (!typingEl || !Array.isArray(words) || words.length === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      typingEl.textContent = words[0];
      return;
    }

    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function tick() {
      const current = words[wordIdx];
      typingEl.textContent = isDeleting
        ? current.slice(0, charIdx - 1)
        : current.slice(0, charIdx + 1);

      charIdx += isDeleting ? -1 : 1;
      let delay = isDeleting ? 50 : 95;

      if (!isDeleting && charIdx === current.length) {
        isDeleting = true;
        delay = 1400;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        delay = 280;
      }

      window.setTimeout(tick, delay);
    }

    tick();
  }

  function initNavigation() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuBtn && navMenu) {
      menuBtn.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          navMenu.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navMenu.classList.contains("open")) {
          navMenu.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.focus();
        }
      });
    }

    const sections = document.querySelectorAll("main section[id]");
    function updateActiveNav() {
      const scrollPos = window.scrollY + 140;
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }

  function initContactForm(targetEmail) {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (!form || !status) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !email || !message) {
        status.textContent = "Please fill in your name, email, and message.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      status.textContent = "Opening your default email client...";
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    renderProfile(data);
    renderAbout(data.about);
    renderEducation(data.education);
    renderSkills(data.skillCategories);
    renderProjects(data.projects);
    renderCredentials(data.certifications, data.achievements);
    renderInterests(data.interests, data.additionalExperience);
    renderContact(data);
    initTypewriter(data.profile.typingWords);
    initNavigation();
    initContactForm(data.contact.email);
  });
})();
