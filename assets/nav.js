// The site menu, defined once for every page.
// Each page has  <nav class="site-nav" aria-label="Site" data-page="ID"></nav>  followed at once by
// <script src="(path to)assets/nav.js"></script>, so the menu is drawn before the rest of the page.
// The script works out the path back to the site root from its own src, so pages at any depth work,
// including when opened from disk. To rename a tool or add a page, change ITEMS here and nothing else.
(function () {
  const SITE_NAME = "A Matter of Principle";
  // tip: shown on hover and keyboard focus, so a themed name says what it is away from the home page.
  // Keep each tip the same as the call to action on that tool's home-page card.
  const ITEMS = [
    { id: "home", href: "index.html", name: "Home" },
    { id: "develop", href: "develop/index.html", name: "The Floor Is Yours", tip: "Put your views into words" },
    { id: "compare", href: "compare/index.html", name: "Strange Bedfellows", tip: "Compare your views" },
    { id: "figures", href: "figures/index.html", name: "On the Record", tip: "See where history's leaders and thinkers stood" },
    { id: "chart", href: "chart/index.html", name: "The Lay of the Land", tip: "Explore the political map" },
    { id: "about", href: "about/index.html", name: "About" },
    { id: "feedback", href: "feedback/index.html", name: "Feedback" },
  ];

  const script = document.currentScript;
  const root = script.getAttribute("src").replace(/assets\/nav\.js(\?.*)?$/, "");
  const nav = document.querySelector("nav.site-nav[data-page]");
  if (!nav) return;
  const page = nav.dataset.page;

  const link = (href, text) => {
    const a = document.createElement("a");
    a.href = root + href;
    a.textContent = text;
    return a;
  };

  nav.textContent = "";
  const home = link("index.html", SITE_NAME);
  home.className = "site-name";
  nav.append(home);

  ITEMS.forEach((item) => {
    const wrap = document.createElement("span");
    wrap.className = "nav-item";
    const a = link(item.href, item.name);
    if (item.id === page) a.setAttribute("aria-current", "page");
    wrap.append(a);
    if (item.tip) {
      const tip = document.createElement("span");
      tip.className = "nav-tip";
      tip.id = "nav-tip-" + item.id;
      tip.setAttribute("role", "tooltip");
      tip.textContent = item.tip;
      a.setAttribute("aria-describedby", tip.id);
      wrap.append(tip);
    }
    nav.append(wrap);
  });
})();
