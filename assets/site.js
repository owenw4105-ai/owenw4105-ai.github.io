"use strict";
(function () {
  const S = window.SITE;

  // Optional links from config.js
  const urls = { email: S.email && "mailto:" + S.email, linkedin: S.linkedin, resume: S.resume };
  document.querySelectorAll("[data-link]").forEach((a) => {
    const u = urls[a.dataset.link];
    if (u) { a.href = u; a.hidden = false; }
  });

  const photo = document.querySelector("[data-photo]");
  if (S.photo) { photo.src = S.photo; photo.hidden = false; }

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  // Other public repos, straight from GitHub. The section stays hidden if there are none.
  fetch(`https://api.github.com/users/${S.github}/repos?per_page=100&sort=pushed`)
    .then((r) => (r.ok ? r.json() : []))
    .then((list) => {
      const repos = list.filter((r) => !r.fork && !r.archived && r.size > 0 && !S.hide.includes(r.name));
      if (!repos.length) return;
      document.getElementById("repos").append(...repos.map((r) => {
        const li = el("li"), a = el("a", "", r.name);
        a.href = r.html_url;
        li.append(a, el("span", "", r.description || ""), el("span", "soft", r.language || ""));
        return li;
      }));
      document.getElementById("more").hidden = false;
    })
    .catch(() => {});
})();
