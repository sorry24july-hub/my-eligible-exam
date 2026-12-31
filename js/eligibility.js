/**
 * MY ELIGIBLE EXAM — Deterministic Eligibility Matching Engine
 * Never assumes eligibility when criteria are conditional or unspecified.
 * Outputs: "Eligible" | "Potentially Eligible" | "Not Eligible"
 * plus a transparent criterion-by-criterion explanation list.
 */

(function (global) {
  const QUAL_RANK = {
    "10th": 1,
    "12th": 2,
    "Diploma": 2.5,
    "Graduation": 3,
    "Post Graduation": 4
  };

  function effectiveQualificationRank(profile) {
    let rank = QUAL_RANK[profile.qualification] || 0;
    if (profile.graduationStatus === "Completed" && rank < 3) {
      rank = 3;
    }
    return rank;
  }

  function normalizeCategory(cat) {
    if (!cat) return "UR";
    const upper = cat.toUpperCase();
    if (upper === "GENERAL" || upper === "UR") return "UR";
    if (upper === "OBC" || upper === "OBC-NCL") return "OBC";
    return upper; // EWS, BC, EBC, SC, ST
  }

  function getAgeRelaxation(exam, profile) {
    const map = exam.eligibility.ageRelaxation || {};
    const cat = normalizeCategory(profile.category);
    const isCentral = exam.level === "National";
    const isBihar = (profile.domicile || "").toLowerCase() === "bihar";
    const isSameState = exam.level.toLowerCase().includes((profile.domicile || "").toLowerCase());

    // State exams only give relaxation to state-domiciled candidates
    if (!isCentral && !isSameState) {
      return { years: 0, note: `No relaxation (domicile mismatch for ${exam.level} reservation)` };
    }

    let years = map[cat] ?? map["OBC"] ?? 0;
    let conditional = false;
    let note = "";

    if (cat === "BC" || cat === "EBC") {
      if (isCentral) {
        years = map["OBC"] ?? map["BC"] ?? 0;
        if (years > 0) {
          conditional = true;
          note = `+${years} yrs OBC-NCL (subject to Central OBC list & valid NCL certificate)`;
        }
      } else if (isBihar && years > 0) {
        note = `+${years} yrs Bihar ${cat} relaxation`;
      }
    } else if (years > 0) {
      note = `+${years} yrs (${cat} category relaxation)`;
    }

    // Bihar Police Constable special female BC/EBC rule (+3 instead of +2)
    if (exam.id === "bihar-police-constable" && isBihar && (cat === "BC" || cat === "EBC") && profile.gender === "Female") {
      years = 3;
      note = "+3 yrs (Bihar BC/EBC Female limit: 28 yrs)";
    }

    return { years, conditional, note };
  }

  function evaluateEligibility(exam, profile) {
    const checks = [];
    const e = exam.eligibility;
    let hasFail = false;
    let hasWarn = false;

    const userAge = Number(profile.age);
    const userQualRank = effectiveQualificationRank(profile);
    const reqQualRank = QUAL_RANK[e.minQualification] || 1;
    const userStream = profile.stream || "Not Specified";
    const userDomicile = profile.domicile || "Not Specified";
    const userGender = profile.gender || "Not Specified";
    const userCat = normalizeCategory(profile.category);

    // 1. Educational Qualification Check
    if (e.requiresGraduation && profile.graduationStatus !== "Completed" && userQualRank < 3) {
      hasFail = true;
      checks.push({
        label: "Qualification",
        status: "fail",
        detail: `Requires Graduation / Bachelor's Degree. Your profile shows ${profile.qualification} (Graduation: ${profile.graduationStatus || "Not completed"}).`
      });
    } else if (userQualRank >= reqQualRank) {
      checks.push({
        label: "Qualification",
        status: "pass",
        detail: `Meets minimum ${e.minQualification} requirement (${profile.qualification}).`
      });
    } else if (profile.qualification === "12th Appearing" && reqQualRank === 2) {
      hasWarn = true;
      checks.push({
        label: "Qualification",
        status: "warn",
        detail: `12th appearing — verify provisional eligibility in official notification before applying.`
      });
    } else {
      hasFail = true;
      checks.push({
        label: "Qualification",
        status: "fail",
        detail: `Requires minimum ${e.minQualification}. Your qualification is ${profile.qualification}.`
      });
    }

    // 2. Stream / Subject Check
    const allowed = e.allowedStreams || ["Any"];
    if (allowed.includes("Any") || allowed.includes(userStream)) {
      if (e.partialStreamNote && userStream === "PCB") {
        hasWarn = false; // Eligible for main posts, just informative note
        checks.push({
          label: "Subjects / Stream",
          status: "pass",
          detail: `PCB accepted for primary posts. Note: ${e.partialStreamNote}`
        });
      } else {
        checks.push({
          label: "Subjects / Stream",
          status: "pass",
          detail: `${userStream} stream satisfies required subjects (${e.subjectsRequired || "Any stream"}).`
        });
      }
    } else if (userStream === "Not Specified") {
      hasWarn = true;
      checks.push({
        label: "Subjects / Stream",
        status: "warn",
        detail: `Requires ${allowed.join(" / ")}. Update your stream in Profile to confirm.`
      });
    } else {
      hasFail = true;
      checks.push({
        label: "Subjects / Stream",
        status: "fail",
        detail: `Requires ${allowed.join(" or ")} stream. Your profile lists ${userStream}.`
      });
    }

    // 3. Age & Official Relaxation Check
    const relax = getAgeRelaxation(exam, profile);
    const minAge = e.minAge ?? 0;
    const maxAge = e.maxAge !== null && e.maxAge !== undefined ? e.maxAge + relax.years : null;

    if (!Number.isFinite(userAge) || userAge <= 0) {
      hasWarn = true;
      checks.push({
        label: "Age Limit",
        status: "warn",
        detail: `Add your age in Profile to check against ${minAge}${maxAge ? `–${maxAge}` : "+"} yrs.`
      });
    } else if (userAge < minAge) {
      hasFail = true;
      checks.push({
        label: "Age Limit",
        status: "fail",
        detail: `Age ${userAge} is below minimum ${minAge} yrs.`
      });
    } else if (maxAge !== null && userAge > maxAge) {
      hasFail = true;
      checks.push({
        label: "Age Limit",
        status: "fail",
        detail: `Age ${userAge} exceeds maximum ${maxAge} yrs${relax.years > 0 ? ` (after +${relax.years} yrs relaxation)` : " (no relaxation available for this exam)"}.`
      });
    } else {
      const relaxText = relax.note ? ` • ${relax.note}` : "";
      const isCloseToBaseMax = e.maxAge !== null && userAge > e.maxAge && maxAge !== null && userAge <= maxAge;
      if (isCloseToBaseMax && relax.conditional) {
        hasWarn = true;
        checks.push({
          label: "Age Limit",
          status: "warn",
          detail: `Age ${userAge} needs category relaxation (+${relax.years} yrs up to ${maxAge} yrs) — verify Central OBC-NCL eligibility.`
        });
      } else {
        checks.push({
          label: "Age Limit",
          status: "pass",
          detail: maxAge !== null
            ? `Age ${userAge} fits within ${minAge}–${maxAge} yrs${relaxText}.`
            : `Age ${userAge} meets minimum ${minAge} yrs (no upper age limit).`
        });
      }
    }

    // 4. Domicile Check
    if (e.domicile === "All India") {
      if (exam.level.startsWith("State") && !exam.level.toLowerCase().includes(userDomicile.toLowerCase())) {
        hasWarn = true;
        checks.push({
          label: "Domicile",
          status: "warn",
          detail: `${userDomicile} domicile allowed as General/UR only (no ${exam.level} reservation/age relaxation).`
        });
      } else {
        checks.push({
          label: "Domicile",
          status: "pass",
          detail: `${userDomicile} domicile eligible (${e.domicileNote || "All India"}).`
        });
      }
    } else if (e.domicile.toLowerCase() === userDomicile.toLowerCase()) {
      checks.push({
        label: "Domicile",
        status: "pass",
        detail: `Matches required ${e.domicile} domicile.`
      });
    } else {
      hasFail = true;
      checks.push({
        label: "Domicile",
        status: "fail",
        detail: `Requires ${e.domicile} domicile. Your profile shows ${userDomicile}.`
      });
    }

    // 5. Gender Check (where applicable)
    if (e.genderAllowed && e.genderAllowed !== "All") {
      if (userGender === "Not Specified") {
        hasWarn = true;
        checks.push({
          label: "Gender",
          status: "warn",
          detail: `Open ONLY to ${e.genderAllowed} candidates. Set your gender in Profile to confirm.`
        });
      } else if (userGender.toLowerCase() === e.genderAllowed.toLowerCase()) {
        checks.push({
          label: "Gender",
          status: "pass",
          detail: `Matches ${e.genderAllowed}-only eligibility requirement.`
        });
      } else {
        hasFail = true;
        checks.push({
          label: "Gender",
          status: "fail",
          detail: `Restricted to ${e.genderAllowed} candidates only.`
        });
      }
    } else {
      checks.push({
        label: "Gender",
        status: "pass",
        detail: "Open to all genders."
      });
    }

    // 6. Category Certificate Advisory (honest, non-assuming)
    if ((userCat === "BC" || userCat === "EBC") && exam.level === "National" && !hasFail) {
      checks.push({
        label: "Category Note",
        status: "info",
        detail: `Bihar ${userCat} maps to OBC-NCL in Central exams only if your caste is listed in the Central OBC list.`
      });
    }

    // Determine final status
    let status = "Eligible";
    let statusKey = "eligible";
    let summary = "Meets all core official eligibility criteria based on your profile.";

    if (hasFail) {
      status = "Not Eligible";
      statusKey = "not-eligible";
      const failedLabels = checks.filter(c => c.status === "fail").map(c => c.label).join(", ");
      summary = `Does not match: ${failedLabels}.`;
    } else if (hasWarn) {
      status = "Potentially Eligible";
      statusKey = "potential";
      const warnLabels = checks.filter(c => c.status === "warn").map(c => c.label).join(", ");
      summary = `Needs verification: ${warnLabels}.`;
    }

    return { status, statusKey, summary, checks };
  }

  function getDaysRemaining(dateStr) {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + "T00:00:00");
    if (isNaN(target.getTime())) return null;
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  global.EligibilityEngine = {
    evaluateEligibility,
    getDaysRemaining
  };
})(window);
