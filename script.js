const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-counter]");
const contactForm = document.querySelector("[data-contact-form]");
const contactSubmit = document.querySelector("[data-contact-submit]");
const contactStatus = document.querySelector("[data-contact-status]");

const priorities = {
  ai: {
    kicker: "AI commercialization",
    title: "From prototype to dependable intelligent system.",
    copy:
      "We shape the use case, design the model-assisted workflow, build the platform, and create the governance needed for safe operational adoption.",
    list: [
      "Use-case discovery and feasibility mapping",
      "Model integration and workflow automation",
      "Human review, audit trails, and deployment support",
    ],
  },
  secure: {
    kicker: "Platform modernization",
    title: "Secure architecture for services people rely on.",
    copy:
      "We design platforms around identity, access, observability, cloud foundations, and maintainable engineering patterns from the beginning.",
    list: [
      "Cloud and infrastructure planning",
      "Cybersecurity controls and risk review",
      "Reliable release, monitoring, and support workflows",
    ],
  },
  data: {
    kicker: "Decision intelligence",
    title: "Data systems that make leadership faster and clearer.",
    copy:
      "We connect operational data to dashboards, forecasts, reporting layers, and automation that turns information into accountable decisions.",
    list: [
      "Data pipeline and reporting architecture",
      "Executive dashboards and performance views",
      "Analytics enablement and team training",
    ],
  },
};

function setHeaderState() {
  header?.classList.toggle("scrolled", window.scrollY > 12);
}

function animateCounter(item) {
  if (item.dataset.counted) return;
  item.dataset.counted = "true";
  const target = Number(item.dataset.counter);
  const duration = 1300;
  const started = performance.now();

  function tick(now) {
    const progress = Math.min((now - started) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    item.textContent = String(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      if (entry.target.matches("[data-counter]")) animateCounter(entry.target);
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach(item => observer.observe(item));
counters.forEach(item => observer.observe(item));

menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", event => {
  if (!(event.target instanceof HTMLAnchorElement)) return;
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded", "false");
});

document.querySelectorAll("[data-priority]").forEach(tab => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.priority;
    const content = priorities[key];
    if (!content) return;

    document.querySelectorAll("[data-priority]").forEach(item => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });

    document.querySelector("[data-priority-kicker]").textContent = content.kicker;
    document.querySelector("[data-priority-title]").textContent = content.title;
    document.querySelector("[data-priority-copy]").textContent = content.copy;
    document.querySelector("[data-priority-list]").innerHTML = content.list.map(item => `<li>${item}</li>`).join("");
  });
});

contactForm?.addEventListener("submit", async event => {
  event.preventDefault();

  contactStatus.textContent = "Sending your enquiry...";
  contactStatus.className = "form-status wide";
  contactSubmit.disabled = true;

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" },
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok || !result.ok) {
      throw new Error(result.message || "Your message could not be sent. Please try again.");
    }

    contactForm.reset();
    contactStatus.textContent = "Thank you. Your enquiry has been sent successfully.";
    contactStatus.classList.add("success");
  } catch (error) {
    contactStatus.textContent = error.message || "Your message could not be sent. Please try again.";
    contactStatus.classList.add("error");
  } finally {
    contactSubmit.disabled = false;
  }
});

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });
