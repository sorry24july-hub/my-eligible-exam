/**
 * MY ELIGIBLE EXAM — Structured Examination Database
 * Primary source: Official recruitment/entrance portals & published notifications.
 * Last verified: 2026-12-31
 *
 * How to update:
 * Add or edit entries in `window.EXAM_DATABASE`. No UI code changes required.
 * Date status values: "Official" | "Tentative" | "Not Announced"
 * Verification values: "Official Notice" | "Previous Cycle Ref." | "Official Portal"
 */

window.DATA_LAST_VERIFIED = "2026-12-31";

window.EXAM_CATEGORIES = [
  "All",
  "Central Govt",
  "Bihar Govt",
  "SSC",
  "Railway",
  "Police",
  "Defence",
  "Medical & Healthcare",
  "College Admissions",
  "University Entrance",
  "Other State Govt",
  "Competitive Exams"
];

window.EXAM_DATABASE = [
  {
    id: "ssc-chsl-2026",
    name: "SSC Combined Higher Secondary Level (CHSL 10+2) Exam 2026",
    shortName: "SSC CHSL (10+2) 2026",
    authority: "Staff Selection Commission (SSC)",
    categories: ["Central Govt", "SSC", "Competitive Exams"],
    level: "National",
    type: "Government Job",
    advtNo: "CHSL (10+2) Examination, 2026",
    summary: "Recruitment for LDC/JSA, DEO, and DEO Grade 'A' posts across Central Government ministries, departments, and offices.",
    verificationLabel: "Official Notice",
    lastVerified: "2026-12-31",
    sourceUrl: "https://ssc.gov.in/",
    applyUrl: "https://ssc.gov.in/",
    dates: {
      notificationDate: { value: "2026-09-07", display: "07 Sep 2026", status: "Official" },
      applicationStart: { value: "2026-09-07", display: "07 Sep 2026", status: "Official" },
      applicationEnd: { value: "2026-10-07", display: "07 Oct 2026 (Fee till 08 Oct)", status: "Official" },
      examDate: { value: "2026-12-31", display: "03 Dec – 31 Dec 2026 (Tier-I)", status: "Official" },
      ageCutoffDate: "2026-08-01"
    },
    fees: [
      { category: "General / OBC / EWS (Male)", amount: "₹100", note: "Payable online" },
      { category: "Women / SC / ST / PwBD / Ex-Servicemen", amount: "₹0 (Exempted)", note: "Fee exempted" }
    ],
    feeStatus: "Official",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "12th Pass (or equivalent) from a recognized Board; Science with Mathematics required only for specific DEO/DEO Grade 'A' posts.",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      partialStreamNote: "LDC/JSA & general DEO posts are open to PCB stream. Specific DEO Grade 'A' (C&AG/Ministries) posts require Class 12 Science with Mathematics.",
      minAge: 18,
      maxAge: 27,
      ageRelaxation: {
        "UR": 0,
        "EWS": 0,
        "OBC": 3,
        "BC": 3,
        "EBC": 3,
        "SC": 5,
        "ST": 5
      },
      ageRelaxationNote: "OBC-NCL (Central list): +3 yrs; SC/ST: +5 yrs; PwBD: +10 to +15 yrs. Bihar BC candidates qualify for OBC-NCL relaxation only if their caste is in the Central OBC list.",
      domicile: "All India",
      domicileNote: "Open to citizens of India (and eligible categories per notice).",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Any stream for LDC/JSA; Science with Mathematics for specified DEO posts.",
      additionalConditions: [
        "Hold Central Government OBC-NCL certificate (if claiming BC/OBC relaxation or reservation).",
        "Typing/skill test required in Tier-II for LDC/JSA/DEO."
      ]
    },
    pattern: {
      stages: "Tier-I (CBT, Qualifying) → Tier-II (CBT + Skill/Typing Test)",
      totalMarks: "200 marks (Tier-I); 450 marks incl. Session-I & II (Tier-II)",
      duration: "60 minutes (Tier-I); 80 minutes for PwBD",
      negativeMarking: "0.50 mark per wrong answer in Tier-I; 1 mark per wrong answer in Tier-II Section-I & II",
      mode: "Computer Based Test (CBT), Bilingual (English/Hindi + regional options)"
    },
    syllabus: [
      {
        subject: "English Language",
        topics: ["Spot the Error", "Fill in the Blanks", "Synonyms & Antonyms", "Spelling/Detecting Misspelt Words", "Idioms & Phrases", "One-Word Substitution", "Active/Passive Voice", "Direct/Indirect Narration", "Cloze Passage", "Comprehension"]
      },
      {
        subject: "General Intelligence & Reasoning",
        topics: ["Semantic & Symbolic Analogy", "Classification", "Number & Figural Series", "Coding-Decoding", "Blood Relations", "Venn Diagrams", "Paper Folding & Unfolding", "Embedded Figures", "Syllogism & Logical Reasoning"]
      },
      {
        subject: "Quantitative Aptitude",
        topics: ["Number Systems & Fundamental Operations", "Percentages, Ratio & Proportion", "Average, Interest & Profit-Loss", "Time & Work, Time & Distance", "Algebra (Linear Equations, Surds)", "Geometry & Mensuration", "Trigonometry", "Data Interpretation (Tables, Graphs, Charts)"]
      },
      {
        subject: "General Awareness",
        topics: ["History, Culture & Geography of India", "Indian Polity & Constitution", "General Economic Scene", "General Science (Physics, Chemistry, Biology)", "Scientific Research & Static GK", "Current Events (National & International)"]
      }
    ],
    pyq: {
      available: true,
      note: "Official answer keys and candidate response sheets are uploaded on ssc.gov.in after each cycle (e.g., CHSL 2025 Tier-II final answer key uploaded 18 Nov 2026).",
      url: "https://ssc.gov.in/"
    }
  },
  {
    id: "rrb-ntpc-ug-2026",
    name: "RRB NTPC Undergraduate Level (CEN 07/2026)",
    shortName: "RRB NTPC (10+2) 2026",
    authority: "Railway Recruitment Boards (RRBs)",
    categories: ["Central Govt", "Railway", "Competitive Exams"],
    level: "National",
    type: "Government Job",
    advtNo: "CEN 07/2026 (Undergraduate Posts)",
    summary: "Non-Technical Popular Categories (Pay Level 2 & 3) posts such as Commercial cum Ticket Clerk, Junior Clerk cum Typist, and Accounts Clerk.",
    verificationLabel: "Official Notice",
    lastVerified: "2026-12-31",
    sourceUrl: "https://www.rrbapply.gov.in/",
    applyUrl: "https://www.rrbapply.gov.in/",
    dates: {
      notificationDate: { value: null, display: "Notified (CEN 07/2026)", status: "Official" },
      applicationStart: { value: null, display: "Closed (See CEN 07/2026 notice)", status: "Official" },
      applicationEnd: { value: null, display: "Closed (Check next CEN on portal)", status: "Official" },
      examDate: { value: null, display: "City slip / Admit card active (Dec 2026–Jan 2027)", status: "Official" },
      ageCutoffDate: "2027-01-01"
    },
    fees: [
      { category: "General / OBC / EWS (Male)", amount: "₹500", note: "₹400 refunded after appearing in CBT-1 (less bank charges)" },
      { category: "SC / ST / Ex-SM / PwBD / Female / EBC / Minority", amount: "₹250", note: "Full ₹250 refunded after appearing in CBT-1 (less bank charges)" }
    ],
    feeStatus: "Official",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "12th (+2 Stage) or its equivalent with not less than 50% marks in aggregate (50% waived for SC/ST/PwBD/Ex-SM & higher qualifications).",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 18,
      maxAge: 30,
      ageRelaxation: {
        "UR": 0,
        "EWS": 0,
        "OBC": 3,
        "BC": 3,
        "EBC": 3,
        "SC": 5,
        "ST": 5
      },
      ageRelaxationNote: "OBC-NCL (Central list): +3 yrs; SC/ST: +5 yrs. Age reckoned as on 01 Jan 2027.",
      domicile: "All India",
      domicileNote: "Open to eligible Indian nationals across all RRB zones.",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Any 12th stream. Typing proficiency required for Clerk-cum-Typist posts.",
      additionalConditions: [
        "Verify Class 12 aggregate percentage is 50% or above (unless exempted).",
        "Must meet Railway medical fitness standards (B-2 / C-2 depending on post)."
      ]
    },
    pattern: {
      stages: "CBT-1 → CBT-2 → Typing Skill Test (where applicable) → DV & Medical",
      totalMarks: "100 marks (CBT-1, 100 Qs); 120 marks (CBT-2, 120 Qs)",
      duration: "90 minutes (120 mins for eligible PwBD with scribe)",
      negativeMarking: "1/3 mark deducted for every wrong answer",
      mode: "Computer Based Test (CBT)"
    },
    syllabus: [
      {
        subject: "Mathematics",
        topics: ["Number System & Decimals", "Fractions, LCM & HCF", "Ratio & Proportions", "Percentage & Mensuration", "Time & Work, Time & Distance", "Simple & Compound Interest", "Profit & Loss", "Elementary Algebra, Geometry & Trigonometry", "Elementary Statistics"]
      },
      {
        subject: "General Intelligence & Reasoning",
        topics: ["Analogies & Number/Alphabetical Series", "Coding-Decoding", "Mathematical Operations", "Relationships & Syllogism", "Jumbling & Venn Diagrams", "Data Interpretation & Sufficiency", "Conclusions & Decision Making", "Similarities, Differences & Analytical Reasoning"]
      },
      {
        subject: "General Awareness",
        topics: ["Current Events (National & International)", "Games & Sports, Art & Culture of India", "Indian Literature & Monuments", "General Science & Life Science (up to 10th CBSE)", "History of India & Freedom Struggle", "Physical, Social & Economic Geography", "Indian Polity & Governance", "Common Abbreviations, UN & Transport Systems"]
      }
    ],
    pyq: {
      available: false,
      note: "Official past question papers are not hosted in a permanent archive; answer keys are published temporarily on regional RRB websites after exams.",
      url: "https://indianrailways.gov.in/railwayboard/view_section.jsp?lang=0&id=0,7,1281"
    }
  },
  {
    id: "bssc-inter-level",
    name: "BSSC 2nd Inter Level Combined Competitive Exam",
    shortName: "BSSC Inter Level",
    authority: "Bihar Staff Selection Commission (BSSC)",
    categories: ["Bihar Govt", "Competitive Exams"],
    level: "State (Bihar)",
    type: "Government Job",
    advtNo: "Advt. No. 02/23 (Revised / Extended)",
    summary: "Major Bihar State Group C recruitment (LDC, Revenue Clerk, Panchayat Secretary, etc.) across multiple Bihar Government departments.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://bssc.bihar.gov.in/",
    applyUrl: "https://bssc.bihar.gov.in/NoticeBoard.htm",
    dates: {
      notificationDate: { value: null, display: "Revised notice active on BSSC portal", status: "Official" },
      applicationStart: { value: "2025-10-15", display: "15 Oct 2025 (Extended cycle)", status: "Official" },
      applicationEnd: { value: "2026-02-16", display: "16 Feb 2026 (Closed — watch for new notices)", status: "Official" },
      examDate: { value: null, display: "Not Announced / Check BSSC Notice Board", status: "Not Announced" },
      ageCutoffDate: null
    },
    fees: [
      { category: "General / BC / EBC (Male, Bihar) & Other State", amount: "₹540", note: "Previous/current cycle reference — verify on latest notice" },
      { category: "SC / ST / Female (Bihar Domicile) / PwBD", amount: "₹135", note: "Verify exact fee in official Advt. PDF" }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "Intermediate (10+2) pass from a recognized Board; computer/typing certificate required for select posts (LDC/Typist).",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 18,
      maxAge: 37,
      ageRelaxation: {
        "UR": 0,
        "EWS": 0,
        "BC": 3,
        "EBC": 3,
        "OBC": 3,
        "SC": 5,
        "ST": 5
      },
      ageRelaxationNote: "Bihar domicile limits: UR Male 37 yrs; BC/EBC (Male & Female) & UR Female 40 yrs (+3 yrs); SC/ST 42 yrs (+5 yrs). Non-Bihar candidates treated as UR.",
      domicile: "All India",
      domicileNote: "Open to all Indian citizens; reservation & age relaxation apply only to Bihar domicile candidates.",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Any 12th stream. Typing / computer knowledge for specific clerical posts.",
      additionalConditions: [
        "Bihar BC/EBC Non-Creamy Layer (NCL) certificate issued by competent Bihar authority required for reservation.",
        "Confirm final exam date & admit card updates on bssc.bihar.gov.in."
      ]
    },
    pattern: {
      stages: "Preliminary Exam → Mains Exam (Hindi + General Knowledge) → Typing/Skill Test (post-wise)",
      totalMarks: "600 marks (150 Qs × 4 marks each in Prelims)",
      duration: "2 hours 15 minutes (135 minutes)",
      negativeMarking: "1 mark deducted per wrong answer (+4 / −1)",
      mode: "Offline OMR / Written Objective (check latest notice)"
    },
    syllabus: [
      {
        subject: "General Studies",
        topics: ["Current Affairs (Scientific Progress, National/Intl Awards, Sports)", "Indian Languages, Books, Script & Currencies", "India & Neighbouring Countries (History, Culture, Geography)", "Economic Scenario & Indian Constitution", "Panchayati Raj, Community Development & Five-Year Plans", "Bihar Special GK & Freedom Movement"]
      },
      {
        subject: "General Science & Mathematics",
        topics: ["Physics (Mechanics, Light, Electricity, Magnetism)", "Chemistry (Elements, Acids-Bases, Everyday Chemistry)", "Biology (Human Body, Nutrition, Diseases, Environment)", "Number System, Decimals & Fractions", "Percentages, Ratio-Proportion, Average", "Profit-Loss, Simple & Compound Interest"]
      },
      {
        subject: "Mental Ability & Comprehension",
        topics: ["Analogy, Similarities & Differences", "Space Visualization & Problem Solving", "Analysis, Observation & Relationship Concepts", "Arithmetical Reasoning & Verbal Classification", "Coding-Decoding & Series"]
      }
    ],
    pyq: {
      available: false,
      note: "BSSC does not publish an official downloadable PYQ archive. Check bssc.bihar.gov.in Notice Board for official answer key notices.",
      url: "https://bssc.bihar.gov.in/NoticeBoard.htm"
    }
  },
  {
    id: "bihar-police-constable",
    name: "Bihar Police Constable Recruitment (CSBC)",
    shortName: "Bihar Police Constable",
    authority: "Central Selection Board of Constable (CSBC), Bihar",
    categories: ["Bihar Govt", "Police", "Competitive Exams"],
    level: "State (Bihar)",
    type: "Government Job",
    advtNo: "CSBC Advt. 01/2026 & 02/2026 cycles",
    summary: "Constable recruitment in Bihar Police, Bihar Special Armed Police, and Operator/Special Branch cadres via CSBC.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://csbc.bihar.gov.in/",
    applyUrl: "https://csbc.bihar.gov.in/",
    dates: {
      notificationDate: { value: null, display: "Next General Constable cycle: Not Announced", status: "Not Announced" },
      applicationStart: { value: "2026-02-06", display: "06 Feb 2026 (Advt. 01/2026 Special Branch — Closed)", status: "Official" },
      applicationEnd: { value: "2026-03-05", display: "05 Mar 2026 (Advt. 01/2026 — Closed)", status: "Official" },
      examDate: { value: null, display: "Upcoming cycle exam date: Not Announced", status: "Not Announced" },
      ageCutoffDate: null
    },
    fees: [
      { category: "General / BC / EBC (Male, Bihar) & Other State", amount: "Not Announced for next cycle", note: "Verify exact fee in new CSBC advertisement PDF" },
      { category: "SC / ST / Female (Bihar Domicile)", amount: "Not Announced for next cycle", note: "Reduced fee historically applies to Bihar SC/ST/Female" }
    ],
    feeStatus: "Not Announced",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "Intermediate (10+2) passed from a recognized Board (Maulvi/Shastri equivalents accepted per Bihar rules). Note: Operator/Radio cadres may require Science.",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 18,
      maxAge: 25,
      ageRelaxation: {
        "UR": 0,
        "EWS": 0,
        "BC": 2,
        "EBC": 2,
        "OBC": 2,
        "SC": 5,
        "ST": 5
      },
      ageRelaxationNote: "Bihar Police Constable standard limits: UR Male 18–25; BC/EBC Male 18–27 (+2 yrs); BC/EBC Female 18–28 (+3 yrs); SC/ST 18–30 (+5 yrs).",
      domicile: "All India",
      domicileNote: "Open to Indian citizens; Bihar domicile required for BC/EBC/SC/ST reservation and fee/age relaxation.",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Any 12th stream for General Duty Constable.",
      additionalConditions: [
        "Physical Standard Test (PST) — minimum height & chest standards apply.",
        "Physical Efficiency Test (PET) — Running, Shot Put, and High Jump determine final merit."
      ]
    },
    pattern: {
      stages: "Written Exam (Qualifying 30% min) → Physical Efficiency & Standard Test (Merit)",
      totalMarks: "100 marks (100 Objective MCQs)",
      duration: "2 hours (120 minutes)",
      negativeMarking: "No negative marking (as per standard CSBC pattern)",
      mode: "Offline OMR Sheet (10th level standard)"
    },
    syllabus: [
      {
        subject: "Hindi & English",
        topics: ["व्याकरण, मुहावरे, पर्यायवाची, विलोम, संधि, समास", "Grammar, Comprehension, Synonyms & Antonyms", "Sentence Correction & Translation"]
      },
      {
        subject: "Mathematics (Class 10 Level)",
        topics: ["Number System & Algebra", "Percentage, Profit & Loss", "Ratio, Simple/Compound Interest", "Mensuration & Basic Statistics"]
      },
      {
        subject: "Social Studies (History, Geography, Civics, Economics)",
        topics: ["Ancient, Medieval & Modern Indian History", "Indian & World Geography", "Indian Constitution & Panchayati Raj", "Economic Development & Bihar History"]
      },
      {
        subject: "General Science (PCB Basic)",
        topics: ["Physics: Motion, Work, Energy, Light, Sound, Electricity", "Chemistry: Acids, Bases, Metals, Carbon Compounds", "Biology: Cells, Human Systems, Nutrition, Diseases, Ecology"]
      }
    ],
    pyq: {
      available: true,
      note: "Official syllabus PDFs are hosted on CSBC Syllabus page. Check csbc.bihar.gov.in for official notices.",
      url: "https://csbc.bihar.gov.in/Syllabus.htm"
    }
  },
  {
    id: "neet-ug-2027",
    name: "National Eligibility cum Entrance Test (NEET UG) 2027",
    shortName: "NEET (UG) 2027",
    authority: "National Testing Agency (NTA)",
    categories: ["Medical & Healthcare", "University Entrance", "College Admissions"],
    level: "National",
    type: "Entrance Exam",
    advtNo: "NEET (UG) 2027 (Upcoming Bulletin)",
    summary: "Single national entrance examination for admission to MBBS, BDS, BAMS, BHMS, BUMS, BSMS, and select B.Sc. Nursing / Veterinary courses in India.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://nta.gov.in/exams/neet/",
    applyUrl: "https://neet.nta.nic.in/",
    dates: {
      notificationDate: { value: null, display: "Feb 2027 (Expected)", status: "Tentative" },
      applicationStart: { value: null, display: "Feb – Mar 2027", status: "Tentative" },
      applicationEnd: { value: null, display: "Mar 2027", status: "Tentative" },
      examDate: { value: "2027-05-02", display: "First Sunday of May 2027 (02 May 2027)", status: "Tentative" },
      ageCutoffDate: "2027-12-31"
    },
    fees: [
      { category: "General (UR)", amount: "₹1,700", note: "Based on official 2026 bulletin — confirm on 2027 PDF" },
      { category: "General-EWS / OBC-NCL", amount: "₹1,600", note: "Central OBC-NCL list required" },
      { category: "SC / ST / PwBD / Third Gender", amount: "₹1,000", note: "Centres inside India" }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "12th Pass (or appearing) with Physics, Chemistry, Biology/Biotechnology and English as core subjects.",
      allowedStreams: ["PCB"],
      minAge: 17,
      maxAge: null,
      ageRelaxation: {},
      ageRelaxationNote: "No upper age limit (per NMC/NTA rules). Candidate must complete 17 years on or before 31 Dec 2027.",
      domicile: "All India",
      domicileNote: "15% All India Quota (AIQ) open nationwide; 85% State Quota requires respective state domicile (e.g., Bihar via BCECEB UGMAC).",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Physics, Chemistry, Biology/Biotechnology & English mandatory.",
      additionalConditions: [
        "Minimum PCB aggregate marks: 50% (UR), 40% (OBC-NCL/SC/ST), 45% (UR-PwBD).",
        "Confirm official 2027 Information Bulletin on neet.nta.nic.in once released."
      ]
    },
    pattern: {
      stages: "Single Offline Entrance Test (Pen & Paper OMR)",
      totalMarks: "720 marks (180 MCQs × 4 marks)",
      duration: "3 hours (180 minutes) — verify final 2027 bulletin",
      negativeMarking: "−1 mark per wrong answer (+4 / −1)",
      mode: "Offline Pen & Paper (13 languages incl. English & Hindi)"
    },
    syllabus: [
      {
        subject: "Physics (Class 11 & 12 NMC Syllabus)",
        topics: ["Physics & Measurement", "Kinematics & Laws of Motion", "Work, Energy, Power & Rotational Motion", "Gravitation & Properties of Solids/Liquids", "Thermodynamics & Kinetic Theory", "Oscillations & Waves", "Electrostatics & Current Electricity", "Magnetism, EMI & Alternating Current", "Optics, Dual Nature, Atoms & Nuclei", "Electronic Devices & Experimental Skills"]
      },
      {
        subject: "Chemistry (Physical, Inorganic & Organic)",
        topics: ["Atomic Structure & Chemical Bonding", "Thermodynamics, Equilibrium & Redox", "Solutions, Electrochemistry & Kinetics", "p-Block, d- & f-Block, Coordination Compounds", "Purification, Hydrocarbons & Halogen Compounds", "Alcohols, Phenols, Ethers, Aldehydes & Ketones", "Amines, Biomolecules & Principles Related to Practical Chemistry"]
      },
      {
        subject: "Biology (Botany & Zoology)",
        topics: ["Diversity in Living World & Structural Organisation", "Cell Structure & Function", "Plant Physiology & Human Physiology", "Reproduction & Genetics and Evolution", "Biology & Human Welfare", "Biotechnology & Its Applications", "Ecology & Environment"]
      }
    ],
    pyq: {
      available: true,
      note: "Official NEET (UG) previous papers and free mock tests are accessible via NTA's official portal.",
      url: "https://nta.gov.in/"
    }
  },
  {
    id: "cuet-ug-2027",
    name: "Common University Entrance Test (CUET UG) 2027",
    shortName: "CUET (UG) 2027",
    authority: "National Testing Agency (NTA)",
    categories: ["University Entrance", "College Admissions", "Competitive Exams"],
    level: "National",
    type: "Entrance Exam",
    advtNo: "CUET (UG) 2027",
    summary: "Centralized entrance exam for undergraduate admission (B.Sc., B.A., B.Com., B.Tech., Integrated degrees) to DU, BHU, JNU, Central University of South Bihar, and 250+ universities.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://nta.gov.in/exams/cuet/",
    applyUrl: "https://cuet.nta.nic.in/",
    dates: {
      notificationDate: { value: null, display: "Expected Soon (Dec 2026–Jan 2027)", status: "Tentative" },
      applicationStart: { value: null, display: "Jan 2027 (Expected)", status: "Tentative" },
      applicationEnd: { value: null, display: "Not Announced", status: "Not Announced" },
      examDate: { value: null, display: "May 2027 (Expected)", status: "Tentative" },
      ageCutoffDate: null
    },
    fees: [
      { category: "General (UR) — up to 3 subjects", amount: "₹1,000", note: "₹400 per additional subject (2026/27 portal ref.)" },
      { category: "OBC-NCL / EWS — up to 3 subjects", amount: "₹900", note: "₹375 per additional subject" },
      { category: "SC / ST / PwBD / Third Gender — up to 3 subjects", amount: "₹800", note: "₹350 per additional subject" }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "Class 12th passed or appearing from a recognized Board (individual universities set minimum marks & domain subject requirements).",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 0,
      maxAge: null,
      ageRelaxation: {},
      ageRelaxationNote: "No upper age limit set by NTA for appearing in CUET (UG). Check target university age rules if any.",
      domicile: "All India",
      domicileNote: "Open to students from all states.",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Choose domain subjects matching target university course (e.g., Biology, Chemistry, Physics for B.Sc. Life Sciences).",
      additionalConditions: [
        "Verify specific university-programme subject mapping on cuet.nta.nic.in before choosing test papers."
      ]
    },
    pattern: {
      stages: "Single Entrance Test (Language + Domain Subjects + General Aptitude Test)",
      totalMarks: "250 marks per paper (50 questions × 5 marks — confirm 2027 bulletin)",
      duration: "60 minutes per test paper",
      negativeMarking: "−1 mark per wrong answer (+5 / −1)",
      mode: "Computer Based Test (CBT) / Hybrid as notified"
    },
    syllabus: [
      {
        subject: "Languages (Section I)",
        topics: ["Reading Comprehension (Factual, Narrative, Literary)", "Verbal Ability & Rearranging Parts", "Synonyms, Antonyms & Vocabulary"]
      },
      {
        subject: "PCB Domain Subjects (Class 12 NCERT)",
        topics: ["Biology: Reproduction, Genetics, Biotechnology, Ecology, Human Welfare", "Chemistry: Solutions, Electrochemistry, Kinetics, d/f-Block, Organic Functional Groups, Biomolecules", "Physics: Electrostatics, Current, Magnetism, EMI/AC, Optics, Modern Physics, Semiconductors"]
      },
      {
        subject: "General Aptitude Test (Section III)",
        topics: ["General Knowledge & Current Affairs", "General Mental Ability & Numerical Ability", "Quantitative Reasoning (Grade 8 level)", "Logical & Analytical Reasoning"]
      }
    ],
    pyq: {
      available: true,
      note: "Official syllabus & practice portal hosted by NTA.",
      url: "https://nta.gov.in/"
    }
  },
  {
    id: "aiims-bsc-nursing-2027",
    name: "AIIMS B.Sc. (Hons.) Nursing Entrance Exam 2027",
    shortName: "AIIMS B.Sc. Nursing 2027",
    authority: "All India Institute of Medical Sciences (AIIMS), New Delhi",
    categories: ["Medical & Healthcare", "College Admissions", "University Entrance"],
    level: "National",
    type: "Entrance Exam",
    advtNo: "AIIMS UG Prospectus 2027 (Upcoming)",
    summary: "Admission to the 4-year B.Sc. (Hons.) Nursing degree programme across AIIMS New Delhi and AIIMS campuses nationwide (incl. AIIMS Patna).",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://aiimsexams.ac.in/",
    applyUrl: "https://aiimsexams.ac.in/otr",
    dates: {
      notificationDate: { value: null, display: "Not Announced (Check aiimsexams.ac.in)", status: "Not Announced" },
      applicationStart: { value: null, display: "Not Announced (Typically Apr)", status: "Not Announced" },
      applicationEnd: { value: null, display: "Not Announced", status: "Not Announced" },
      examDate: { value: null, display: "Not Announced (Typically Jun)", status: "Not Announced" },
      ageCutoffDate: "2027-12-31"
    },
    fees: [
      { category: "General / OBC-NCL / EWS", amount: "₹1,500", note: "Expected based on 2026 prospectus — confirm on 2027 PDF" },
      { category: "SC / ST / PwBD (OPH)", amount: "₹1,200", note: "Expected based on 2026 prospectus" }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "12th Pass with Physics, Chemistry, Biology & English (min 55% aggregate for Gen/OBC/EWS; 50% for SC/ST).",
      allowedStreams: ["PCB"],
      minAge: 17,
      maxAge: null,
      ageRelaxation: {},
      ageRelaxationNote: "Minimum age 17 years as on 31 Dec 2027. No upper age limit notified in recent prospectuses.",
      domicile: "All India",
      domicileNote: "Open to Indian citizens nationwide.",
      genderAllowed: "Female",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Physics, Chemistry, Biology & English mandatory.",
      additionalConditions: [
        "Open ONLY to Female candidates per AIIMS B.Sc. (Hons.) Nursing prospectus.",
        "Minimum 55% aggregate in PCB+E (50% for SC/ST)."
      ]
    },
    pattern: {
      stages: "Single Computer Based Entrance Exam → Online Seat Allocation",
      totalMarks: "100 marks (100 MCQs: Phy 30, Chem 30, Bio 30, GK 10)",
      duration: "2 hours (120 minutes)",
      negativeMarking: "−1/3 mark per wrong answer (+1 / −0.33)",
      mode: "Computer Based Test (CBT)"
    },
    syllabus: [
      {
        subject: "Physics",
        topics: ["Electrostatics & Current Electricity", "Magnetic Effects & EMI/AC", "Optics & Wave Optics", "Dual Nature, Atoms & Nuclei", "Electronic Devices & Communication"]
      },
      {
        subject: "Chemistry",
        topics: ["Solid State, Solutions, Electrochemistry", "Chemical Kinetics & Surface Chemistry", "p, d & f Block Elements & Coordination Compounds", "Haloalkanes, Alcohols, Aldehydes, Amines, Biomolecules"]
      },
      {
        subject: "Biology",
        topics: ["Cell Theory & Structural Organization", "Mendelian Inheritance & Molecular Genetics", "Human & Plant Physiology", "Biotechnology & Ecology"]
      },
      {
        subject: "General Knowledge",
        topics: ["Current Affairs & Healthcare News", "Indian History, Geography & Culture", "General Science & Policy"]
      }
    ],
    pyq: {
      available: false,
      note: "AIIMS does not release official B.Sc. Nursing question paper PDFs publicly.",
      url: "https://aiimsexams.ac.in/"
    }
  },
  {
    id: "aiims-bsc-paramedical-2027",
    name: "AIIMS B.Sc. Paramedical Entrance Exam 2027",
    shortName: "AIIMS Paramedical 2027",
    authority: "All India Institute of Medical Sciences (AIIMS), New Delhi",
    categories: ["Medical & Healthcare", "College Admissions", "University Entrance"],
    level: "National",
    type: "Entrance Exam",
    advtNo: "AIIMS Paramedical 2027 (Upcoming)",
    summary: "Admission to Bachelor of Optometry, Medical Radiology & Imaging Technology (MTR), Operation Theatre Technology, and allied healthcare degrees at AIIMS.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://aiimsexams.ac.in/",
    applyUrl: "https://aiimsexams.ac.in/otr",
    dates: {
      notificationDate: { value: null, display: "Not Announced", status: "Not Announced" },
      applicationStart: { value: null, display: "Not Announced", status: "Not Announced" },
      applicationEnd: { value: null, display: "Not Announced", status: "Not Announced" },
      examDate: { value: null, display: "Not Announced (Typically Jun–Jul)", status: "Not Announced" },
      ageCutoffDate: "2027-12-31"
    },
    fees: [
      { category: "General / OBC-NCL / EWS", amount: "₹1,500", note: "Based on previous cycle prospectus — confirm on 2027 PDF" },
      { category: "SC / ST / PwBD", amount: "₹1,200", note: "Based on previous cycle prospectus" }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "12th Pass with Physics, Chemistry, English and Biology/Mathematics (min 50% aggregate for Gen/OBC/EWS; 45% for SC/ST).",
      allowedStreams: ["PCB", "PCM"],
      minAge: 17,
      maxAge: null,
      ageRelaxation: {},
      ageRelaxationNote: "Minimum age 17 years by 31 Dec 2027. No upper age limit.",
      domicile: "All India",
      domicileNote: "Open to Indian citizens (both male and female).",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Physics, Chemistry, Biology (or Mathematics) & English.",
      additionalConditions: [
        "Verify course-specific subject requirements (e.g., B.Sc. Medical Lab Tech requires Biology)."
      ]
    },
    pattern: {
      stages: "Single CBT Entrance Examination → Counselling",
      totalMarks: "90 marks (90 MCQs: Phy 30, Chem 30, Bio OR Math 30)",
      duration: "90 minutes",
      negativeMarking: "−1/3 mark per wrong answer",
      mode: "Computer Based Test (CBT)"
    },
    syllabus: [
      {
        subject: "Physics",
        topics: ["Class 11 & 12 CBSE/NCERT Physics (Optics, Electricity, Magnetism, Modern Physics, Electronics)"]
      },
      {
        subject: "Chemistry",
        topics: ["Class 11 & 12 Physical, Inorganic & Organic Chemistry"]
      },
      {
        subject: "Biology (Option for PCB)",
        topics: ["Cell Biology, Genetics, Physiology, Biotechnology, Microbiology Basics, Ecology"]
      }
    ],
    pyq: {
      available: false,
      note: "Official question papers are not publicly archived by AIIMS.",
      url: "https://aiimsexams.ac.in/"
    }
  },
  {
    id: "bcece-2027",
    name: "BCECE 2027 (Pharmacy, Agriculture & Medical Allied)",
    shortName: "BCECE 2027 (PCB)",
    authority: "Bihar Combined Entrance Competitive Examination Board (BCECEB)",
    categories: ["Bihar Govt", "Medical & Healthcare", "College Admissions", "University Entrance"],
    level: "State (Bihar)",
    type: "Entrance Exam",
    advtNo: "BCECE 2027 (Upcoming)",
    summary: "Bihar state entrance exam for B.Pharm., B.Sc. Agriculture, Horticulture, Forestry, Fisheries, and B.Sc. Nursing/Paramedical seats in Bihar Govt colleges.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://bceceboard.bihar.gov.in/",
    applyUrl: "https://bceceboard.bihar.gov.in/BCECEIndex.php",
    dates: {
      notificationDate: { value: null, display: "Not Announced (Typically Apr)", status: "Not Announced" },
      applicationStart: { value: null, display: "Not Announced", status: "Not Announced" },
      applicationEnd: { value: null, display: "Not Announced", status: "Not Announced" },
      examDate: { value: null, display: "Not Announced (Typically Jun–Jul)", status: "Not Announced" },
      ageCutoffDate: "2027-12-31"
    },
    fees: [
      { category: "UR / BC / EBC (PCB — 3 subjects)", amount: "₹1,000", note: "Previous prospectus ref. — verify on 2027 prospectus" },
      { category: "SC / ST / DQ (PCB — 3 subjects)", amount: "₹500", note: "Previous prospectus ref. (BC/EBC pay ₹1,000; ₹1,100 for PCMB)" }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "12th Pass (or appearing) with PCB/PCMB (min 45% aggregate for Pharmacy/Agriculture; 40% for reserved categories).",
      allowedStreams: ["PCB", "PCM"],
      minAge: 17,
      maxAge: null,
      ageRelaxation: {},
      ageRelaxationNote: "Min age 17 years for Nursing/Paramedical/Pharmacy; 16 years for Agriculture (check course-wise table in official prospectus). No upper age limit for most courses.",
      domicile: "Bihar",
      domicileNote: "Permanent residence/domicile of Bihar required (or parents employed by Bihar Govt / posted in Bihar).",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Physics, Chemistry & Biology (PCB) for Medical/Pharmacy/Nursing/Agriculture courses.",
      additionalConditions: [
        "Bihar BC/EBC/SC/ST caste certificate required to claim state reservation in counselling."
      ]
    },
    pattern: {
      stages: "Single Entrance Test (Separate subject papers) → BCECEB Online Counselling",
      totalMarks: "1,200 marks for PCB group (3 papers × 100 Qs × 4 marks)",
      duration: "90 minutes per subject paper",
      negativeMarking: "−1 mark per wrong answer (+4 / −1)",
      mode: "Offline OMR Sheet (Bilingual: English & Hindi)"
    },
    syllabus: [
      {
        subject: "Physics",
        topics: ["Physical World & Kinematics", "Laws of Motion, Work, Energy & Power", "Thermodynamics & Oscillations", "Electrostatics, Current & Magnetism", "Optics, Dual Nature & Semiconductor Electronics"]
      },
      {
        subject: "Chemistry",
        topics: ["Basic Concepts & Atomic Structure", "Chemical Bonding & Thermodynamics", "Equilibrium, Redox & Electrochemistry", "p/d/f Block & Coordination Compounds", "Hydrocarbons, Organic Functional Groups & Biomolecules"]
      },
      {
        subject: "Biology",
        topics: ["Diversity of Living Organisms", "Structural Organisation & Cell Structure", "Plant & Human Physiology", "Reproduction, Genetics & Evolution", "Biotechnology, Human Welfare & Ecology"]
      }
    ],
    pyq: {
      available: true,
      note: "Official syllabus page available on BCECEB website.",
      url: "https://bceceboard.bihar.gov.in/BCECEexSyllabus.php"
    }
  },
  {
    id: "dcece-pm-2027",
    name: "Bihar DCECE Paramedical (PM) 2027",
    shortName: "Bihar Paramedical (PM)",
    authority: "BCECEB, Patna (Bihar)",
    categories: ["Bihar Govt", "Medical & Healthcare", "College Admissions"],
    level: "State (Bihar)",
    type: "Entrance Exam",
    advtNo: "DCECE [PM] 2027 (Upcoming)",
    summary: "State entrance exam for Diploma in Pharmacy, GNM Nursing, ANM, DMLT, Radiology, OT Assistant, and Physiotherapy in Bihar Govt Paramedical institutes.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://bceceboard.bihar.gov.in/DCECEIndex.php",
    applyUrl: "https://bceceboard.bihar.gov.in/DCECEIndex.php",
    dates: {
      notificationDate: { value: null, display: "Not Announced", status: "Not Announced" },
      applicationStart: { value: null, display: "Not Announced (Typically Apr)", status: "Not Announced" },
      applicationEnd: { value: null, display: "Not Announced", status: "Not Announced" },
      examDate: { value: null, display: "Not Announced (Typically Jun)", status: "Not Announced" },
      ageCutoffDate: "2027-12-31"
    },
    fees: [
      { category: "UR / BC / EBC (1 Course Group)", amount: "₹750", note: "Previous cycle ref. — confirm on 2027 prospectus" },
      { category: "SC / ST / DQ (1 Course Group)", amount: "₹480", note: "Previous cycle ref." }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "12th Pass with Physics, Chemistry, Biology (and English for GNM/ANM) for Diploma in Pharmacy & Paramedical courses.",
      allowedStreams: ["PCB", "PCM"],
      minAge: 17,
      maxAge: 32,
      ageRelaxation: {
        "UR": 0,
        "BC": 3,
        "EBC": 3,
        "SC": 5,
        "ST": 5
      },
      ageRelaxationNote: "For GNM/ANM/Paramedical upper age is generally 32–35 years depending on course (check prospectus). Pharmacy has no upper age limit.",
      domicile: "Bihar",
      domicileNote: "Bihar domicile required per BCECEB prospectus.",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "PCB (GNM open only to female candidates; DMLT/D.Pharm/OT/Optometry open to all genders).",
      additionalConditions: [
        "Note: Within DCECE[PM], GNM/ANM seats are reserved for female candidates; D.Pharm, DMLT, Radiology & OT are open to all."
      ]
    },
    pattern: {
      stages: "Single Offline OMR Exam → BCECEB Counselling",
      totalMarks: "450 marks (90 MCQs × 5 marks)",
      duration: "2 hours 15 minutes",
      negativeMarking: "No negative marking",
      mode: "Offline OMR Sheet"
    },
    syllabus: [
      {
        subject: "General Science (25 Qs)",
        topics: ["Intermediate/Matric Physics, Chemistry & Biology essentials"]
      },
      {
        subject: "Numerical Ability (15 Qs)",
        topics: ["Arithmetic, Percentages, Ratio, Simple/Compound Interest, Time & Work"]
      },
      {
        subject: "Hindi (15 Qs) & English (15 Qs)",
        topics: ["Grammar, Vocabulary, Comprehension, Translation"]
      },
      {
        subject: "General Knowledge (20 Qs)",
        topics: ["Indian History, Geography, Civics, Bihar GK, Current Affairs"]
      }
    ],
    pyq: {
      available: false,
      note: "Official PYQs are not hosted on bceceboard.bihar.gov.in.",
      url: "https://bceceboard.bihar.gov.in/DCECEIndex.php"
    }
  },
  {
    id: "ssc-gd-2027",
    name: "SSC Constable (GD) in CAPFs, SSF & Assam Rifles",
    shortName: "SSC GD Constable",
    authority: "Staff Selection Commission (SSC)",
    categories: ["Central Govt", "SSC", "Police", "Defence", "Competitive Exams"],
    level: "National",
    type: "Government Job",
    advtNo: "Constable (GD) 2026-27 Cycle",
    summary: "Recruitment of Constables (General Duty) in BSF, CISF, CRPF, SSB, ITBP, SSF, and Rifleman (GD) in Assam Rifles.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://ssc.gov.in/",
    applyUrl: "https://ssc.gov.in/",
    dates: {
      notificationDate: { value: null, display: "Not Announced (Watch SSC Calendar)", status: "Not Announced" },
      applicationStart: { value: null, display: "Not Announced", status: "Not Announced" },
      applicationEnd: { value: null, display: "Not Announced", status: "Not Announced" },
      examDate: { value: null, display: "Not Announced (Tentative Q1 2027)", status: "Tentative" },
      ageCutoffDate: "2027-01-01"
    },
    fees: [
      { category: "General / OBC / EWS (Male)", amount: "₹100", note: "Standard SSC fee — verify on official notice" },
      { category: "Women / SC / ST / Ex-Servicemen", amount: "₹0 (Exempted)", note: "Exempted" }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "10th",
      qualificationLabel: "Matriculation / 10th Class pass from a recognized Board (12th pass candidates are fully eligible).",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 18,
      maxAge: 23,
      ageRelaxation: {
        "UR": 0,
        "EWS": 0,
        "OBC": 3,
        "BC": 3,
        "EBC": 3,
        "SC": 5,
        "ST": 5
      },
      ageRelaxationNote: "OBC-NCL (Central list): +3 yrs (up to 26 yrs); SC/ST: +5 yrs (up to 28 yrs). Crucial date per notification.",
      domicile: "All India",
      domicileNote: "All-India recruitment with State/UT-wise vacancy quotas (Domicile Certificate/PRC of Bihar required to claim Bihar vacancies).",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Any stream (10th pass minimum).",
      additionalConditions: [
        "Physical Standard Test (PST) — Height & Chest norms apply.",
        "Physical Efficiency Test (PET) — 5 km / 1.6 km running test + Detailed Medical Exam."
      ]
    },
    pattern: {
      stages: "CBT → PET / PST → Detailed Medical Exam & Document Verification",
      totalMarks: "160 marks (80 Qs × 2 marks)",
      duration: "60 minutes",
      negativeMarking: "0.25 mark per wrong answer (verify in new notification)",
      mode: "Computer Based Test (English, Hindi & 13 regional languages)"
    },
    syllabus: [
      {
        subject: "General Intelligence & Reasoning",
        topics: ["Analogies & Similarities", "Spatial Visualization & Orientation", "Visual Memory & Discrimination", "Arithmetical Reasoning & Figure Classification", "Coding-Decoding & Non-Verbal Series"]
      },
      {
        subject: "General Knowledge & Awareness",
        topics: ["India & Neighbouring Countries", "Sports, History, Culture & Geography", "Economic Scene & General Polity", "Indian Constitution & Scientific Research"]
      },
      {
        subject: "Elementary Mathematics",
        topics: ["Number Systems & Whole Numbers", "Decimals, Fractions & Percentages", "Ratio & Proportion, Averages", "Interest, Profit & Loss, Discount", "Mensuration, Time & Distance, Time & Work"]
      },
      {
        subject: "English / Hindi (Candidate Choice)",
        topics: ["Error Spotting & Sentence Improvement", "Fill in the Blanks & Vocabulary", "Reading Comprehension / गद्यांश", "विलोम, पर्यायवाची, मुहावरे, वर्तनी"]
      }
    ],
    pyq: {
      available: true,
      note: "Answer keys published post-exam on ssc.gov.in.",
      url: "https://ssc.gov.in/"
    }
  },
  {
    id: "ssc-mts-2026",
    name: "SSC Multi-Tasking (Non-Technical) Staff & Havaldar",
    shortName: "SSC MTS & Havaldar",
    authority: "Staff Selection Commission (SSC)",
    categories: ["Central Govt", "SSC", "Competitive Exams"],
    level: "National",
    type: "Government Job",
    advtNo: "MTS & Havaldar (CBIC/CBN)",
    summary: "Group C Non-Gazetted ministerial posts across Central Government offices plus Havaldar posts in CBIC & CBN.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://ssc.gov.in/",
    applyUrl: "https://ssc.gov.in/",
    dates: {
      notificationDate: { value: null, display: "Not Announced (Check SSC Calendar)", status: "Not Announced" },
      applicationStart: { value: null, display: "Not Announced", status: "Not Announced" },
      applicationEnd: { value: null, display: "Not Announced", status: "Not Announced" },
      examDate: { value: null, display: "Not Announced", status: "Not Announced" },
      ageCutoffDate: null
    },
    fees: [
      { category: "General / OBC / EWS (Male)", amount: "₹100", note: "Standard SSC fee — confirm on official notice" },
      { category: "Women / SC / ST / PwBD / Ex-SM", amount: "₹0 (Exempted)", note: "Exempted" }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "10th",
      qualificationLabel: "Matriculation / 10th Pass from a recognized Board (12th Pass candidates eligible).",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 18,
      maxAge: 25,
      ageRelaxation: {
        "UR": 0,
        "EWS": 0,
        "OBC": 3,
        "BC": 3,
        "EBC": 3,
        "SC": 5,
        "ST": 5
      },
      ageRelaxationNote: "18–25 yrs for MTS & CBN Havaldar; 18–27 yrs for CBIC Havaldar & select MTS posts. OBC-NCL: +3 yrs; SC/ST: +5 yrs.",
      domicile: "All India",
      domicileNote: "Open to Indian nationals across all states.",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Any stream (10th pass minimum).",
      additionalConditions: [
        "PET/PST (walking test + height/chest) required only for Havaldar posts."
      ]
    },
    pattern: {
      stages: "CBT (Session-I Qualifying + Session-II Merit) → PET/PST (Havaldar only)",
      totalMarks: "Session-I: 120 marks (40 Qs); Session-II: 150 marks (50 Qs)",
      duration: "45 minutes each session (90 mins total)",
      negativeMarking: "No negative marking in Session-I; −1 mark per wrong answer in Session-II",
      mode: "Computer Based Test (CBT)"
    },
    syllabus: [
      {
        subject: "Numerical & Mathematical Ability (Session-I)",
        topics: ["Integers, Whole Numbers, LCM/HCF", "Decimals, Fractions & BODMAS", "Percentages, Ratio & Proportion", "Work & Time, Distance & Speed", "Area, Perimeter & Basic Statistics"]
      },
      {
        subject: "Reasoning Ability & Problem Solving (Session-I)",
        topics: ["Alpha-Numeric Series", "Coding-Decoding & Analogy", "Syllogism & Jumbling", "Data Interpretation & Similarities"]
      },
      {
        subject: "General Awareness (Session-II)",
        topics: ["History, Geography, Art & Culture", "Civics, Economics & Environment", "General Science (up to Class 10)", "Current Affairs"]
      },
      {
        subject: "English Language & Comprehension (Session-II)",
        topics: ["Vocabulary & Grammar", "Sentence Structure & Synonyms/Antonyms", "Comprehension Passage"]
      }
    ],
    pyq: {
      available: true,
      note: "Final answer keys uploaded post-exam on ssc.gov.in.",
      url: "https://ssc.gov.in/"
    }
  },
  {
    id: "army-agniveer-na",
    name: "Indian Army Agniveer / Soldier Nursing Assistant (NA)",
    shortName: "Army Nursing Assistant (PCB)",
    authority: "Indian Army (Join Indian Army)",
    categories: ["Defence", "Medical & Healthcare", "Central Govt"],
    level: "National",
    type: "Government Job",
    advtNo: "ARO Rally Notification (Check Bihar AROs)",
    summary: "Permanent Soldier Technical (Nursing Assistant / NA Veterinary) entry specially suited for 12th PCB candidates.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://joinindianarmy.nic.in/",
    applyUrl: "https://joinindianarmy.nic.in/",
    dates: {
      notificationDate: { value: null, display: "Varies by ARO (Danapur, Gaya, Muzaffarpur, Katihar)", status: "Not Announced" },
      applicationStart: { value: null, display: "Not Announced", status: "Not Announced" },
      applicationEnd: { value: null, display: "Not Announced", status: "Not Announced" },
      examDate: { value: null, display: "Not Announced (CEE + Rally)", status: "Not Announced" },
      ageCutoffDate: null
    },
    fees: [
      { category: "All Categories", amount: "₹250", note: "Previous cycle online CEE fee ref. — verify in ARO notice" }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "12th Pass in Science with Physics, Chemistry, Biology & English (min 50% aggregate, min 40% in each subject).",
      allowedStreams: ["PCB"],
      minAge: 17.5,
      maxAge: 23,
      ageRelaxation: {},
      ageRelaxationNote: "Soldier Technical Nursing Assistant: 17½ to 23 years (no OBC/SC/ST upper age relaxation in Army entries).",
      domicile: "All India",
      domicileNote: "District-wise Army Recruiting Offices (Bihar candidates apply under Danapur, Gaya, Muzaffarpur, or Katihar ARO).",
      genderAllowed: "Male",
      requiresUnmarried: true,
      requiresGraduation: false,
      subjectsRequired: "Physics, Chemistry, Biology & English (min 50% overall, 40% each subject).",
      additionalConditions: [
        "Open ONLY to unmarried Male candidates meeting Indian Army medical & physical standards.",
        "Confirm exact birth-date bracket in the active ARO notification."
      ]
    },
    pattern: {
      stages: "Online Common Entrance Exam (CEE) → Physical Fitness & Measurement Test → Medical Exam",
      totalMarks: "200 marks (50 MCQs × 4 marks)",
      duration: "60 minutes",
      negativeMarking: "−1 mark per wrong answer (+4 / −1)",
      mode: "Online Computer Based Test (CEE)"
    },
    syllabus: [
      {
        subject: "General Knowledge (10 Qs) & Maths (5 Qs)",
        topics: ["Indian History, Geography, Awards & Current Affairs", "Basic Arithmetic, Algebra, Geometry, Trigonometry"]
      },
      {
        subject: "Physics (5 Qs)",
        topics: ["Physical Properties, Motion, Work & Energy, Optics, Electricity"]
      },
      {
        subject: "Chemistry (15 Qs)",
        topics: ["Atomic Structure, Elements, Acids-Bases, Carbon & Organic Compounds, Solutions"]
      },
      {
        subject: "Biology (15 Qs)",
        topics: ["Human Body & Organ Systems, Nutrition, Diseases, Plant & Animal Biology, Genetics Basics"]
      }
    ],
    pyq: {
      available: false,
      note: "Official CEE practice links appear on joinindianarmy.nic.in before exams.",
      url: "https://joinindianarmy.nic.in/"
    }
  },
  {
    id: "upsssc-pet-2026",
    name: "UPSSSC Preliminary Eligibility Test (PET) — Other State",
    shortName: "UPSSSC PET (UP)",
    authority: "Uttar Pradesh Subordinate Services Selection Commission (UPSSSC)",
    categories: ["Other State Govt", "Competitive Exams"],
    level: "State (Uttar Pradesh)",
    type: "Government Job",
    advtNo: "Advt. No. 16-Exam/2026",
    summary: "Qualifying eligibility test required for Group C vacancies in Uttar Pradesh Government (Lekhpal, Junior Assistant, VDO, etc.).",
    verificationLabel: "Official Notice",
    lastVerified: "2026-12-31",
    sourceUrl: "https://upsssc.gov.in/",
    applyUrl: "https://upsssc.gov.in/",
    dates: {
      notificationDate: { value: null, display: "PET 2026 Result declared (31 Dec 2026)", status: "Official" },
      applicationStart: { value: null, display: "Closed (2027 cycle Not Announced)", status: "Not Announced" },
      applicationEnd: { value: "2026-09-07", display: "07 Sep 2026 (Fee payment last date — Closed)", status: "Official" },
      examDate: { value: null, display: "2027 Cycle: Not Announced", status: "Not Announced" },
      ageCutoffDate: null
    },
    fees: [
      { category: "General / OBC / Other State", amount: "₹185", note: "Standard UPSSSC PET online fee ref." },
      { category: "SC / ST (UP Domicile)", amount: "₹95", note: "PwBD: ₹25" }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "10th",
      qualificationLabel: "High School (10th) pass or equivalent (higher qualifications such as 12th/Graduation allowed).",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 18,
      maxAge: 40,
      ageRelaxation: {
        "UR": 0,
        "EWS": 0,
        "OBC": 0,
        "BC": 0,
        "EBC": 0,
        "SC": 0,
        "ST": 0
      },
      ageRelaxationNote: "UP domicile reserved categories get +5 yrs. Candidates from other states (incl. Bihar) can apply as General (UR) with no UP state age relaxation.",
      domicile: "All India",
      domicileNote: "Non-UP candidates (including Bihar) are eligible to apply under Unreserved (General) category only.",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: false,
      subjectsRequired: "Any stream.",
      additionalConditions: [
        "No UP reservation/category fee concession for Bihar domicile candidates.",
        "PET score is valid for subsequent Group C Mains notifications."
      ]
    },
    pattern: {
      stages: "Single Written Qualifying Test (Valid for Group C Mains)",
      totalMarks: "100 marks (100 MCQs)",
      duration: "2 hours (120 minutes)",
      negativeMarking: "−0.25 mark per wrong answer",
      mode: "Offline OMR Sheet"
    },
    syllabus: [
      {
        subject: "Indian History, National Movement & Polity",
        topics: ["Indus Valley, Vedic, Maurya, Gupta, Mughal, British Raj", "Indian National Movement", "Constitution, Fundamental Rights, Directive Principles, Judiciary"]
      },
      {
        subject: "Geography, Economy & Current Affairs",
        topics: ["Rivers, Mountains, Climate, Time Zones", "Five-Year Plans, Banking, GST, Economic Reforms", "National & International Current Affairs & General Awareness"]
      },
      {
        subject: "General Science, Maths, Reasoning & Hindi/English",
        topics: ["Elementary Physics, Chemistry & Biology", "Whole Numbers, Percentages, Squares, Averages", "Graph & Table Interpretation (20 marks)", "Logic & Reasoning, Hindi Comprehension & English Grammar"]
      }
    ],
    pyq: {
      available: false,
      note: "Check upsssc.gov.in notices for released answer keys.",
      url: "https://upsssc.gov.in/"
    }
  },
  {
    id: "upsc-nda-1-2027",
    name: "UPSC NDA & NA Examination (I), 2027",
    shortName: "UPSC NDA (I) 2027",
    authority: "Union Public Service Commission (UPSC)",
    categories: ["Central Govt", "Defence", "Competitive Exams"],
    level: "National",
    type: "Government Job",
    advtNo: "Examination Notice No. 03/2027",
    summary: "Officer-entry commission exam for Army, Navy, and Air Force wings of the National Defence Academy and Indian Naval Academy.",
    verificationLabel: "Official Notice",
    lastVerified: "2026-12-31",
    sourceUrl: "https://www.upsc.gov.in/active-examinations/national-defence-academy-and-naval-academy-examination-i-2027/",
    applyUrl: "https://www.upsc.gov.in/active-examinations/national-defence-academy-and-naval-academy-examination-i-2027/",
    dates: {
      notificationDate: { value: "2026-12-02", display: "02 Dec 2026", status: "Official" },
      applicationStart: { value: "2026-12-02", display: "02 Dec 2026", status: "Official" },
      applicationEnd: { value: "2026-12-22", display: "22 Dec 2026 (Extended to 24 Dec — Closed)", status: "Official" },
      examDate: { value: "2027-04-11", display: "11 Apr 2027", status: "Official" },
      ageCutoffDate: "2027-01-01"
    },
    fees: [
      { category: "General / OBC / EWS (Male)", amount: "₹100", note: "Payable online" },
      { category: "SC / ST / Female / Wards of JCOs/NCOs/ORs", amount: "₹0 (Exempted)", note: "Exempted" }
    ],
    feeStatus: "Official",
    eligibility: {
      minQualification: "12th",
      qualificationLabel: "12th Pass (or appearing): Any stream for Army Wing; Physics, Chemistry & Mathematics mandatory for Air Force & Naval Wings.",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 16.5,
      maxAge: 19.5,
      ageRelaxation: {},
      ageRelaxationNote: "Strict birth-date window for NDA (I) 2027: Born between 02 Jul 2008 and 01 Jul 2011. NO age relaxation for OBC/BC/SC/ST.",
      domicile: "All India",
      domicileNote: "Open to eligible Indian citizens.",
      genderAllowed: "All",
      requiresUnmarried: true,
      requiresGraduation: false,
      subjectsRequired: "Any stream for Army Wing; PCM mandatory for Air Force/Navy.",
      additionalConditions: [
        "Only unmarried male and female candidates are eligible."
      ]
    },
    pattern: {
      stages: "Written Examination (900 marks) → SSB Interview (900 marks) → Medical",
      totalMarks: "900 marks written (Mathematics 300 + GAT 600)",
      duration: "5 hours total (2.5 hrs Maths + 2.5 hrs GAT)",
      negativeMarking: "1/3rd of marks assigned to each question",
      mode: "Offline OMR Pen & Paper"
    },
    syllabus: [
      {
        subject: "Mathematics (Paper I)",
        topics: ["Algebra, Matrices & Determinants", "Trigonometry & Analytical Geometry", "Differential & Integral Calculus", "Vector Algebra, Statistics & Probability"]
      },
      {
        subject: "General Ability Test (Paper II)",
        topics: ["Part A: English (200 marks)", "Part B: Physics, Chemistry, General Science, History, Geography & Current Events (400 marks)"]
      }
    ],
    pyq: {
      available: true,
      note: "Official previous year question papers archive available on upsc.gov.in.",
      url: "https://www.upsc.gov.in/"
    }
  },
  {
    id: "ssc-cgl-2026",
    name: "SSC Combined Graduate Level (CGL) Examination",
    shortName: "SSC CGL (Graduate)",
    authority: "Staff Selection Commission (SSC)",
    categories: ["Central Govt", "SSC", "Competitive Exams"],
    level: "National",
    type: "Government Job",
    advtNo: "SSC CGL 2026 (Next cycle: 2027 expected Mar–Apr)",
    summary: "Premier Group B & Group C recruitment (Inspector, ASO, Auditor, Tax Assistant) requiring a Bachelor's Degree.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://ssc.gov.in/",
    applyUrl: "https://ssc.gov.in/",
    dates: {
      notificationDate: { value: null, display: "2027 cycle: Expected Mar–Apr 2027", status: "Tentative" },
      applicationStart: { value: null, display: "Not Announced", status: "Not Announced" },
      applicationEnd: { value: null, display: "Not Announced", status: "Not Announced" },
      examDate: { value: null, display: "2026 Tier-II: Check ssc.gov.in", status: "Not Announced" },
      ageCutoffDate: null
    },
    fees: [
      { category: "General / OBC / EWS (Male)", amount: "₹100", note: "Standard SSC fee" },
      { category: "Women / SC / ST / PwBD / Ex-SM", amount: "₹0 (Exempted)", note: "Exempted" }
    ],
    feeStatus: "Official",
    eligibility: {
      minQualification: "Graduation",
      qualificationLabel: "Bachelor's Degree in any discipline from a recognized University.",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 18,
      maxAge: 32,
      ageRelaxation: {
        "UR": 0,
        "EWS": 0,
        "OBC": 3,
        "BC": 3,
        "EBC": 3,
        "SC": 5,
        "ST": 5
      },
      ageRelaxationNote: "Post-wise age limits: 18–27, 20–30, or 18–32 yrs. OBC-NCL: +3 yrs; SC/ST: +5 yrs.",
      domicile: "All India",
      domicileNote: "Open nationwide.",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: true,
      subjectsRequired: "Graduation in any discipline (specific posts require Stats/Eco/Maths).",
      additionalConditions: [
        "Final-year graduation students may apply only if they pass before the crucial date in the notification."
      ]
    },
    pattern: {
      stages: "Tier-I (Qualifying CBT) → Tier-II (Merit CBT + Typing/DEST)",
      totalMarks: "200 marks (Tier-I); 390 marks Paper-I merit (Tier-II)",
      duration: "60 minutes (Tier-I)",
      negativeMarking: "−0.50 in Tier-I; −1 in Tier-II Section-I & II",
      mode: "Computer Based Test (CBT)"
    },
    syllabus: [
      {
        subject: "General Intelligence, Reasoning & Awareness",
        topics: ["Verbal & Non-Verbal Reasoning", "Indian History, Geography, Polity, Economy, Science & Current Affairs"]
      },
      {
        subject: "Quantitative Aptitude & English",
        topics: ["Arithmetic, Algebra, Geometry, Trigonometry, Mensuration & DI", "Reading Comprehension, Grammar, Vocabulary & Error Spotting"]
      }
    ],
    pyq: {
      available: true,
      note: "Final answer keys hosted on ssc.gov.in after exam cycles.",
      url: "https://ssc.gov.in/"
    }
  },
  {
    id: "rrb-ntpc-grad-2026",
    name: "RRB NTPC Graduate Level (CEN 06/2026)",
    shortName: "RRB NTPC (Graduate)",
    authority: "Railway Recruitment Boards (RRBs)",
    categories: ["Central Govt", "Railway", "Competitive Exams"],
    level: "National",
    type: "Government Job",
    advtNo: "CEN 06/2026",
    summary: "Station Master, Goods Train Manager, Chief Commercial cum Ticket Supervisor, and Junior Account Assistant posts requiring Graduation.",
    verificationLabel: "Official Notice",
    lastVerified: "2026-12-31",
    sourceUrl: "https://www.rrbapply.gov.in/",
    applyUrl: "https://www.rrbapply.gov.in/",
    dates: {
      notificationDate: { value: null, display: "Notified (CEN 06/2026)", status: "Official" },
      applicationStart: { value: null, display: "Closed", status: "Official" },
      applicationEnd: { value: null, display: "Closed", status: "Official" },
      examDate: { value: "2026-12-31", display: "23 Dec – 31 Dec 2026 (CBT-1)", status: "Official" },
      ageCutoffDate: "2027-01-01"
    },
    fees: [
      { category: "General / OBC / EWS (Male)", amount: "₹500", note: "₹400 refunded after appearing in CBT-1" },
      { category: "SC / ST / PwBD / Female / EBC / Minority", amount: "₹250", note: "Full refund after CBT-1" }
    ],
    feeStatus: "Official",
    eligibility: {
      minQualification: "Graduation",
      qualificationLabel: "Degree from a recognized University or its equivalent.",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 18,
      maxAge: 33,
      ageRelaxation: {
        "UR": 0,
        "EWS": 0,
        "OBC": 3,
        "BC": 3,
        "EBC": 3,
        "SC": 5,
        "ST": 5
      },
      ageRelaxationNote: "OBC-NCL (Central list): +3 yrs; SC/ST: +5 yrs. Age reckoned as on 01 Jan 2027.",
      domicile: "All India",
      domicileNote: "Open nationwide.",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: true,
      subjectsRequired: "Bachelor's degree in any stream.",
      additionalConditions: [
        "CBAT (Aptitude Test) required for Station Master; Typing test for typist posts."
      ]
    },
    pattern: {
      stages: "CBT-1 → CBT-2 → CBAT / Typing Skill Test → DV & Medical",
      totalMarks: "100 marks (CBT-1); 120 marks (CBT-2)",
      duration: "90 minutes",
      negativeMarking: "1/3 mark per wrong answer",
      mode: "Computer Based Test (CBT)"
    },
    syllabus: [
      {
        subject: "Mathematics, Reasoning & General Awareness",
        topics: ["Same core sections as NTPC UG at slightly higher difficulty (Arithmetic, Algebra, Geometry, Trigonometry, Reasoning, Current Affairs & Science)"]
      }
    ],
    pyq: {
      available: false,
      note: "Check regional RRB portals after CBT for temporary answer key windows.",
      url: "https://indianrailways.gov.in/"
    }
  },
  {
    id: "bihar-police-si",
    name: "Bihar Police Sub-Inspector (SI / Daroga — BPSSC)",
    shortName: "Bihar Police SI (BPSSC)",
    authority: "Bihar Police Subordinate Services Commission (BPSSC)",
    categories: ["Bihar Govt", "Police", "Competitive Exams"],
    level: "State (Bihar)",
    type: "Government Job",
    advtNo: "BPSSC SI Recruitment",
    summary: "Recruitment of Police Sub-Inspectors in Bihar Police Home Department.",
    verificationLabel: "Official Portal",
    lastVerified: "2026-12-31",
    sourceUrl: "https://bpssc.bihar.gov.in/",
    applyUrl: "https://bpssc.bihar.gov.in/",
    dates: {
      notificationDate: { value: null, display: "Not Announced", status: "Not Announced" },
      applicationStart: { value: null, display: "Not Announced", status: "Not Announced" },
      applicationEnd: { value: null, display: "Not Announced", status: "Not Announced" },
      examDate: { value: null, display: "Not Announced", status: "Not Announced" },
      ageCutoffDate: null
    },
    fees: [
      { category: "General / BC / EBC (Male) & Other State", amount: "₹700", note: "Previous BPSSC cycle ref. — confirm in new notice" },
      { category: "SC / ST / Female (Bihar Domicile)", amount: "₹400", note: "Previous BPSSC cycle ref." }
    ],
    feeStatus: "Previous Cycle Ref.",
    eligibility: {
      minQualification: "Graduation",
      qualificationLabel: "Bachelor's Degree from a recognized University or equivalent recognized by State Govt.",
      allowedStreams: ["Any", "PCB", "PCM", "Commerce", "Arts"],
      minAge: 20,
      maxAge: 37,
      ageRelaxation: {
        "UR": 0,
        "BC": 3,
        "EBC": 3,
        "OBC": 3,
        "SC": 5,
        "ST": 5
      },
      ageRelaxationNote: "Bihar domicile limits: UR Male 37; BC/EBC & UR Female 40 (+3 yrs); SC/ST 42 (+5 yrs).",
      domicile: "All India",
      domicileNote: "Open to Indian citizens; Bihar domicile required for reservation benefits.",
      genderAllowed: "All",
      requiresUnmarried: false,
      requiresGraduation: true,
      subjectsRequired: "Graduation in any stream.",
      additionalConditions: [
        "Physical Efficiency Test (PET) & Physical Standard Test (PST) mandatory after Mains."
      ]
    },
    pattern: {
      stages: "Prelims → Mains (Paper-I Hindi + Paper-II GS) → PET / PST",
      totalMarks: "200 marks (Prelims); 200 marks Merit Paper-II (Mains)",
      duration: "2 hours per paper",
      negativeMarking: "0.2 mark per wrong answer",
      mode: "Offline Written OMR"
    },
    syllabus: [
      {
        subject: "General Knowledge & Current Affairs (Prelims)",
        topics: ["Current Events, History, Geography, Polity, Economy, General Science & Bihar Special GK"]
      },
      {
        subject: "General Hindi & GS (Mains)",
        topics: ["Paper-I: General Hindi (30% qualifying)", "Paper-II: General Science, Civics, Indian History, Geography, Mathematics & Mental Ability"]
      }
    ],
    pyq: {
      available: false,
      note: "Check bpssc.bihar.gov.in for official notifications and results.",
      url: "https://bpssc.bihar.gov.in/"
    }
  }
];
