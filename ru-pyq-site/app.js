/**
 * Ranchi University PYQ - Application Logic
 */
(function () {
  "use strict";

  // All course data comes from pyqs.js
  const rawPyqs = typeof PYQS !== "undefined" ? PYQS : [];
  const courseData = typeof COURSES !== "undefined" ? COURSES : [];
  const quickSearches = typeof QUICK_SEARCHES !== "undefined" ? QUICK_SEARCHES : [];

  // A course used in PYQS but missing from COURSES still gets listed
  const courseNames = [...new Set([...courseData.map((c) => c.name), ...rawPyqs.map((p) => p.course)])];
  const courseOptions = ["All", ...courseNames];
  const courseDescriptions = new Map(courseData.map((c) => [c.name, c.description]));

  const semesterNumbers = [...new Set(rawPyqs.map((p) => Number(p.semester)))].sort((a, b) => a - b);
  const semesterOptions = ["All", ...semesterNumbers];
  const years = [...new Set(rawPyqs.map((p) => Number(p.year)))].sort((a, b) => b - a);

  // Application State
  const state = {
    selectedCourse: "All",
    selectedSemester: "All",
    searchQuery: "",
    activeView: "home",
    selectedSubjectKey: null
  };

  // DOM Elements
  const views = {
    home: document.getElementById("view-home"),
    papers: document.getElementById("view-papers"),
    courses: document.getElementById("view-courses"),
    about: document.getElementById("view-about")
  };

  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const searchBtn = document.getElementById("search-btn");
  const courseFiltersEl = document.getElementById("course-filters");
  const semesterFiltersEl = document.getElementById("semester-filters");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const emptyResetBtn = document.getElementById("empty-reset-btn");
  const subjectsGridEl = document.getElementById("subjects-grid");
  const emptyStateEl = document.getElementById("empty-state");
  const resultsSummaryEl = document.getElementById("results-summary");
  const statTotalPapersEl = document.getElementById("stat-total-papers");
  const statTotalSubjectsEl = document.getElementById("stat-total-subjects");

  // Paper List Page Elements
  const backToSubjectsBtn = document.getElementById("back-to-subjects-btn");
  const paperCourseBadgeEl = document.getElementById("paper-course-badge");
  const paperSubjectTitleEl = document.getElementById("paper-subject-title");
  const paperSubjectSubtitleEl = document.getElementById("paper-subject-subtitle");
  const paperCountStatEl = document.getElementById("paper-count-stat");
  const paperLatestStatEl = document.getElementById("paper-latest-stat");
  const paperListRowsEl = document.getElementById("paper-list-rows");

  // Courses Directory Element
  const coursesDirectoryGridEl = document.getElementById("courses-directory-grid");

  // Mobile Menu Elements
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");

  // Utilities
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function extractDriveFileId(url) {
    if (!url || typeof url !== "string") return null;
    const pathMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (pathMatch) return pathMatch[1];
    const queryMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (queryMatch) return queryMatch[1];
    return null;
  }

  // Placeholder IDs in pyqs.js start with "1RU_"
  function hasRealLink(link) {
    const id = extractDriveFileId(link);
    return Boolean(id) && !id.startsWith("1RU_");
  }

  function getDriveViewUrl(link) {
    const id = extractDriveFileId(link);
    return id ? `https://drive.google.com/file/d/${id}/view` : link;
  }

  function getDriveDownloadUrl(link) {
    const id = extractDriveFileId(link);
    return id ? `https://drive.google.com/uc?export=download&id=${id}` : link;
  }

  function makeSubjectKey(course, semester, subject) {
    return `${course}__${semester}__${subject}`;
  }

  // Group raw PYQS array into subject cards
  function buildSubjectsIndex(data) {
    const map = new Map();

    data.forEach((item) => {
      const key = makeSubjectKey(item.course, item.semester, item.subject);
      if (!map.has(key)) {
        map.set(key, {
          key,
          course: item.course,
          semester: Number(item.semester),
          subject: item.subject,
          papers: []
        });
      }
      map.get(key).papers.push({
        year: Number(item.year),
        link: item.link
      });
    });

    const subjects = Array.from(map.values()).map((entry) => {
      entry.papers.sort((a, b) => b.year - a.year);
      entry.totalPapers = entry.papers.length;
      entry.latestYear = entry.papers[0] ? entry.papers[0].year : "-";
      entry.latestLink = entry.papers[0] ? entry.papers[0].link : "#";
      return entry;
    });

    subjects.sort((a, b) => {
      if (a.course !== b.course) return a.course.localeCompare(b.course);
      if (a.semester !== b.semester) return a.semester - b.semester;
      return a.subject.localeCompare(b.subject);
    });

    return subjects;
  }

  const allSubjects = buildSubjectsIndex(rawPyqs);
  const subjectsByKey = new Map(allSubjects.map((s) => [s.key, s]));

  // Populate Hero Stats
  function renderStats() {
    if (statTotalPapersEl) statTotalPapersEl.textContent = `${rawPyqs.length}+`;
    if (statTotalSubjectsEl) statTotalSubjectsEl.textContent = `${allSubjects.length}`;
  }

  // Fill every course-related text in index.html
  function renderCourseText() {
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    const joinNames = (names) => names.length > 1
      ? `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`
      : names.join("");

    setText("stat-total-courses", `${courseNames.length} Courses`);
    setText("stat-semester-range", `Sem ${semesterNumbers[0]} to Sem ${semesterNumbers[semesterNumbers.length - 1]}`);
    setText("about-year-summary", `Last ${years.length} years (${years[0]}–${years[years.length - 1]})`);
    setText("about-course-list", joinNames(courseNames));
    setText("footer-course-list", courseNames.join(" · "));

    const chips = quickSearches.map((term) =>
      `<button type="button" class="quick-search underline decoration-accent-500/60 hover:text-white mx-1">${escapeHtml(term)}</button>`
    );
    const quickEl = document.getElementById("quick-searches");
    if (quickEl) quickEl.innerHTML = `Try searching: ${chips.join(" ·\n")}`;
  }

  // Render Course Filter Buttons
  function renderCourseFilters() {
    courseFiltersEl.innerHTML = courseOptions.map((course) => {
      const isActive = state.selectedCourse === course;
      const label = course === "All" ? "All Courses" : course;
      const activeClasses = "bg-navy-900 text-white border-navy-900 shadow-sm";
      const inactiveClasses = "bg-slate-50 text-slate-700 border-slate-200 hover:border-navy-900/40 hover:bg-navy-50/50";
      return `
        <button
          type="button"
          data-course="${escapeHtml(course)}"
          class="course-filter-btn px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${isActive ? activeClasses : inactiveClasses}"
        >
          ${escapeHtml(label)}
        </button>
      `;
    }).join("");
  }

  // Render Semester Filter Buttons
  function renderSemesterFilters() {
    semesterFiltersEl.innerHTML = semesterOptions.map((sem) => {
      const isActive = String(state.selectedSemester) === String(sem);
      const label = sem === "All" ? "All Semesters" : `Sem ${sem}`;
      const activeClasses = "bg-accent-500 text-white border-accent-500 shadow-sm";
      const inactiveClasses = "bg-slate-50 text-slate-700 border-slate-200 hover:border-accent-500/50 hover:bg-accent-50/60";
      return `
        <button
          type="button"
          data-semester="${escapeHtml(sem)}"
          class="semester-filter-btn shrink-0 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${isActive ? activeClasses : inactiveClasses}"
        >
          ${escapeHtml(label)}
        </button>
      `;
    }).join("");
  }

  // Filter Subjects based on Course, Semester & Search Query
  function getFilteredSubjects() {
    const query = state.searchQuery.trim().toLowerCase();

    return allSubjects.filter((item) => {
      if (state.selectedCourse !== "All" && item.course !== state.selectedCourse) {
        return false;
      }
      if (state.selectedSemester !== "All" && Number(item.semester) !== Number(state.selectedSemester)) {
        return false;
      }
      if (query) {
        const semShort = `sem ${item.semester}`;
        const semFull = `semester ${item.semester}`;
        const yearsStr = item.papers.map((p) => String(p.year)).join(" ");
        const searchable = `${item.subject} ${item.course} ${semShort} ${semFull} ${yearsStr}`.toLowerCase();
        const terms = query.split(/\s+/).filter(Boolean);
        return terms.every((term) => searchable.includes(term));
      }
      return true;
    });
  }

  // Browser tab title for the current view
  function updateTitle() {
    const HOME_TITLE = "Ranchi University CampusShelf - PYQ, Notes, Syllabus";
    const query = state.searchQuery.trim();
    const isFiltering = state.selectedCourse !== "All" || state.selectedSemester !== "All";
    const subject = subjectsByKey.get(state.selectedSubjectKey);

    let page = "";
    if (state.activeView === "papers" && subject) page = subject.subject;
    else if (state.activeView === "courses") page = "Courses";
    else if (state.activeView === "about") page = "About";
    else if (query) page = `Search: ${query}`;
    else if (isFiltering) page = "PYQ";

    document.title = page ? `${page} | CampusShelf` : HOME_TITLE;
  }

  // Render Subject Cards Grid
  function renderSubjectsGrid() {
    const filtered = getFilteredSubjects();
    const hasFilters = state.selectedCourse !== "All" || state.selectedSemester !== "All" || state.searchQuery.trim() !== "";

    resetFiltersBtn.classList.toggle("hidden", !hasFilters);
    updateTitle();

    const activeLabels = [];
    if (state.selectedCourse !== "All") activeLabels.push(state.selectedCourse);
    if (state.selectedSemester !== "All") activeLabels.push(`Sem ${state.selectedSemester}`);
    if (state.searchQuery.trim()) activeLabels.push(`"${state.searchQuery.trim()}"`);

    resultsSummaryEl.textContent = filtered.length === 0
      ? "0 subjects found"
      : `Showing ${filtered.length} subject${filtered.length > 1 ? "s" : ""}${activeLabels.length ? " for " + activeLabels.join(" · ") : ""}`;

    if (filtered.length === 0) {
      subjectsGridEl.innerHTML = "";
      emptyStateEl.classList.remove("hidden");
      return;
    }

    emptyStateEl.classList.add("hidden");

    subjectsGridEl.innerHTML = filtered.map((item) => {
      const downloadUrl = getDriveDownloadUrl(item.latestLink);
      return `
        <article
          class="subject-card group bg-white rounded-2xl border border-slate-200 hover:border-navy-700/40 shadow-sm hover:shadow-lg transition-all duration-200 p-5 flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-navy-50 text-navy-900 text-xs font-bold">
                ${escapeHtml(item.course)}
              </span>
              <span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-accent-50 text-accent-700 text-xs font-bold">
                Sem ${escapeHtml(item.semester)}
              </span>
            </div>

            <h3 class="font-display text-lg font-bold text-navy-900 group-hover:text-accent-600 transition-colors leading-snug">
              ${escapeHtml(item.subject)}
            </h3>

            <div class="mt-4 grid grid-cols-2 gap-2.5 pt-3.5 border-t border-slate-100 text-xs">
              <div class="bg-slate-50 rounded-xl px-3 py-2">
                <span class="block text-slate-400 font-medium">Total Papers</span>
                <span class="font-display font-bold text-navy-900 text-sm">${escapeHtml(item.totalPapers)} Paper${item.totalPapers > 1 ? "s" : ""}</span>
              </div>
              <div class="bg-slate-50 rounded-xl px-3 py-2">
                <span class="block text-slate-400 font-medium">Latest Paper</span>
                <span class="font-display font-bold text-navy-900 text-sm">${escapeHtml(item.latestYear)}</span>
              </div>
            </div>
          </div>

          <div class="mt-4 pt-3 flex items-center justify-between gap-3">
            <a
              href="#papers/${escapeHtml(encodeURIComponent(item.key))}"
              class="card-open-link text-xs font-semibold text-navy-700 group-hover:text-navy-900 inline-flex items-center gap-1"
              aria-label="View Year-wise List: ${escapeHtml(item.subject)} PYQ"
            >
              View Year-wise List
              <svg aria-hidden="true" focusable="false" class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </a>

            ${hasRealLink(item.latestLink) ? `<a
              href="${escapeHtml(downloadUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="card-download-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent-500 hover:bg-accent-600 text-white text-xs font-bold shadow-sm transition-colors shrink-0"
              aria-label="Download ${escapeHtml(item.subject)} PYQ ${escapeHtml(item.latestYear)} (PDF)"
              title="Download latest ${escapeHtml(item.latestYear)} paper"
            >
              <svg aria-hidden="true" focusable="false" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Download
            </a>` : `<span class="inline-flex items-center px-3.5 py-2 rounded-xl bg-slate-100 text-slate-500 text-xs font-bold shrink-0">Coming soon</span>`}
          </div>
        </article>
      `;
    }).join("");
  }

  // Render Paper List Page for Selected Subject
  function renderPaperListPage(subjectKey) {
    const subjectObj = subjectsByKey.get(subjectKey);
    if (!subjectObj) {
      navigateTo("home");
      return;
    }

    paperCourseBadgeEl.textContent = `${subjectObj.course} · Sem ${subjectObj.semester}`;
    paperSubjectTitleEl.textContent = subjectObj.subject;
    paperSubjectSubtitleEl.textContent = `Ranchi University ${subjectObj.course} (Semester ${subjectObj.semester}) — Previous Year Question Papers`;
    paperCountStatEl.textContent = `${subjectObj.totalPapers} Paper${subjectObj.totalPapers > 1 ? "s" : ""}`;
    paperLatestStatEl.textContent = String(subjectObj.latestYear);

    paperListRowsEl.innerHTML = subjectObj.papers.map((paper, idx) => {
      const viewUrl = getDriveViewUrl(paper.link);
      const downloadUrl = getDriveDownloadUrl(paper.link);
      const isLatest = idx === 0;

      return `
        <div class="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors">
          <div class="flex items-center gap-4">
            <div class="w-14 h-12 rounded-xl bg-navy-900 text-white flex flex-col items-center justify-center shrink-0">
              <span class="text-[10px] uppercase tracking-wider text-slate-300 leading-none">Year</span>
              <span class="font-display font-extrabold text-base leading-tight">${escapeHtml(paper.year)}</span>
            </div>
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-display font-bold text-navy-900 text-base">
                  ${escapeHtml(subjectObj.subject)} (${escapeHtml(paper.year)})
                </span>
                ${isLatest ? '<span class="px-2 py-0.5 rounded-md bg-accent-100 text-accent-700 text-[11px] font-bold">Latest</span>' : ""}
              </div>
              <p class="text-xs text-slate-500 mt-0.5">
                Ranchi University · ${escapeHtml(subjectObj.course)} · Semester ${escapeHtml(subjectObj.semester)} · Google Drive PDF
              </p>
            </div>
          </div>

          <div class="flex items-center gap-2.5 sm:shrink-0">
            ${hasRealLink(paper.link) ? `<a
              href="${escapeHtml(viewUrl)}"
              aria-label="View ${escapeHtml(subjectObj.subject)} PYQ ${escapeHtml(paper.year)} (PDF)"
              target="_blank"
              rel="noopener noreferrer"
              class="paper-action flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-navy-900/20 bg-white hover:bg-navy-50 text-navy-900 text-xs sm:text-sm font-bold transition-colors"
            >
              <svg aria-hidden="true" focusable="false" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              View
            </a>
            <a
              href="${escapeHtml(downloadUrl)}"
              aria-label="Download ${escapeHtml(subjectObj.subject)} PYQ ${escapeHtml(paper.year)} (PDF)"
              target="_blank"
              rel="noopener noreferrer"
              class="paper-action flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-accent-500 hover:bg-accent-600 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
            >
              <svg aria-hidden="true" focusable="false" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Download
            </a>` : `<span class="flex-1 sm:flex-initial inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-100 text-slate-500 text-xs sm:text-sm font-bold">Coming soon</span>`}
          </div>
        </div>
      `;
    }).join("");
  }

  // Render Courses Directory View
  function renderCoursesDirectory() {
    coursesDirectoryGridEl.innerHTML = courseNames.map((course) => {
      const courseSubjects = allSubjects.filter((s) => s.course === course);
      const totalPapers = courseSubjects.reduce((sum, s) => sum + s.totalPapers, 0);

      return `
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-3 py-1 rounded-lg bg-navy-900 text-white text-xs font-bold">${escapeHtml(course)}</span>
              <span class="text-xs font-semibold text-accent-600">${totalPapers} Papers</span>
            </div>
            <h2 class="font-display font-bold text-xl text-navy-900">${escapeHtml(course)}</h2>
            <p class="text-sm text-slate-600 mt-1.5 leading-relaxed">
              ${escapeHtml(courseDescriptions.get(course) || "")}
            </p>
            <div class="mt-4 pt-4 border-t border-slate-100">
              <span class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Jump to Semester</span>
              <div class="flex flex-wrap gap-1.5">
                ${semesterNumbers.map((sem) => `
                  <button
                    type="button"
                    data-jump-course="${escapeHtml(course)}"
                    data-jump-sem="${sem}"
                    class="jump-sem-btn px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-accent-500 hover:text-white text-slate-700 text-xs font-semibold transition-colors"
                  >
                    Sem ${sem}
                  </button>
                `).join("")}
              </div>
            </div>
          </div>

          <button
            type="button"
            data-jump-course="${escapeHtml(course)}"
            data-jump-sem="All"
            class="jump-sem-btn mt-5 w-full py-2.5 rounded-xl bg-navy-50 hover:bg-navy-900 text-navy-900 hover:text-white text-sm font-bold transition-colors"
          >
            View All ${courseSubjects.length} Subjects →
          </button>
        </div>
      `;
    }).join("");
  }

  // Update Active Nav Styling
  function updateNavHighlight(activePage) {
    const targetNav = activePage === "papers" ? "home" : activePage;

    document.querySelectorAll(".nav-link").forEach((link) => {
      const isActive = link.dataset.nav === targetNav;
      link.classList.toggle("text-accent-600", isActive);
      link.classList.toggle("bg-accent-50", isActive);
      link.classList.toggle("text-slate-600", !isActive);
      link.classList.toggle("hover:text-navy-900", !isActive);
      link.classList.toggle("hover:bg-slate-100", !isActive);
    });

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      const isActive = link.dataset.nav === targetNav;
      link.classList.toggle("text-accent-600", isActive);
      link.classList.toggle("bg-accent-50", isActive);
      link.classList.toggle("text-slate-700", !isActive);
    });
  }

  // Show Requested View
  function showView(viewName, subjectKey = null) {
    state.activeView = viewName;
    state.selectedSubjectKey = subjectKey;

    Object.entries(views).forEach(([name, el]) => {
      if (el) el.classList.toggle("hidden", name !== viewName);
    });

    if (viewName === "papers" && subjectKey) {
      renderPaperListPage(subjectKey);
    }

    updateNavHighlight(viewName);
    updateTitle();
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Hash-based Navigation
  function navigateTo(route, subjectKey = null) {
    if (route === "papers" && subjectKey) {
      const encoded = encodeURIComponent(subjectKey);
      window.location.hash = `#papers/${encoded}`;
    } else {
      window.location.hash = `#${route}`;
    }
  }

  function handleHashChange() {
    const hash = window.location.hash || "#home";

    if (hash.startsWith("#papers/")) {
      const key = decodeURIComponent(hash.slice("#papers/".length));
      if (subjectsByKey.has(key)) {
        showView("papers", key);
        return;
      }
    }

    const clean = hash.replace(/^#/, "");
    if (["home", "courses", "about"].includes(clean)) {
      showView(clean);
    } else {
      showView("home");
    }
  }

  // Mobile Menu Controls
  function closeMobileMenu() {
    mobileMenu.classList.add("hidden");
    menuIconOpen.classList.remove("hidden");
    menuIconClose.classList.add("hidden");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  function toggleMobileMenu() {
    const isHidden = mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden", !isHidden);
    menuIconOpen.classList.toggle("hidden", isHidden);
    menuIconClose.classList.toggle("hidden", !isHidden);
    mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
  }

  // Reset Filters
  function resetAllFilters() {
    state.selectedCourse = "All";
    state.selectedSemester = "All";
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderCourseFilters();
    renderSemesterFilters();
    renderSubjectsGrid();
  }

  // Event Listeners
  function bindEvents() {
    // Navbar & data-nav links
    document.addEventListener("click", (e) => {
      const navTarget = e.target.closest("[data-nav]");
      if (navTarget) {
        e.preventDefault();
        navigateTo(navTarget.dataset.nav);
        return;
      }

      // Course filter click
      const courseBtn = e.target.closest(".course-filter-btn");
      if (courseBtn) {
        state.selectedCourse = courseBtn.dataset.course;
        renderCourseFilters();
        renderSubjectsGrid();
        return;
      }

      // Semester filter click
      const semBtn = e.target.closest(".semester-filter-btn");
      if (semBtn) {
        state.selectedSemester = semBtn.dataset.semester;
        renderSemesterFilters();
        renderSubjectsGrid();
        return;
      }

      // Quick search chips in hero
      const quickSearchBtn = e.target.closest(".quick-search");
      if (quickSearchBtn) {
        const term = quickSearchBtn.textContent.trim();
        searchInput.value = term;
        state.searchQuery = term;
        clearSearchBtn.classList.remove("hidden");
        renderSubjectsGrid();
        return;
      }

      // Courses Directory jump buttons
      const jumpBtn = e.target.closest(".jump-sem-btn");
      if (jumpBtn) {
        state.selectedCourse = jumpBtn.dataset.jumpCourse;
        state.selectedSemester = jumpBtn.dataset.jumpSem;
        state.searchQuery = "";
        searchInput.value = "";
        clearSearchBtn.classList.add("hidden");
        renderCourseFilters();
        renderSemesterFilters();
        renderSubjectsGrid();
        navigateTo("home");
        return;
      }
    });

    // Live Search
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      clearSearchBtn.classList.toggle("hidden", state.searchQuery.trim() === "");
      renderSubjectsGrid();
    });

    searchBtn.addEventListener("click", () => {
      state.searchQuery = searchInput.value;
      renderSubjectsGrid();
      subjectsGridEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      clearSearchBtn.classList.add("hidden");
      renderSubjectsGrid();
      searchInput.focus();
    });

    resetFiltersBtn.addEventListener("click", resetAllFilters);
    emptyResetBtn.addEventListener("click", resetAllFilters);

    // Back button on Paper List Page
    backToSubjectsBtn.addEventListener("click", () => {
      navigateTo("home");
    });

    // Mobile Menu Toggle
    mobileMenuBtn.addEventListener("click", toggleMobileMenu);

    window.addEventListener("hashchange", handleHashChange);
  }

  // Initialize Application
  function init() {
    renderStats();
    renderCourseText();
    renderCourseFilters();
    renderSemesterFilters();
    renderSubjectsGrid();
    renderCoursesDirectory();
    bindEvents();
    handleHashChange();
  }

  init();
})();
