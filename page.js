// Builds the project sections from projects.js.
{
  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter(Boolean));
    return node;
  };
  const wave = () => {
    const box = el("div", { className: "wave" });
    const d = "M0 60V30Q75 0 150 30T300 30T450 30T600 30T750 30T900 30T1050 30T1200 30V60Z";
    box.innerHTML = `<svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`.repeat(2);
    return box;
  };

  const viewer = $("viewer");
  const show = (project) => {
    $("viewer-image").src = project.image;
    $("viewer-image").alt = project.alt || "";
    viewer.showModal();
  };
  viewer.addEventListener("click", () => viewer.close());

  for (const project of window.PROJECTS) {
    $("names").append(el("a", { href: `#${project.id}`, textContent: project.name }));

    const logo = el("div", { className: project.logoFill ? "logo fill" : "logo" });
    logo.append(project.logo ? el("img", { src: project.logo, alt: "" }) : project.name[0]);

    const text = el("div", {},
      logo,
      el("h2", { textContent: project.name }),
      el("p", { className: "tagline", textContent: project.tagline }),
      el("p", { className: "about", textContent: project.description }),
      project.features?.length && el("ul", {}, ...project.features.map((f) => el("li", { textContent: f }))),
      project.status && el("p", { className: "status", textContent: project.status }),
    );
    if (project.url) {
      const go = el("a", { className: "go", href: project.url }, `Visit ${project.name}`);
      go.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14 14 4M6 4h8v8"/></svg>');
      text.append(go);
      $("foot-links").append(el("a", { href: project.url, textContent: project.name }));
    }

    let shot;
    if (project.image) {
      const image = el("img", { src: project.image, alt: project.alt || "", width: 1600, height: 1000, loading: "lazy" });
      shot = el("button", { type: "button", className: "shot", title: "Enlarge the screenshot" }, image);
      shot.addEventListener("click", () => show(project));
      shot.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
        const r = shot.getBoundingClientRect();
        shot.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
        shot.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 7}deg`);
      });
      shot.addEventListener("pointerleave", () => shot.removeAttribute("style"));
    }

    const section = el("section", { id: project.id, className: "project" }, wave(), el("div", { className: "inner" }, text, shot));
    section.style.setProperty("--c", project.color);
    section.style.setProperty("--on", project.text === "light" ? "#fff" : "#22103b");
    $("projects").append(section);
  }
  $("foot-links").append(el("a", { href: "https://github.com/PeerJuice", textContent: "GitHub" }));
  document.querySelector("footer").prepend(wave());
  $("year").textContent = new Date().getFullYear();
}
