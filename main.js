import { profile, about, experience, projects, skills, certifications, education } from "./data.js";
import { startScene } from "./scene.js";

const $ = (s, el = document) => el.querySelector(s);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const chips = (list = []) => `<div class="chips">${list.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>`;

const icon = {
  github: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
  linkedin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
  mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
  external: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>',
  folder: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  badge: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="m8.2 13.8-1.7 7.7L12 18.5l5.5 3-1.7-7.7"/></svg>',
  cap: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22 9 12 4 2 9l10 5 10-5Z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/></svg>',
  file: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/></svg>',
};

// ---------- render content ----------
document.querySelectorAll("[data-bind]").forEach((el) => {
  el.textContent = profile[el.dataset.bind] ?? "";
});
$(".hero-name").dataset.text = profile.name;
document.querySelectorAll('[data-href="resume"]').forEach((a) => (profile.resume ? (a.href = profile.resume) : a.remove()));
$("#year").textContent = new Date().getFullYear();

const photo = $("#photo");
if (profile.photo) {
  photo.innerHTML = `<img src="${esc(profile.photo)}" alt="${esc(profile.name)}" />`;
} else {
  const parts = profile.name.trim().split(/\s+/);
  const initials = (parts[0][0] + (parts.length > 1 ? parts.at(-1)[0] : "")).toUpperCase();
  photo.innerHTML = `<span class="initials">${esc(initials)}</span>`;
}

$("#about-paras").innerHTML = about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
$("#stats").innerHTML = about.stats
  .map((s) => `<div class="stat glass"><b class="grad">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`)
  .join("");

// a little syntax-highlighted JSON card
const aboutJson = {
  name: profile.name,
  role: profile.roles[0],
  location: profile.location,
  focus: profile.focus,
  experience: "9+ years",
  openToWork: true,
};
$("#about-json").innerHTML = JSON.stringify(aboutJson, null, 2)
  .replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]))
  .replace(/("[^"]+")(\s*:)/g, '<span class="tk-key">$1</span><span class="tk-pun">$2</span>')
  .replace(/:\s(".*?")/g, ': <span class="tk-str">$1</span>')
  .replace(/^(\s+)(".*?")(,?)$/gm, '$1<span class="tk-str">$2</span>$3')
  .replace(/\b(true|false|\d+)\b/g, '<span class="tk-num">$1</span>');

$("#timeline").innerHTML = experience
  .map(
    (job) => `
    <li class="tl-item reveal">
      <article class="tl-card glass">
        <div class="tl-head">
          <h3 class="tl-role">${esc(job.role)} <span class="at">@ ${esc(job.company)}</span></h3>
          <span class="tl-period">${esc(job.period)}</span>
        </div>
        ${job.location ? `<div class="tl-loc">${esc(job.location)}</div>` : ""}
        <ul class="tl-points">${job.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        ${chips(job.tech)}
      </article>
    </li>`
  )
  .join("");

$("#projects-grid").innerHTML = projects
  .map(
    (p) => `
    <article class="project glass reveal ${p.featured ? "featured" : ""}">
      <div class="project-top">
        <span class="folder">${icon.folder}</span>
        <div class="project-links">
          ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener" aria-label="Source code">${icon.github}</a>` : ""}
          ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener" aria-label="Live site">${icon.external}</a>` : ""}
        </div>
      </div>
      ${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.blurb)}</p>
      ${p.highlights ? `<ul class="hl">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
      ${chips(p.tech)}
    </article>`
  )
  .join("");

const allSkills = skills.flatMap((g) => g.items);
$("#marquee").innerHTML = [...allSkills, ...allSkills].map((s) => `<span>${esc(s)}</span>`).join("");
$("#skills-grid").innerHTML = skills
  .map((g) => `<div class="skill-group glass reveal"><h4>${esc(g.group)}</h4>${chips(g.items)}</div>`)
  .join("");

$("#certs").innerHTML = certifications
  .map((c) => `<div class="cert glass reveal"><span class="cert-badge">${icon.badge}</span><div><b>${esc(c.name)}</b><span>${esc(c.issuer)}</span></div></div>`)
  .join("") + (education ? `<div class="cert glass reveal"><span class="cert-badge">${icon.cap}</span><div><b>${esc(education)}</b><span>Education</span></div></div>` : "");

const { email, linkedin, github } = profile.links;
$("#contact-links").innerHTML = [
  email && `<a class="btn btn-primary" href="mailto:${esc(email)}">${icon.mail} say hello</a>`,
  linkedin && `<a class="btn btn-ghost" href="${esc(linkedin)}" target="_blank" rel="noopener">${icon.linkedin} linkedin</a>`,
  github && `<a class="btn btn-ghost" href="${esc(github)}" target="_blank" rel="noopener">${icon.github} github</a>`,
  profile.resume && `<a class="btn btn-ghost" href="${esc(profile.resume)}" target="_blank" rel="noopener">${icon.file} resume.pdf</a>`,
]
  .filter(Boolean)
  .join("");

// ---------- typing effect ----------
const typed = $(".typed");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduceMotion) {
  typed.textContent = profile.roles[0];
} else {
  let r = 0, i = 0, deleting = false;
  const step = () => {
    const word = profile.roles[r];
    i += deleting ? -1 : 1;
    typed.textContent = word.slice(0, i);
    let delay = deleting ? 35 : 75;
    if (!deleting && i === word.length) { deleting = true; delay = 1800; }
    else if (deleting && i === 0) { deleting = false; r = (r + 1) % profile.roles.length; delay = 350; }
    setTimeout(step, delay);
  };
  setTimeout(step, 900);
}

// ---------- scroll reveal ----------
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 90}ms`;
  io.observe(el);
});

// ---------- nav, progress bar, cursor glow ----------
const nav = $(".nav");
const progress = $(".progress");
const canvas = $("#scene");
const onScroll = () => {
  nav.classList.toggle("scrolled", scrollY > 20);
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  // fade the 3D scene back once past the hero so section text stays readable
  canvas.style.opacity = 1 - Math.min(scrollY / innerHeight, 1) * 0.55;
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const toggle = $(".nav-toggle");
const links = $(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", (e) => {
  if (e.target.closest("a")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
});

const glow = $(".cursor-glow");
if (matchMedia("(pointer: fine)").matches) {
  addEventListener("pointermove", (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  }, { passive: true });
}

// ---------- 3D tilt + spotlight on cards ----------
if (matchMedia("(pointer: fine)").matches && !reduceMotion) {
  document.querySelectorAll(".project, .tilt").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const max = card.classList.contains("featured") ? 4 : 8;
      card.style.transform = `perspective(1000px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateY(-4px)`;
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

// ---------- 3D background ----------
startScene(canvas);
