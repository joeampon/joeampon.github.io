/* ============================================================
   EDIT YOUR LINKS HERE. This is the only place they are set.
   Leave a link as "" and its icon is simply not shown.
   ============================================================ */
const SITE = {
  name: "Joseph Amponsah",
  email: "",            // e.g. "yourname@iastate.edu"
  scholar: "https://scholar.google.com/citations?user=AuYYCMQAAAAJ&hl=en",
  linkedin: "",         // your LinkedIn profile address
  github: "https://github.com/joeampon"
};

/* Menu. To add a page, add a line here and create the .html file. */
const PAGES = [
  ["index.html", "Home"],
  ["research.html", "Research"],
  ["publications.html", "Publications"],
  ["software.html", "Software"],
  ["cv.html", "CV"]
];

/* ---------- nothing below needs editing ---------- */
const ICONS = {
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5zm2.2.5 7.8 6.1L19.8 6zM20 7.9l-7.4 5.8a1 1 0 0 1-1.2 0L4 7.9V18h16z"/></svg>',
  scholar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.9V17h2V9zm-6.5 9.3V16c0 1.7 2.9 3.5 6.5 3.5s6.5-1.8 6.5-3.5v-3.7L12 16z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zm6 0h2.9v1.7h.1c.4-.8 1.4-1.9 3.1-1.9 3.3 0 3.9 2.2 3.9 5V21h-3v-6.3c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9z"/></svg>',
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>'
};

(function () {
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const nav = PAGES.map(([href, label]) =>
    `<a href="${href}"${href === here ? ' class="active" aria-current="page"' : ""}>${label}</a>`).join("");
  const links = [
    ["email", SITE.email ? "mailto:" + SITE.email : "", "Email"],
    ["scholar", SITE.scholar, "Google Scholar"],
    ["linkedin", SITE.linkedin, "LinkedIn"],
    ["github", SITE.github, "GitHub"]
  ].filter(([, url]) => url)
   .map(([key, url, label]) => `<a href="${url}" title="${label}" aria-label="${label}"${key === "email" ? "" : ' target="_blank" rel="noopener"'}>${ICONS[key]}</a>`).join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `<div class="inner">
      <a class="site-name" href="index.html">${SITE.name}</a>
      <nav class="nav" aria-label="Main">${nav}</nav>
      <div class="social">${links}</div></div>`;
  }
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `<div class="inner">&copy; ${new Date().getFullYear()} ${SITE.name}</div>`;
  }
  // Show a stand-in picture until profile.jpg is added.
  document.querySelectorAll("img[data-fallback]").forEach(img => {
    img.addEventListener("error", () => { img.src = img.dataset.fallback; }, { once: true });
    if (img.complete && img.naturalWidth === 0) img.src = img.dataset.fallback;
  });
})();
