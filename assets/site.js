(() => {
  const button = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu");
  const compact = matchMedia("(max-width:800px)");
  const toggle = (expanded) => {
    menu.hidden = compact.matches && !expanded;
    button.setAttribute("aria-expanded", String(expanded));
    button.setAttribute("aria-label", expanded ? "Menüyü kapat" : "Menüyü aç");
  };
  const layout = () => {
    button.hidden = !compact.matches;
    toggle(false);
  };
  layout();
  document.body.classList.add("enhanced");
  compact.addEventListener("change", layout);
  button.addEventListener("click", () => {
    toggle(menu.hidden);
    if (!menu.hidden) menu.querySelector("a").focus({preventScroll:true});
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !menu.hidden && compact.matches) {
      toggle(false);
      button.focus();
    }
  });
  const dismiss = event => {
    if (!menu.contains(event.target) && !button.contains(event.target)) toggle(false);
  };
  document.addEventListener("click", dismiss);
  document.addEventListener("focusin", dismiss);
  const copy = document.querySelector(".copy-email");
  if (copy && navigator.clipboard && window.isSecureContext) {
    const address = document.querySelector(".contact-card .address");
    const status = document.getElementById("sonuc");
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(address.textContent);
        status.textContent = "E-posta adresi kopyalandı.";
      } catch {
        status.textContent = "Kopyalamak için e-posta adresini seçebilirsin.";
      }
    });
  }
  const entries = Array.from(document.querySelectorAll(".contents a"));
  if (entries.length) {
    const pieces = entries.map(a => document.getElementById(a.hash.slice(1)));
    let last;
    const update = () => {
      let current = 0;
      pieces.forEach((section, index) => {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.3) current = index;
      });
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 8) current = pieces.length - 1;
      if (current !== last) {
        if (last !== undefined) entries[last].removeAttribute("aria-current");
        entries[current].setAttribute("aria-current", "location");
        last = current;
      }
    };
    update();
    addEventListener("scroll", update, {passive: true});
    addEventListener("resize", update);
  }
})();
