const sections = [...document.querySelectorAll("main section[id], footer[id]")];
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];

function setActiveLink(sectionId) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function syncContactAtPageEnd() {
  const atPageEnd = window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2;
  if (atPageEnd) setActiveLink("contact");
}

setActiveLink(location.hash.slice(1) || "home");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActiveLink(link.getAttribute("href").slice(1));
  });
});

window.addEventListener("scroll", syncContactAtPageEnd, { passive: true });

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) setActiveLink(visible.target.id);
      syncContactAtPageEnd();
    },
    { rootMargin: "-22% 0px -58% 0px", threshold: [0.05, 0.25, 0.55] },
  );

  sections.forEach((section) => observer.observe(section));
}

const agentDemo = document.querySelector(".agent-demo");

if (agentDemo) {
  const image = agentDemo.querySelector(".agent-demo-media");
  const reducedSource = agentDemo.querySelector("picture source");
  const caption = agentDemo.querySelector("figcaption");
  const animatedSrc = image.getAttribute("src");
  const staticSrc = reducedSource.getAttribute("srcset");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let isPaused = reducedMotion.matches;

  const indicator = document.createElement("span");
  indicator.setAttribute("aria-hidden", "true");
  caption.replaceChildren(indicator, document.createTextNode("项目演示"));

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "agent-demo-toggle";
  agentDemo.append(toggle);

  function setDemoPaused(paused) {
    isPaused = paused;
    agentDemo.classList.toggle("is-paused", paused);
    reducedSource.media = paused ? "all" : "not all";
    image.src = paused ? staticSrc : animatedSrc;
    toggle.textContent = paused ? "播放演示" : "暂停演示";
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.setAttribute("aria-label", paused ? "播放项目演示" : "暂停项目演示");
  }

  setDemoPaused(isPaused);

  toggle.addEventListener("click", () => {
    setDemoPaused(!isPaused);
  });

  const handleMotionPreference = (event) => setDemoPaused(event.matches);
  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", handleMotionPreference);
  } else {
    reducedMotion.addListener(handleMotionPreference);
  }
}
