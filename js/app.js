/**
 * MY ELIGIBLE EXAM — Lightweight SPA Application
 * Two Core Features:
 *   1. Find Exams For Me (automated eligibility matching with explanations)
 *   2. Exam Details (dates, fees, syllabus, pattern, PYQs, official APPLY NOW)
 */

(function () {
  "use strict";

  const PROFILE_KEY = "mee_user_profile_v1";
  const THEME_KEY = "mee_theme";

  const DEFAULT_PROFILE = {
    name: "Candidate",
    qualification: "12th",
    stream: "PCB",
    age: 21,
    domicile: "Bihar",
    category: "BC",
    gender: "Not Specified",
    graduationStatus: "Not Completed",
    preference: "All Central and State Government opportunities, jobs and college admissions"
  };

  const state = {
    profile: loadProfile(),
    searchQuery: "",
    selectedCategory: "All",
    selectedStatus: "All", // All | Eligible | Potentially Eligible | Not Eligible
    sortBy: "match" // match | date | name
  };

  const root = document.getElementById("app-root");
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return { ...DEFAULT_PROFILE };
      return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_PROFILE };
    }
  }

  function saveProfile(profile) {
    state.profile = { ...profile };
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(state.profile));
    } catch {}
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function datePill(status) {
    const cls =
      status === "Official"
        ? "date-official"
        : status === "Tentative"
          ? "date-tentative"
          : "date-not-announced";
    return `<span class="date-pill ${cls}">${escapeHtml(status)}</span>`;
  }

  function formatCountdown(exam) {
    const d = exam.dates.examDate;
    if (!d || !d.value) return { label: d?.status || "Not Announced", detail: "Exact date not announced yet" };
    const days = window.EligibilityEngine.getDaysRemaining(d.value);
    if (days === null) return { label: d.status, detail: d.display };
    if (days > 0) return { label: `${days} day${days === 1 ? "" : "s"} left`, detail: `${d.display} (${d.status})` };
    if (days === 0) return { label: "Exam Today / Final Day", detail: `${d.display} (${d.status})` };
    return { label: "Completed / Past Date", detail: `${d.display} (${d.status})` };
  }

  function getEvaluatedExams() {
    return window.EXAM_DATABASE.map((exam) => ({
      exam,
      eval: window.EligibilityEngine.evaluateEligibility(exam, state.profile)
    }));
  }

  function filterExams(list) {
    const q = state.searchQuery.trim().toLowerCase();
    return list.filter(({ exam, eval: ev }) => {
      if (state.selectedCategory !== "All" && !exam.categories.includes(state.selectedCategory)) {
        return false;
      }
      if (state.selectedStatus !== "All" && ev.status !== state.selectedStatus) {
        return false;
      }
      if (q) {
        const hay = [
          exam.name,
          exam.shortName,
          exam.authority,
          exam.summary,
          exam.level,
          exam.type,
          ...exam.categories
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function sortExams(list) {
    const order = { "Eligible": 0, "Potentially Eligible": 1, "Not Eligible": 2 };
    const copy = [...list];
    if (state.sortBy === "name") {
      copy.sort((a, b) => a.exam.shortName.localeCompare(b.exam.shortName));
    } else if (state.sortBy === "date") {
      copy.sort((a, b) => {
        const da = a.exam.dates.examDate?.value ? window.EligibilityEngine.getDaysRemaining(a.exam.dates.examDate.value) : 99999;
        const db = b.exam.dates.examDate?.value ? window.EligibilityEngine.getDaysRemaining(b.exam.dates.examDate.value) : 99999;
        const na = da < 0 ? 50000 + Math.abs(da) : da;
        const nb = db < 0 ? 50000 + Math.abs(db) : db;
        return na - nb;
      });
    } else {
      copy.sort((a, b) => (order[a.eval.status] - order[b.eval.status]) || a.exam.shortName.localeCompare(b.exam.shortName));
    }
    return copy;
  }

  function renderExamCard({ exam, eval: ev }) {
    const cd = formatCountdown(exam);
    const firstFee = exam.fees[0] ? `${exam.fees[0].amount}` : "Not Announced";
    return `
      <article class="exam-card" data-exam-id="${escapeHtml(exam.id)}" role="link" tabindex="0" aria-label="View details for ${escapeHtml(exam.name)}">
        <div>
          <div class="card-top">
            <span class="status-badge status-${ev.statusKey}">
              <span class="status-dot"></span>
              ${escapeHtml(ev.status)}
            </span>
            <span class="verify-tag">${escapeHtml(exam.verificationLabel)}</span>
          </div>
          <h3 class="exam-card-title">${escapeHtml(exam.shortName)}</h3>
          <div class="exam-authority">${escapeHtml(exam.authority)}</div>
          <div class="exam-reason">${escapeHtml(ev.summary)}</div>
          <div class="card-meta-row">
            <span class="card-meta-item"><strong>Exam:</strong> ${escapeHtml(exam.dates.examDate?.display || "Not Announced")} ${datePill(exam.dates.examDate?.status || "Not Announced")}</span>
            <span class="card-meta-item"><strong>Base Fee:</strong> ${escapeHtml(firstFee)}</span>
            <span class="card-meta-item tabular"><strong>Timeline:</strong> ${escapeHtml(cd.label)}</span>
          </div>
        </div>
        <div class="card-footer">
          <div class="category-tags">
            ${exam.categories.slice(0, 2).map(c => `<span class="cat-tag">${escapeHtml(c)}</span>`).join("")}
          </div>
          <span class="card-cta">View Details →</span>
        </div>
      </article>
    `;
  }

  function renderCategoryChips() {
    return `
      <div class="chips-scroll" role="tablist" aria-label="Filter by exam category">
        ${window.EXAM_CATEGORIES.map(cat => `
          <button type="button" class="filter-chip ${state.selectedCategory === cat ? "active" : ""}" data-category="${escapeHtml(cat)}">
            ${escapeHtml(cat)}
          </button>
        `).join("")}
      </div>
    `;
  }

  function renderSearchBar(includeStatusFilter = false) {
    return `
      <div class="search-row">
        <div class="search-box">
          <svg class="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <input
            type="search"
            id="exam-search-input"
            class="search-input"
            placeholder="Search exams, authorities (e.g. SSC, NEET, Bihar, Railway)..."
            value="${escapeHtml(state.searchQuery)}"
            aria-label="Search examinations"
          />
          ${state.searchQuery ? `<button type="button" class="search-clear" id="search-clear-btn" aria-label="Clear search">×</button>` : ""}
        </div>
        ${includeStatusFilter ? `
          <select id="status-filter-select" class="select-control" aria-label="Filter by eligibility status">
            <option value="All" ${state.selectedStatus === "All" ? "selected" : ""}>All Statuses</option>
            <option value="Eligible" ${state.selectedStatus === "Eligible" ? "selected" : ""}>Eligible</option>
            <option value="Potentially Eligible" ${state.selectedStatus === "Potentially Eligible" ? "selected" : ""}>Potentially Eligible</option>
            <option value="Not Eligible" ${state.selectedStatus === "Not Eligible" ? "selected" : ""}>Not Eligible</option>
          </select>
          <select id="sort-filter-select" class="select-control" aria-label="Sort examinations">
            <option value="match" ${state.sortBy === "match" ? "selected" : ""}>Sort: Best Match</option>
            <option value="date" ${state.sortBy === "date" ? "selected" : ""}>Sort: Exam Date</option>
            <option value="name" ${state.sortBy === "name" ? "selected" : ""}>Sort: Name (A–Z)</option>
          </select>
        ` : ""}
      </div>
    `;
  }

  /* ========================================================================
     VIEW 1: HOME
     ======================================================================== */
  function renderHome() {
    const all = getEvaluatedExams();
    const eligibleCount = all.filter(x => x.eval.status === "Eligible").length;
    const potentialCount = all.filter(x => x.eval.status === "Potentially Eligible").length;
    const notEligibleCount = all.filter(x => x.eval.status === "Not Eligible").length;

    const p = state.profile;
    const filtered = sortExams(filterExams(all));
    const eligibleList = filtered.filter(x => x.eval.status === "Eligible" || x.eval.status === "Potentially Eligible");

    // Upcoming Registrations / Watchlist (Official or Tentative upcoming cycles)
    const upcoming = all
      .filter(({ exam }) => {
        const start = exam.dates.applicationStart;
        const examD = exam.dates.examDate;
        return (start && (start.status === "Tentative" || start.status === "Not Announced")) ||
               (examD && examD.value && window.EligibilityEngine.getDaysRemaining(examD.value) > 0);
      })
      .sort((a, b) => {
        const ta = a.exam.dates.examDate?.status === "Official" ? 0 : a.exam.dates.examDate?.status === "Tentative" ? 1 : 2;
        const tb = b.exam.dates.examDate?.status === "Official" ? 0 : b.exam.dates.examDate?.status === "Tentative" ? 1 : 2;
        return ta - tb;
      })
      .slice(0, 4);

    root.innerHTML = `
      <div class="container view-enter">
        <section class="hero-card" aria-label="User Profile Summary">
          <div class="hero-top">
            <div>
              <h1 class="hero-title">Find Exams For You</h1>
              <p class="hero-subtitle">Instant eligibility check across Central, Bihar &amp; other State jobs, Railway, Defence, Medical, and College Admissions.</p>
            </div>
            <a href="#/profile" class="hero-edit-btn" id="hero-edit-profile-btn">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
              </svg>
              Edit Profile
            </a>
          </div>
          <div class="profile-chips">
            <span class="profile-chip">Qualification: ${escapeHtml(p.qualification)}</span>
            <span class="profile-chip">Stream: ${escapeHtml(p.stream)}</span>
            <span class="profile-chip">Age: ${escapeHtml(p.age)} yrs</span>
            <span class="profile-chip">Domicile: ${escapeHtml(p.domicile)}</span>
            <span class="profile-chip">Category: ${escapeHtml(p.category)}</span>
            <span class="profile-chip">Gender: ${escapeHtml(p.gender)}</span>
            <span class="profile-chip">Graduation: ${escapeHtml(p.graduationStatus)}</span>
          </div>
          <div class="hero-stats">
            <button type="button" class="stat-tile" data-jump-status="Eligible">
              <div class="stat-value tabular">${eligibleCount}</div>
              <div class="stat-label">Eligible Exams</div>
            </button>
            <button type="button" class="stat-tile" data-jump-status="Potentially Eligible">
              <div class="stat-value tabular">${potentialCount}</div>
              <div class="stat-label">Potentially Eligible</div>
            </button>
            <button type="button" class="stat-tile" data-jump-status="Not Eligible">
              <div class="stat-value tabular">${notEligibleCount}</div>
              <div class="stat-label">Not Eligible</div>
            </button>
          </div>
        </section>

        ${renderSearchBar(false)}
        ${renderCategoryChips()}

        <section class="section-block" aria-labelledby="eligible-heading">
          <div class="section-header">
            <div>
              <h2 class="section-title" id="eligible-heading">Eligible &amp; Matched Exams</h2>
              <span class="section-count">${eligibleList.length} matching exams for your profile</span>
            </div>
            <a href="#/explore" class="text-link">See All ${all.length} →</a>
          </div>
          <div id="home-results-container">
            ${eligibleList.length > 0
              ? `<div class="exam-grid">${eligibleList.map(renderExamCard).join("")}</div>`
              : `<div class="empty-state"><h3>No matching exams found</h3><p>Try clearing your search or selecting "All" categories.</p></div>`
            }
          </div>
        </section>

        <section class="section-block" aria-labelledby="upcoming-heading">
          <div class="section-header">
            <div>
              <h2 class="section-title" id="upcoming-heading">Upcoming Registrations &amp; Exam Watchlist</h2>
              <span class="section-count">Official, Tentative &amp; Not Announced statuses clearly marked</span>
            </div>
          </div>
          <div class="upcoming-list">
            ${upcoming.map(({ exam, eval: ev }) => {
              const cd = formatCountdown(exam);
              return `
                <a href="#/exam/${escapeHtml(exam.id)}" class="upcoming-item">
                  <div>
                    <div class="upcoming-title">${escapeHtml(exam.shortName)} ${datePill(exam.dates.applicationStart?.status || "Not Announced")}</div>
                    <div class="upcoming-sub">Reg: ${escapeHtml(exam.dates.applicationStart?.display || "Not Announced")} • <strong>${escapeHtml(ev.status)}</strong></div>
                  </div>
                  <div class="upcoming-right">
                    <span class="countdown-badge tabular">${escapeHtml(cd.label)}</span>
                  </div>
                </a>
              `;
            }).join("")}
          </div>
        </section>
      </div>
    `;

    bindCommonInteractions(() => renderHome());
  }

  /* ========================================================================
     VIEW 2: EXPLORE EXAMS
     ======================================================================== */
  function renderExplore() {
    const all = getEvaluatedExams();
    const filtered = sortExams(filterExams(all));

    root.innerHTML = `
      <div class="container view-enter">
        <div class="section-header" style="margin-bottom:16px;">
          <div>
            <h1 class="section-title" style="font-size:24px;">Explore All Examinations</h1>
            <span class="section-count">${filtered.length} of ${all.length} verified records shown</span>
          </div>
        </div>

        ${renderSearchBar(true)}
        ${renderCategoryChips()}

        <div id="explore-results-container">
          ${filtered.length > 0
            ? `<div class="exam-grid cols-3">${filtered.map(renderExamCard).join("")}</div>`
            : `<div class="empty-state"><h3>No exams match your filters</h3><p>Adjust your search term, category, or eligibility status filter.</p></div>`
          }
        </div>
      </div>
    `;

    bindCommonInteractions(() => renderExplore());
  }

  /* ========================================================================
     VIEW 3: EXAM DETAILS
     ======================================================================== */
  function renderExamDetails(id) {
    const exam = window.EXAM_DATABASE.find(x => x.id === id);
    if (!exam) {
      root.innerHTML = `
        <div class="container view-enter">
          <div class="empty-state">
            <h3>Examination not found</h3>
            <p>The exam record you requested does not exist.</p>
            <a href="#/explore" class="btn-primary" style="margin-top:14px;">Browse All Exams</a>
          </div>
        </div>`;
      return;
    }

    const ev = window.EligibilityEngine.evaluateEligibility(exam, state.profile);
    const cd = formatCountdown(exam);

    root.innerHTML = `
      <div class="container view-enter">
        <button type="button" class="back-btn" id="detail-back-btn">← Back</button>

        <article>
          <section class="detail-hero">
            <div class="detail-badges">
              <span class="status-badge status-${ev.statusKey}">
                <span class="status-dot"></span>
                ${escapeHtml(ev.status)}
              </span>
              <span class="verify-tag">${escapeHtml(exam.verificationLabel)}</span>
              <span class="verify-tag">${escapeHtml(exam.level)}</span>
              <span class="verify-tag">${escapeHtml(exam.type)}</span>
            </div>

            <h1 class="detail-title">${escapeHtml(exam.name)}</h1>
            <div class="detail-authority">${escapeHtml(exam.authority)}${exam.advtNo ? ` • ${escapeHtml(exam.advtNo)}` : ""}</div>
            <p class="detail-summary">${escapeHtml(exam.summary)}</p>

            <div class="detail-actions">
              <a href="${escapeHtml(exam.applyUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary" id="apply-now-btn">
                APPLY NOW — Official Portal ↗
              </a>
              <a href="${escapeHtml(exam.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                Official Source ↗
              </a>
            </div>

            <div class="countdown-banner">
              <div>
                <div class="info-label" style="margin-bottom:2px;">Examination Countdown</div>
                <div style="font-size:13.5px; color:var(--text-muted);">${escapeHtml(cd.detail)}</div>
              </div>
              <div class="countdown-number tabular">${escapeHtml(cd.label)}</div>
            </div>
          </section>

          <div class="detail-layout">
            <!-- Eligibility Explanation -->
            <section class="panel-card">
              <h2 class="panel-title">
                <span>Your Eligibility Breakdown</span>
                <a href="#/profile" class="text-link">Update Profile</a>
              </h2>
              <p style="font-size:14px; color:var(--text-muted); margin:0 0 12px;">${escapeHtml(ev.summary)}</p>
              <ul class="check-list">
                ${ev.checks.map(c => `
                  <li class="check-item check-${c.status}">
                    <span class="check-icon">${c.status === "pass" ? "✓" : c.status === "warn" ? "!" : c.status === "fail" ? "×" : "i"}</span>
                    <div class="check-content">
                      <strong>${escapeHtml(c.label)}</strong>
                      <span>${escapeHtml(c.detail)}</span>
                    </div>
                  </li>
                `).join("")}
              </ul>
            </section>

            <!-- Important Dates -->
            <section class="panel-card">
              <h2 class="panel-title">Important Dates</h2>
              <div class="info-grid">
                <div class="info-cell">
                  <div class="info-label">Application Start ${datePill(exam.dates.applicationStart?.status || "Not Announced")}</div>
                  <div class="info-value">${escapeHtml(exam.dates.applicationStart?.display || "Not Announced")}</div>
                </div>
                <div class="info-cell">
                  <div class="info-label">Application Last Date ${datePill(exam.dates.applicationEnd?.status || "Not Announced")}</div>
                  <div class="info-value">${escapeHtml(exam.dates.applicationEnd?.display || "Not Announced")}</div>
                </div>
                <div class="info-cell">
                  <div class="info-label">Examination Date ${datePill(exam.dates.examDate?.status || "Not Announced")}</div>
                  <div class="info-value">${escapeHtml(exam.dates.examDate?.display || "Not Announced")}</div>
                </div>
                <div class="info-cell">
                  <div class="info-label">Age Cut-off Date</div>
                  <div class="info-value">${escapeHtml(exam.dates.ageCutoffDate || "Per official notification")}</div>
                </div>
              </div>
            </section>

            <div class="detail-layout two-col">
              <!-- Official Requirements -->
              <section class="panel-card">
                <h2 class="panel-title">Eligibility Requirements</h2>
                <div class="info-cell" style="margin-bottom:10px;">
                  <div class="info-label">Required Educational Qualification</div>
                  <div class="info-value" style="font-weight:500;">${escapeHtml(exam.eligibility.qualificationLabel)}</div>
                </div>
                <div class="info-cell" style="margin-bottom:10px;">
                  <div class="info-label">Subjects / Stream</div>
                  <div class="info-value" style="font-weight:500;">${escapeHtml(exam.eligibility.subjectsRequired)}</div>
                </div>
                <div class="info-cell" style="margin-bottom:10px;">
                  <div class="info-label">Age &amp; Official Relaxation</div>
                  <div class="info-value" style="font-weight:500;">${escapeHtml(exam.eligibility.minAge)} to ${exam.eligibility.maxAge !== null ? escapeHtml(exam.eligibility.maxAge) + " yrs" : "No upper limit"} — ${escapeHtml(exam.eligibility.ageRelaxationNote)}</div>
                </div>
                ${exam.eligibility.additionalConditions?.length ? `
                  <div class="info-label" style="margin-top:12px;">Additional Conditions</div>
                  <ul class="bullet-list">
                    ${exam.eligibility.additionalConditions.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
                  </ul>
                ` : ""}
              </section>

              <!-- Exam Pattern -->
              <section class="panel-card">
                <h2 class="panel-title">Examination Pattern</h2>
                <div class="info-grid" style="grid-template-columns:1fr;">
                  <div class="info-cell">
                    <div class="info-label">Selection Stages</div>
                    <div class="info-value">${escapeHtml(exam.pattern.stages)}</div>
                  </div>
                  <div class="info-cell">
                    <div class="info-label">Total Marks</div>
                    <div class="info-value">${escapeHtml(exam.pattern.totalMarks)}</div>
                  </div>
                  <div class="info-cell">
                    <div class="info-label">Duration</div>
                    <div class="info-value">${escapeHtml(exam.pattern.duration)}</div>
                  </div>
                  <div class="info-cell">
                    <div class="info-label">Negative Marking</div>
                    <div class="info-value">${escapeHtml(exam.pattern.negativeMarking)}</div>
                  </div>
                  <div class="info-cell">
                    <div class="info-label">Mode of Exam</div>
                    <div class="info-value">${escapeHtml(exam.pattern.mode)}</div>
                  </div>
                </div>
              </section>
            </div>

            <!-- Application Fee -->
            <section class="panel-card">
              <h2 class="panel-title">
                <span>Application Fee (Category-wise)</span>
                <span class="verify-tag">${escapeHtml(exam.feeStatus)}</span>
              </h2>
              <table class="fee-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Fee</th>
                    <th>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  ${exam.fees.map(f => `
                    <tr>
                      <td><strong>${escapeHtml(f.category)}</strong></td>
                      <td class="tabular"><strong>${escapeHtml(f.amount)}</strong></td>
                      <td style="color:var(--text-muted);">${escapeHtml(f.note)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </section>

            <!-- Complete Syllabus -->
            <section class="panel-card">
              <h2 class="panel-title">Syllabus (Subject-wise &amp; Topic-wise)</h2>
              <div class="syllabus-list">
                ${exam.syllabus.map((s, idx) => `
                  <details class="syllabus-group" ${idx === 0 ? "open" : ""}>
                    <summary>${escapeHtml(s.subject)}</summary>
                    <ul class="topic-list">
                      ${s.topics.map(t => `<li>${escapeHtml(t)}</li>`).join("")}
                    </ul>
                  </details>
                `).join("")}
              </div>
            </section>

            <!-- PYQs & Answer Keys -->
            <section class="panel-card">
              <h2 class="panel-title">
                <span>Previous Year Papers &amp; Official Answer Keys</span>
                <span class="verify-tag">${exam.pyq.available ? "Official Portal Reference" : "Not Archived"}</span>
              </h2>
              <p style="font-size:14px; color:var(--text-muted); margin:0 0 12px;">${escapeHtml(exam.pyq.note)}</p>
              <a href="${escapeHtml(exam.pyq.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                Visit Official Website ↗
              </a>
            </section>

            <!-- Source & Verification -->
            <div class="source-box">
              <div>
                <strong>Official Source:</strong>
                <a href="${escapeHtml(exam.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(exam.sourceUrl)}</a>
              </div>
              <div><strong>Last Verified:</strong> ${escapeHtml(exam.lastVerified)} • ${escapeHtml(exam.verificationLabel)}</div>
            </div>
          </div>
        </article>
      </div>
    `;

    document.getElementById("detail-back-btn")?.addEventListener("click", () => {
      if (history.length > 1) {
        history.back();
      } else {
        location.hash = "#/";
      }
    });
  }

  /* ========================================================================
     VIEW 4: PROFILE
     ======================================================================== */
  function renderProfile() {
    const p = state.profile;
    root.innerHTML = `
      <div class="container view-enter">
        <section class="profile-card">
          <h1 class="section-title" style="font-size:24px; margin-bottom:4px;">Your Eligibility Profile</h1>
          <p style="margin:0; font-size:14px; color:var(--text-muted);">Saved persistently on your device. Updating any field instantly recalculates your eligibility across all exams.</p>

          <form id="profile-form" class="form-grid" novalidate>
            <div class="form-group">
              <label class="form-label" for="pf-qualification">Highest Qualification</label>
              <select id="pf-qualification" name="qualification" class="form-control">
                ${["10th", "12th Appearing", "12th", "Diploma", "Graduation", "Post Graduation"].map(opt =>
                  `<option value="${opt}" ${p.qualification === opt ? "selected" : ""}>${opt === "12th" ? "12th Passed" : opt === "10th" ? "10th Passed" : opt}</option>`
                ).join("")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="pf-stream">12th Stream / Subjects</label>
              <select id="pf-stream" name="stream" class="form-control">
                ${["PCB", "PCM", "Commerce", "Arts", "Not Specified"].map(opt =>
                  `<option value="${opt}" ${p.stream === opt ? "selected" : ""}>${opt}</option>`
                ).join("")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="pf-age">Age (in years)</label>
              <input id="pf-age" name="age" type="number" min="14" max="60" class="form-control tabular" value="${escapeHtml(p.age)}" required />
            </div>

            <div class="form-group">
              <label class="form-label" for="pf-domicile">Domicile State</label>
              <select id="pf-domicile" name="domicile" class="form-control">
                ${["Bihar", "Uttar Pradesh", "Jharkhand", "West Bengal", "Delhi", "Rajasthan", "Madhya Pradesh", "Maharashtra", "Other State"].map(opt =>
                  `<option value="${opt}" ${p.domicile === opt ? "selected" : ""}>${opt}</option>`
                ).join("")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="pf-category">Category</label>
              <select id="pf-category" name="category" class="form-control">
                ${["BC", "EBC", "OBC", "UR", "EWS", "SC", "ST"].map(opt =>
                  `<option value="${opt}" ${p.category === opt ? "selected" : ""}>${opt === "UR" ? "General / UR" : opt === "OBC" ? "OBC (NCL)" : opt}</option>`
                ).join("")}
              </select>
              <span class="form-hint">For Central exams, Bihar BC/EBC is checked against OBC-NCL rules honestly.</span>
            </div>

            <div class="form-group">
              <label class="form-label" for="pf-gender">Gender (for gender-specific exams)</label>
              <select id="pf-gender" name="gender" class="form-control">
                ${["Not Specified", "Male", "Female", "Other"].map(opt =>
                  `<option value="${opt}" ${p.gender === opt ? "selected" : ""}>${opt}</option>`
                ).join("")}
              </select>
              <span class="form-hint">Used accurately for exams like AIIMS B.Sc. Nursing (Female) &amp; Army Nursing Assistant (Male).</span>
            </div>

            <div class="form-group full">
              <label class="form-label" for="pf-graduation">Graduation Status</label>
              <select id="pf-graduation" name="graduationStatus" class="form-control">
                ${["Not Completed", "Pursuing / Final Year", "Completed"].map(opt =>
                  `<option value="${opt}" ${p.graduationStatus === opt ? "selected" : ""}>${opt}</option>`
                ).join("")}
              </select>
            </div>

            <div class="form-group full">
              <label class="form-label" for="pf-pref">Exam Preference</label>
              <input id="pf-pref" name="preference" type="text" class="form-control" value="${escapeHtml(p.preference)}" />
            </div>

            <div class="form-actions full">
              <button type="submit" class="btn-primary" id="save-profile-btn">Save &amp; Find My Exams</button>
              <button type="button" class="btn-secondary" id="reset-profile-btn">Reset to Default</button>
            </div>
          </form>
        </section>
      </div>
    `;

    document.getElementById("profile-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const ageVal = Math.max(14, Math.min(60, Number(fd.get("age")) || DEFAULT_PROFILE.age));
      saveProfile({
        qualification: String(fd.get("qualification") || "12th"),
        stream: String(fd.get("stream") || "PCB"),
        age: ageVal,
        domicile: String(fd.get("domicile") || "Bihar"),
        category: String(fd.get("category") || "BC"),
        gender: String(fd.get("gender") || "Not Specified"),
        graduationStatus: String(fd.get("graduationStatus") || "Not Completed"),
        preference: String(fd.get("preference") || DEFAULT_PROFILE.preference)
      });
      showToast("Profile saved — eligibility updated!");
      location.hash = "#/";
    });

    document.getElementById("reset-profile-btn")?.addEventListener("click", () => {
      saveProfile(DEFAULT_PROFILE);
      showToast("Profile reset to default (12th PCB, 21, Bihar BC).");
      renderProfile();
    });
  }

  /* ========================================================================
     Common Event Binding
     ======================================================================== */
  function bindCommonInteractions(rerender) {
    // Search input (smooth partial update without flickering hero/chips)
    const searchInput = document.getElementById("exam-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        const resultsEl = document.getElementById("home-results-container") || document.getElementById("explore-results-container");
        const isExplore = Boolean(document.getElementById("explore-results-container"));
        const all = getEvaluatedExams();
        const filtered = sortExams(filterExams(all));
        const list = isExplore
          ? filtered
          : filtered.filter(x => x.eval.status === "Eligible" || x.eval.status === "Potentially Eligible");

        if (resultsEl) {
          resultsEl.innerHTML = list.length > 0
            ? `<div class="exam-grid ${isExplore ? "cols-3" : ""}">${list.map(renderExamCard).join("")}</div>`
            : `<div class="empty-state"><h3>No matching exams found</h3><p>Try clearing your search or choosing another category.</p></div>`;
          bindExamCards(resultsEl);
        }

        const countEl = document.querySelector(".section-count");
        if (countEl) {
          countEl.textContent = isExplore
            ? `${list.length} of ${all.length} verified records shown`
            : `${list.length} matching exams for your profile`;
        }

        // Toggle clear button
        const existingClear = document.getElementById("search-clear-btn");
        if (state.searchQuery && !existingClear) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "search-clear";
          btn.id = "search-clear-btn";
          btn.setAttribute("aria-label", "Clear search");
          btn.textContent = "×";
          btn.addEventListener("click", () => {
            state.searchQuery = "";
            rerender();
          });
          searchInput.parentElement?.appendChild(btn);
        } else if (!state.searchQuery && existingClear) {
          existingClear.remove();
        }
      });
    }

    document.getElementById("search-clear-btn")?.addEventListener("click", () => {
      state.searchQuery = "";
      rerender();
    });

    document.getElementById("status-filter-select")?.addEventListener("change", (e) => {
      state.selectedStatus = e.target.value;
      rerender();
    });

    document.getElementById("sort-filter-select")?.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      rerender();
    });

    document.querySelectorAll(".filter-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedCategory = btn.dataset.category || "All";
        rerender();
      });
    });

    document.querySelectorAll(".stat-tile").forEach(tile => {
      tile.addEventListener("click", () => {
        state.selectedStatus = tile.dataset.jumpStatus || "All";
        state.selectedCategory = "All";
        location.hash = "#/explore";
      });
    });

    bindExamCards(root);
  }

  function bindExamCards(container) {
    container.querySelectorAll(".exam-card").forEach(card => {
      const open = () => { location.hash = `#/exam/${card.dataset.examId}`; };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ========================================================================
     Router & Nav Active State
     ======================================================================== */
  function setActiveNav(key) {
    document.querySelectorAll("[data-nav]").forEach(el => {
      el.classList.toggle("active", el.dataset.nav === key);
    });
  }

  function route() {
    const hash = location.hash || "#/";
    window.scrollTo({ top: 0, behavior: "instant" });

    if (hash.startsWith("#/exam/")) {
      const id = decodeURIComponent(hash.replace("#/exam/", "").split("?")[0]);
      setActiveNav("explore");
      renderExamDetails(id);
    } else if (hash === "#/explore") {
      setActiveNav("explore");
      renderExplore();
    } else if (hash === "#/profile") {
      setActiveNav("profile");
      renderProfile();
    } else {
      setActiveNav("home");
      renderHome();
    }
  }

  /* ========================================================================
     Theme Switcher
     ======================================================================== */
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch {}
  });

  // Footer verified date
  const verifiedEl = document.getElementById("footer-verified-date");
  if (verifiedEl && window.DATA_LAST_VERIFIED) {
    verifiedEl.textContent = window.DATA_LAST_VERIFIED;
  }

  window.addEventListener("hashchange", route);
  route();
})();
