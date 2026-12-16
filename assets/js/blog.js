(() => {
  const ambientSurfaces = Array.from(document.querySelectorAll(".ambient-hero, .reading-mast"));
  const syncDocumentVisibility = () => {
    document.documentElement.classList.toggle("ambient-document-hidden", document.hidden);
  };

  document.addEventListener("visibilitychange", syncDocumentVisibility);
  syncDocumentVisibility();

  if ("IntersectionObserver" in window) {
    const ambientObserver = new window.IntersectionObserver((observations) => {
      for (const observation of observations) {
        observation.target.classList.toggle("ambient-motion-active", observation.isIntersecting);
      }
    }, { threshold: 0.01 });

    for (const surface of ambientSurfaces) {
      ambientObserver.observe(surface);
    }
  } else {
    for (const surface of ambientSurfaces) {
      surface.classList.add("ambient-motion-active");
    }
  }

  const entries = Array.from(document.querySelectorAll(".filter-entry"));
  const buttons = Array.from(document.querySelectorAll("[data-filter]"));
  const search = document.querySelector("#article-search");
  const status = document.querySelector("#results-count");
  const emptyState = document.querySelector("#empty-state");

  if (!entries.length || !buttons.length || !search || !status || !emptyState) return;

  document.documentElement.classList.add("js");

  let activeCategory = "all";

  const updateResults = () => {
    const query = search.value.trim().toLocaleLowerCase("zh-CN");
    let visibleCount = 0;

    for (const entry of entries) {
      const matchesCategory = activeCategory === "all" || entry.dataset.category === activeCategory;
      const matchesQuery = !query || entry.textContent.toLocaleLowerCase("zh-CN").includes(query);
      const visible = matchesCategory && matchesQuery;

      entry.hidden = !visible;
      if (visible) visibleCount += 1;
    }

    status.textContent = `显示 ${visibleCount} 篇示例文章`;
    emptyState.hidden = visibleCount !== 0;
  };

  for (const button of buttons) {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter;

      for (const candidate of buttons) {
        candidate.setAttribute("aria-pressed", String(candidate === button));
      }

      updateResults();
    });
  }

  search.addEventListener("input", updateResults);
  updateResults();
})();
