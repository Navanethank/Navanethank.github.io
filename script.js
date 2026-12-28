const SKILL_GROUPS = [
  {
    title: "Data & Analytics",
    summary: "Statistical profiling, funnel metrics, KPI reporting, and structured querying.",
    items: [
      { name: "Python", tier: "built" },
      { name: "Pandas", tier: "built" },
      { name: "NumPy", tier: "built" },
      { name: "SQL / MySQL", tier: "built" },
      { name: "Matplotlib", tier: "built" },
      { name: "Plotly", tier: "built" },
      { name: "Power BI", tier: "working" },
      { name: "MS Excel", tier: "working" }
    ]
  },
  {
    title: "Machine Learning & SHAP",
    summary: "Feature pipelines, quantile forecasting, calibration, and model explainability.",
    items: [
      { name: "Scikit-learn", tier: "built" },
      { name: "LightGBM", tier: "built" },
      { name: "XGBoost", tier: "built" },
      { name: "SHAP", tier: "built" },
      { name: "Random Forest", tier: "built" },
      { name: "Feature Engineering", tier: "built" },
      { name: "Model Evaluation", tier: "built" }
    ]
  },
  {
    title: "NLP & GenAI",
    summary: "Text preprocessing, skill extraction evaluation, tool calling, and RAG foundations.",
    items: [
      { name: "NLTK", tier: "built" },
      { name: "NLP Skill Eval", tier: "built" },
      { name: "AI Tool Calling", tier: "built" },
      { name: "LangChain", tier: "learning" },
      { name: "RAG Systems", tier: "learning" },
      { name: "LLMs & GenAI", tier: "learning" }
    ]
  },
  {
    title: "Serving & Full-Stack",
    summary: "Production APIs, interactive web dashboards, persistence, and containers.",
    items: [
      { name: "FastAPI", tier: "built" },
      { name: "Flask", tier: "built" },
      { name: "Streamlit", tier: "built" },
      { name: "React.js", tier: "built" },
      { name: "TypeScript", tier: "built" },
      { name: "Node.js", tier: "built" },
      { name: "MongoDB Atlas", tier: "built" },
      { name: "SQLite", tier: "built" },
      { name: "Docker", tier: "working" },
      { name: "Kubernetes", tier: "learning" }
    ]
  }
];

const PROJECTS = [
  {
    id: "optisupply",
    index: "01",
    featured: true,
    category: "ml",
    categoryTag: "01 · FORECASTING / OR",
    date: "Oct 2026",
    title: "OptiSupply AI — Demand Forecasting & Inventory Optimization",
    summary:
      "Probabilistic demand forecasting and stochastic inventory optimization engine replacing static heuristics with LightGBM quantile cones (P10–P90) and a real-time Flask scenario simulator.",
    coverImage: "assets/optisupply-cover.jpg",
    coverAlt: "OptiSupply AI probabilistic demand forecasting and inventory optimization dashboard",
    metrics: [
      { label: "Model Accuracy (WAPE)", value: "17.1% (23%↓)" },
      { label: "Quantile Cone", value: "P10 · P50 · P90" },
      { label: "Target Service Level", value: "95.0%" },
      { label: "Automated Tests", value: "5 / 5 passing" }
    ],
    highlights: [
      "Achieves 17.1% WAPE (23% error reduction vs moving-average baseline) with calibrated LightGBM Quantile Regression.",
      "Computes dynamic Safety Stock, Reorder Points, and Newsvendor order quantities under supplier lead-time shocks.",
      "Includes leakage-safe autoregressive lag features, SQLite persistence, and an interactive Flask + Chart.js simulator."
    ],
    stack: ["Python 3.13", "LightGBM", "XGBoost", "Flask", "Chart.js", "SQLite"],
    repoUrl: "https://github.com/Navanethank/AI-Powered-Demand-Forecasting-Inventory-Optimization",
    preview: {
      header: "optisupply-ai · live dashboard",
      mode: "cover"
    }
  },
  {
    id: "credit-risk",
    index: "02",
    category: "fullstack",
    categoryTag: "02 · FULL-STACK ML",
    date: "Aug 2026",
    title: "Credit Risk Intelligence System",
    summary:
      "Full-stack credit default assessment platform with FastAPI, React, calibrated gradient boosting, Low/Medium/High tiers, and per-applicant SHAP explanations.",
    metrics: [
      { label: "Feature Set", value: "15 inputs" },
      { label: "Explainability", value: "Per-applicant SHAP" },
      { label: "Auth & Store", value: "JWT + MongoDB" },
      { label: "Frontend", value: "React + Tailwind" }
    ],
    highlights: [
      "Calibrated risk classification pipeline outputting probability scores and Low / Medium / High tiers.",
      "Computes dynamic per-applicant SHAP feature contributions rather than static global importances.",
      "Includes JWT login/register, MongoDB prediction history, and holdout performance metrics."
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "Scikit-learn", "SHAP", "MongoDB"],
    repoUrl: "https://github.com/Navanethank/Credit-Risk-App",
    preview: {
      header: "credit-risk · shap explainer",
      stats: [
        { k: "Risk Tier", v: "Low (0.14)" },
        { k: "Features", v: "15 active" },
        { k: "Storage", v: "MongoDB" }
      ],
      bars: [78, 58, 44, 89, 63, 35, 51]
    }
  },
  {
    id: "churn",
    index: "03",
    category: "ml",
    categoryTag: "03 · PREDICTIVE ANALYTICS",
    date: "Aug 2026",
    title: "Netflix Customer Churn Prediction Dashboard",
    summary:
      "End-to-end churn prediction application using Random Forest, SHAP explainability, single/batch scoring, MongoDB Atlas logging, and downloadable reports.",
    metrics: [
      { label: "Model", value: "Random Forest" },
      { label: "Explainability", value: "SHAP" },
      { label: "Dashboard", value: "Streamlit + Plotly" },
      { label: "Database", value: "MongoDB Atlas" }
    ],
    highlights: [
      "Built full preprocessing, feature engineering, classification, and evaluation pipeline.",
      "Developed interactive Streamlit dashboard with individual scoring, batch prediction, and model analytics.",
      "Persists prediction history in MongoDB Atlas and generates downloadable prediction reports."
    ],
    stack: ["Python", "Scikit-learn", "Streamlit", "Plotly", "SHAP", "MongoDB Atlas"],
    repoUrl: "https://github.com/Navanethank/Customer-Chrum-Prediction",
    preview: {
      header: "churn-dashboard · streamlit",
      stats: [
        { k: "Mode", v: "Single / Batch" },
        { k: "Charts", v: "Plotly + SHAP" },
        { k: "History", v: "Atlas Synced" }
      ],
      bars: [65, 84, 72, 49, 91, 57, 79]
    }
  },
  {
    id: "nebula-mail",
    index: "04",
    category: "fullstack",
    categoryTag: "04 · FULL-STACK AI",
    date: "Resume Build",
    title: "Nebula Mail — AI-Powered Mail Web Application",
    summary:
      "Full-stack AI email client built with React, TypeScript, Node.js, and Gmail API supporting AI tool calling, voice commands, and user-confirmed sending.",
    metrics: [
      { label: "Frontend", value: "React + TS" },
      { label: "Backend", value: "Node.js" },
      { label: "Integration", value: "Gmail API" },
      { label: "Safety", value: "User-confirmed" }
    ],
    highlights: [
      "Integrated real-time Gmail API synchronization inside a full-stack React + TypeScript + Node.js client.",
      "Implemented AI tool calling and voice commands to summarize, search, and draft messages.",
      "Added explicit user-confirmation guardrails prior to dispatching outbound emails."
    ],
    stack: ["React", "TypeScript", "Node.js", "Gmail API", "AI Tool Calling", "Voice Commands"],
    repoUrl: null,
    preview: {
      header: "nebula-mail · ai inbox",
      stats: [
        { k: "Sync", v: "Gmail API" },
        { k: "Input", v: "Voice + Tools" },
        { k: "Send Gate", v: "Confirmed" }
      ],
      bars: [50, 74, 88, 62, 79, 92, 68]
    }
  },
  {
    id: "fieldsync",
    index: "05",
    category: "fullstack",
    categoryTag: "05 · FIELD OPERATIONS",
    date: "Dec 2026",
    title: "FieldSync — Territory & Outlet Beat Tracker",
    summary:
      "Zero-dependency Python + SQLite field-sales and territory coverage system for BDM check-ins, beat scheduling, conversation notes, and Docker deployment.",
    metrics: [
      { label: "Dependencies", value: "0 external" },
      { label: "Database", value: "SQLite" },
      { label: "Container", value: "Docker Compose" },
      { label: "Tests", value: "test_app.py" }
    ],
    highlights: [
      "Built on Python 3.10+ standard library with zero external runtime packages and SQLite persistence.",
      "Supports BDM outlet selection, beat dates, check-ins, 5-point notes, and management territory views.",
      "Includes Dockerfile, compose.yaml, and automated tests."
    ],
    stack: ["Python 3.10+", "SQLite", "HTML/CSS/JS", "Docker", "Automated Tests"],
    repoUrl: "https://github.com/Navanethank/FieldSync",
    preview: {
      header: "fieldsync · territory coverage",
      stats: [
        { k: "Runtime", v: "Stdlib Python" },
        { k: "Store", v: "SQLite" },
        { k: "Deploy", v: "Docker Ready" }
      ],
      bars: [85, 64, 90, 72, 58, 82, 93]
    }
  },
  {
    id: "priberry",
    index: "06",
    category: "nlp",
    categoryTag: "06 · NLP EVALUATION",
    date: "Dec 2026",
    title: "AI/ML Skill Tag Evaluation — Priberry",
    summary:
      "Systematic NLP evaluation framework benchmarking automated job-description skill extraction across 50 labeled records with precision, recall, and F1.",
    metrics: [
      { label: "Dataset", value: "50 JDs" },
      { label: "Metrics", value: "P / R / F1" },
      { label: "Failure Modes", value: "3 documented" },
      { label: "Output", value: "JSON + PDF" }
    ],
    highlights: [
      "Annotated 50 synthetic job descriptions with synonymous skill normalization and required vs. optional tags.",
      "Calculated precision, recall, F1 score, and missed skill rate in reproducible Python scripts.",
      "Diagnosed 3 recurring tagging failure patterns and proposed measurable remediation steps."
    ],
    stack: ["Python", "NLP", "Ground-Truth Eval", "CSV / JSON", "Statistical Analysis"],
    repoUrl: "https://github.com/Navanethank/Priberry_Skill_Tag_Assessment",
    preview: {
      header: "priberry-eval · metrics.json",
      stats: [
        { k: "Corpus", v: "50 JDs" },
        { k: "Metrics", v: "P / R / F1" },
        { k: "Patterns", v: "3 diagnosed" }
      ],
      bars: [76, 82, 68, 91, 84, 73, 88]
    }
  },
  {
    id: "job-board",
    index: "07",
    category: "analytics",
    categoryTag: "07 · DATA ANALYTICS",
    date: "Dec 2026",
    title: "Job Board Application Analytics",
    summary:
      "Recruitment funnel analytics across 1,206 job board application records comparing source conversion, category performance, and employer reply latency.",
    metrics: [
      { label: "Records", value: "1,206 rows" },
      { label: "Window", value: "Jul–Sep 2026" },
      { label: "Focus", value: "Funnel & Latency" },
      { label: "Deliverables", value: "Charts + PDF" }
    ],
    highlights: [
      "Evaluated hiring conversion rates by recruitment source and category across 1,206 records.",
      "Measured correlation between application completion and shortlisting plus paid vs. unpaid response times.",
      "Delivered reproducible Python outputs and an executive manager note."
    ],
    stack: ["Python", "Pandas", "Matplotlib", "Funnel Analytics", "Data Quality"],
    repoUrl: "https://github.com/Navanethank/Job_Board_Analytics_Assessment",
    preview: {
      header: "job-board · funnel analysis",
      stats: [
        { k: "Records", v: "1,206" },
        { k: "Period", v: "Jul–Sep '26" },
        { k: "Output", v: "PDF + CSVs" }
      ],
      bars: [92, 74, 56, 44, 68, 52, 39]
    }
  },
  {
    id: "spam-detection",
    index: "08",
    category: "nlp",
    categoryTag: "08 · NLP / FLASK",
    date: "Sep 2026",
    title: "Spam Email Detection Web App",
    summary:
      "NLP text classification web application labeling single emails and batch CSV uploads as Spam or Ham with SQLite prediction tracking.",
    metrics: [
      { label: "Modes", value: "Single + CSV" },
      { label: "NLP", value: "NLTK + Sklearn" },
      { label: "Backend", value: "Flask + SQLite" },
      { label: "Tests", value: "test.py" }
    ],
    highlights: [
      "Built text cleaning, tokenization, and vectorization pipeline using NLTK and Scikit-learn.",
      "Created Flask UI supporting instant single-email testing and batch CSV file classification.",
      "Persisted prediction records and generated structured reports in SQLite."
    ],
    stack: ["Python", "Flask", "Scikit-learn", "NLTK", "SQLite"],
    repoUrl: "https://github.com/Navanethank/Spam-Email-Detection",
    preview: {
      header: "spam-detector · nltk classifier",
      stats: [
        { k: "Input", v: "Text / CSV" },
        { k: "Pipeline", v: "NLTK + ML" },
        { k: "Log", v: "SQLite DB" }
      ],
      bars: [88, 34, 92, 29, 85, 41, 90]
    }
  },
  {
    id: "forest-fire",
    index: "09",
    category: "ml",
    categoryTag: "09 · ENVIRONMENTAL ML",
    date: "Aug 2026",
    title: "Algerian Forest Fire Risk Prediction",
    summary:
      "Environmental machine learning application predicting forest fire weather indices from meteorological inputs through a Flask web interface.",
    metrics: [
      { label: "Modeling", value: "Scikit-learn" },
      { label: "EDA", value: "Jupyter Notebook" },
      { label: "Serving", value: "Flask Web App" },
      { label: "Domain", value: "Environmental" }
    ],
    highlights: [
      "Cleaned and analyzed Algerian forest meteorological datasets with feature selection in Jupyter Notebook.",
      "Trained serialized Scikit-learn regression/classification models served via Flask templates."
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "Flask", "Jupyter Notebook"],
    repoUrl: "https://github.com/Navanethank/Algerian-Forest-Fire-Prediction",
    preview: {
      header: "forest-fire · risk predictor",
      stats: [
        { k: "Engine", v: "Scikit-learn" },
        { k: "Server", v: "Flask" },
        { k: "Notebooks", v: "Included" }
      ],
      bars: [48, 62, 77, 83, 71, 89, 64]
    }
  }
];

const CERTIFICATES = [
  {
    id: "zaalima-da",
    category: "data-cloud",
    issuer: "ZAALIMA DEVELOPMENT PVT. LTD.",
    title: "Internship Assessment — Data Analytics",
    date: "Dec 20, 2026",
    badge: "Score: 49 / 50",
    note: "Achieved 49/50 (98%) in the Data Analytics Internship Assessment conducted by Zaalima Development Pvt. Ltd.",
    credentialId: "Domain: Data Analytics",
    image: "assets/certificates/zaalima-data-analytics.png",
    pdf: "assets/certificates/zaalima-data-analytics.pdf",
    verifyUrl: null
  },
  {
    id: "udemy-ds",
    category: "data-cloud",
    issuer: "UDEMY · KRISH NAIK",
    title: "Complete Data Science, Machine Learning, DL, NLP Bootcamp",
    date: "Dec 22, 2026",
    badge: "101.5 hours",
    note: "Comprehensive 101.5-hour bootcamp covering Python data science, supervised/unsupervised ML, deep learning, and NLP.",
    credentialId: "UC-29261c07-c386-4ba9-ad98-68c8d38afd59",
    image: "assets/certificates/udemy-data-science-bootcamp.png",
    pdf: "assets/certificates/udemy-data-science-bootcamp.pdf",
    verifyUrl: "https://ude.my/UC-29261c07-c386-4ba9-ad98-68c8d38afd59"
  },
  {
    id: "aws-cloud",
    category: "data-cloud",
    issuer: "AWS ACADEMY",
    title: "AWS Academy Graduate — AWS Academy Cloud Foundations",
    date: "Mar 14, 2025",
    badge: "20 hours",
    note: "Completed 20 hours of foundational cloud architecture, IAM security, compute, storage, and AWS core services.",
    credentialId: "Credly Badge: AErkLF7k",
    image: "assets/certificates/aws-cloud-foundations.png",
    pdf: "assets/certificates/aws-cloud-foundations.pdf",
    verifyUrl: "https://www.credly.com/go/AErkLF7k"
  },
  {
    id: "tpt-python",
    category: "data-cloud",
    issuer: "THIAGARAJAR POLYTECHNIC · CEC",
    title: "Certification Course on Python Programming",
    date: "Aug 18, 2023",
    badge: "Jan–Jun 2023",
    note: "Completed structured Python programming coursework through Thiagarajar Polytechnic Continuing Education Centre.",
    credentialId: "TPT/CEC/ 750",
    image: "assets/certificates/tpt-python-programming.png",
    pdf: "assets/certificates/academic-training-certificates.pdf",
    verifyUrl: null
  },
  {
    id: "odugaatech-python",
    category: "data-cloud",
    issuer: "ODUGAATECH",
    title: "Internship Program in Python",
    date: "Jan 11, 2023",
    badge: "Internship",
    note: "Completed hands-on Python Internship Program representing Thiagarajar Polytechnic College CSE.",
    credentialId: "ODU230660",
    image: "assets/certificates/odugaatech-python-internship.png",
    pdf: "assets/certificates/academic-training-certificates.pdf",
    verifyUrl: null
  },
  {
    id: "udemy-web",
    category: "engineering",
    issuer: "UDEMY · DR. ANGELA YU",
    title: "The Complete Full-Stack Web Development Bootcamp",
    date: "Dec 18, 2025",
    badge: "62 hours",
    note: "62-hour full-stack engineering curriculum spanning HTML, CSS, JavaScript, React, Node.js, REST APIs, and databases.",
    credentialId: "UC-bc84eaeb-e18a-4181-b285-e570a4663cf3",
    image: "assets/certificates/udemy-fullstack-web.png",
    pdf: "assets/certificates/udemy-fullstack-web.pdf",
    verifyUrl: "https://ude.my/UC-bc84eaeb-e18a-4181-b285-e570a4663cf3"
  },
  {
    id: "infosys-se",
    category: "engineering",
    issuer: "INFOSYS SPRINGBOARD",
    title: "Software Engineering — Course Completion",
    date: "Feb 13, 2026",
    badge: "Verified QR",
    note: "Completed Software Engineering coursework covering SDLC, system design, testing, and maintainable engineering practices.",
    credentialId: "Infosys Springboard",
    image: "assets/certificates/infosys-software-engineering.png",
    pdf: "assets/certificates/infosys-software-engineering.pdf",
    verifyUrl: "https://verify.onwingspan.com"
  },
  {
    id: "udemy-unity",
    category: "engineering",
    issuer: "UDEMY · UNITY TECHNOLOGIES",
    title: "The Ultimate Guide to Game Development with Unity (Official)",
    date: "Dec 18, 2025",
    badge: "36.5 hours",
    note: "Official Unity curriculum covering C# gameplay scripting, physics, state management, and interactive 2D/3D builds.",
    credentialId: "UC-1dff4aef-c9c2-490c-8811-145eb8bba896",
    image: "assets/certificates/udemy-unity-game-dev.png",
    pdf: "assets/certificates/udemy-unity-game-dev.pdf",
    verifyUrl: "https://ude.my/UC-1dff4aef-c9c2-490c-8811-145eb8bba896"
  },
  {
    id: "codebind-web",
    category: "engineering",
    issuer: "CODEBIND TECHNOLOGIES · CHENNAI",
    title: "Inplant Training in Web Development",
    date: "Jun 07, 2023",
    badge: "Inplant Training",
    note: "7-day industrial inplant training in web development (01.06.2023 – 07.06.2023) rated 'Good' in conduct and delivery.",
    credentialId: "CBTIPC022005230503",
    image: "assets/certificates/codebind-web-inplant.png",
    pdf: "assets/certificates/academic-training-certificates.pdf",
    verifyUrl: null
  },
  {
    id: "codebind-android",
    category: "engineering",
    issuer: "CODEBIND TECHNOLOGIES · CHENNAI",
    title: "Workshop on Android Application Development",
    date: "Jun 02, 2023",
    badge: "Workshop",
    note: "Completed intensive workshop on Android mobile fundamentals at CodeBind Technologies, Chennai.",
    credentialId: "CBTWCO22005230603",
    image: "assets/certificates/codebind-android.png",
    pdf: "assets/certificates/academic-training-certificates.pdf",
    verifyUrl: null
  },
  {
    id: "tpt-ideathon",
    category: "honors",
    issuer: "THIAGARAJAR POLYTECHNIC · IIC",
    title: "TPT Ideathon 2024 — Third Prize",
    date: "Jan 09, 2024",
    badge: "3rd Prize",
    note: "Awarded Third Prize at TPT Ideathon 2024 startup & innovation showcase organized by Institution Innovation Council (IIC).",
    credentialId: "IIC · EDC · ISTE",
    image: "assets/certificates/tpt-ideathon-2024.png",
    pdf: "assets/certificates/academic-training-certificates.pdf",
    verifyUrl: null
  },
  {
    id: "create-2024",
    category: "honors",
    issuer: "MURUGAPPA POLYTECHNIC · AICTE / IIC",
    title: "CREATE 2024 — Block Chain Based File Transmission",
    date: "Feb 23, 2024",
    badge: "National Level",
    note: "Demonstrated 'Block Chain Based File Transmission' at the 3rd National Level Technical Project Competition-cum-Conference.",
    credentialId: "CT24PE059",
    image: "assets/certificates/create-2024-blockchain.png",
    pdf: "assets/certificates/academic-training-certificates.pdf",
    verifyUrl: null
  },
  {
    id: "codebind-aptitude",
    category: "honors",
    issuer: "CODEBIND TECHNOLOGIES · CHENNAI",
    title: "Corporate Training Test — Placement Aptitude",
    date: "Jun 02, 2023",
    badge: "Placement Test",
    note: "Completed the Corporate Training Test on Placement Aptitude Questions at CodeBind Technologies, Chennai.",
    credentialId: "CBTAC022005230603",
    image: "assets/certificates/codebind-aptitude.png",
    pdf: "assets/certificates/academic-training-certificates.pdf",
    verifyUrl: null
  },
  {
    id: "coursera-yonsei",
    category: "coursera",
    issuer: "YONSEI UNIVERSITY · COURSERA",
    title: "International Entertainment and Sports Marketing",
    date: "Sep 04, 2026",
    badge: "Coursera",
    note: "Authorized by Yonsei University and instructed by Prof. Dae Ryun Chang; identity-verified completion.",
    credentialId: "O0GS7KRV4STX",
    image: "assets/certificates/coursera-entertainment-sports-marketing.png",
    pdf: "assets/certificates/coursera-entertainment-sports-marketing.pdf",
    verifyUrl: "https://coursera.org/verify/O0GS7KRV4STX"
  },
  {
    id: "coursera-northwestern",
    category: "coursera",
    issuer: "NORTHWESTERN UNIVERSITY · COURSERA",
    title: "Sports Marketing",
    date: "Sep 03, 2026",
    badge: "Coursera",
    note: "Authorized by Northwestern University Medill School; identity-verified course completion.",
    credentialId: "I2PN5LZZ78E6",
    image: "assets/certificates/coursera-sports-marketing.png",
    pdf: "assets/certificates/coursera-sports-marketing.pdf",
    verifyUrl: "https://coursera.org/verify/I2PN5LZZ78E6"
  },
  {
    id: "coursera-duke",
    category: "coursera",
    issuer: "DUKE UNIVERSITY · COURSERA",
    title: "Sports and Society",
    date: "Aug 30, 2026",
    badge: "Coursera",
    note: "Authorized by Duke University and instructed by Prof. Orin Starn; identity-verified course completion.",
    credentialId: "21A9SV7GT1HM",
    image: "assets/certificates/coursera-sports-society.png",
    pdf: "assets/certificates/coursera-sports-society.pdf",
    verifyUrl: "https://coursera.org/verify/21A9SV7GT1HM"
  }
];

function renderPreviewMarkup(project) {
  if (project.coverImage) {
    return `
      <div class="project-preview-box has-cover">
        <div class="cover-img-frame">
          <div class="cover-chrome-bar">
            <div class="ui-mock-dots"><span></span><span></span><span></span></div>
            <span>${project.preview.header}</span>
            <span class="cover-live-pill">LightGBM Active</span>
          </div>
          <div class="cover-img-wrap">
            <img src="${project.coverImage}" alt="${project.coverAlt || project.title}" loading="lazy" />
          </div>
        </div>
      </div>
    `;
  }

  const { header, stats } = project.preview;
  let visualHtml = "";

  if (project.id === "credit-risk") {
    visualHtml = `
      <div class="ui-panel-box">
        <div class="shap-row"><span>Debt/Income</span><div class="shap-track"><span class="shap-fill-neg" style="width:76%"></span></div><span class="mini-pill-violet">+0.18</span></div>
        <div class="shap-row"><span>Credit Hist</span><div class="shap-track"><span class="shap-fill-pos" style="width:84%"></span></div><span class="mini-pill-cyan">-0.24</span></div>
        <div class="shap-row"><span>Utilization</span><div class="shap-track"><span class="shap-fill-pos" style="width:62%"></span></div><span class="mini-pill-cyan">-0.11</span></div>
      </div>`;
  } else if (project.id === "churn") {
    visualHtml = `
      <div class="ui-panel-box">
        <svg class="spark-svg" viewBox="0 0 240 54" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="churnArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#34d399" stop-opacity="0.34" />
              <stop offset="100%" stop-color="#34d399" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          <path d="M4 42 C35 34, 65 14, 98 20 C130 26, 160 8, 195 15 L236 10 L236 52 L4 52 Z" fill="url(#churnArea)" />
          <path d="M4 42 C35 34, 65 14, 98 20 C130 26, 160 8, 195 15 L236 10" stroke="#34d399" stroke-width="2" />
        </svg>
      </div>`;
  } else if (project.id === "nebula-mail") {
    visualHtml = `
      <div class="ui-panel-box">
        <div class="mini-list-row"><span>voice_cmd("summarize unread")</span><span class="mini-pill-cyan">Tool OK</span></div>
        <div class="mini-list-row"><span>draft_reply → confirm_send()</span><span class="mini-pill-ok">Guarded</span></div>
      </div>`;
  } else if (project.id === "fieldsync") {
    visualHtml = `
      <div class="ui-panel-box">
        <div class="mini-list-row"><span>Outlet #14 · Beat Check-in</span><span class="mini-pill-ok">Synced</span></div>
        <div class="mini-list-row"><span>Territory Coverage · SQLite</span><span class="mini-pill-cyan">0 Deps</span></div>
      </div>`;
  } else if (project.id === "priberry") {
    visualHtml = `
      <div class="ui-panel-box">
        <div class="shap-row"><span>Precision</span><div class="shap-track"><span class="shap-fill-pos" style="width:82%"></span></div><span class="mini-pill-cyan">Eval</span></div>
        <div class="shap-row"><span>Recall</span><div class="shap-track"><span class="shap-fill-pos" style="width:74%"></span></div><span class="mini-pill-cyan">50 JDs</span></div>
        <div class="shap-row"><span>Missed Tag</span><div class="shap-track"><span class="shap-fill-neg" style="width:28%"></span></div><span class="mini-pill-violet">3 Modes</span></div>
      </div>`;
  } else if (project.id === "job-board") {
    visualHtml = `
      <div class="ui-panel-box">
        <div class="shap-row"><span>Applied</span><div class="shap-track"><span class="shap-fill-pos" style="width:100%"></span></div><span class="mini-pill-cyan">1,206</span></div>
        <div class="shap-row"><span>Completed</span><div class="shap-track"><span class="shap-fill-pos" style="width:72%"></span></div><span class="mini-pill-cyan">Funnel</span></div>
        <div class="shap-row"><span>Shortlisted</span><div class="shap-track"><span class="shap-fill-neg" style="width:38%"></span></div><span class="mini-pill-violet">Hired</span></div>
      </div>`;
  } else if (project.id === "spam-detection") {
    visualHtml = `
      <div class="ui-panel-box">
        <div class="mini-list-row"><span>NLTK Tokenizer + TF-IDF</span><span class="mini-pill-cyan">Ham / Spam</span></div>
        <div class="mini-list-row"><span>Batch CSV Upload → SQLite</span><span class="mini-pill-ok">Tested</span></div>
      </div>`;
  } else {
    visualHtml = `
      <div class="ui-panel-box">
        <svg class="spark-svg" viewBox="0 0 240 54" fill="none" aria-hidden="true">
          <path d="M4 44 L44 36 L82 28 L120 14 L158 22 L198 11 L236 18" stroke="#10b981" stroke-width="2" />
          <circle cx="120" cy="14" r="3.5" fill="#34d399" />
          <circle cx="198" cy="11" r="3.5" fill="#2dd4bf" />
        </svg>
      </div>`;
  }

  return `
    <div class="project-preview-box">
      <div class="ui-mock-bar">
        <div class="ui-mock-dots"><span></span><span></span><span></span></div>
        <span>${header}</span>
      </div>
      <div class="ui-mock-canvas">
        <div class="ui-stat-row">
          ${stats
            .map(
              (s) => `
            <div class="ui-stat-tile">
              <small>${s.k}</small>
              <strong>${s.v}</strong>
            </div>`
            )
            .join("")}
        </div>
        ${visualHtml}
      </div>
    </div>
  `;
}

// Render Marquee
function renderMarquee() {
  const row1Items = [
    "Python", "Machine Learning", "LightGBM", "XGBoost", "Scikit-learn",
    "SHAP Explainability", "Pandas & NumPy", "SQL & MySQL", "MongoDB Atlas"
  ];
  const row2Items = [
    "FastAPI", "Flask", "Streamlit", "Plotly", "React.js",
    "TypeScript", "Node.js", "NLTK & NLP", "Docker", "RAG & GenAI"
  ];

  const toPills = (arr) =>
    arr.map((t) => `<span class="marquee-pill"><span class="cyan-dot"></span>${t}</span>`).join("");

  document.getElementById("marqueeRow1").innerHTML = toPills(row1Items);
  document.getElementById("marqueeRow1Dup").innerHTML = toPills(row1Items);
  document.getElementById("marqueeRow2").innerHTML = toPills(row2Items);
  document.getElementById("marqueeRow2Dup").innerHTML = toPills(row2Items);
}

// Render Skills Bento
function renderSkills(tierFilter = "all") {
  const mount = document.getElementById("skillsBentoGrid");
  mount.innerHTML = SKILL_GROUPS.map(
    (group) => `
    <article class="skill-bento-card">
      <h3>${group.title}</h3>
      <p>${group.summary}</p>
      <div class="pill-wrap">
        ${group.items
          .map((item) => {
            const dim = tierFilter !== "all" && item.tier !== tierFilter ? "is-dim" : "";
            const dot = item.tier === "built" ? `<span class="cyan-dot"></span>` : "";
            return `<span class="skill-chip ${dim}">${dot}${item.name}</span>`;
          })
          .join("")}
      </div>
    </article>`
  ).join("");
}

// Render Projects
function renderProjects(filter = "all") {
  const featuredMount = document.getElementById("featuredProjectMount");
  const gridMount = document.getElementById("projectsGrid");

  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const featured = filter === "all" ? filtered.find((p) => p.featured) : null;
  const gridItems = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

  if (featured) {
    featuredMount.innerHTML = `
      <article class="featured-project-card">
        ${renderPreviewMarkup(featured)}
        <div class="featured-body">
          <div>
            <div class="featured-top-meta">
              <span class="feat-badge">Featured · ${featured.index}</span>
              <span class="mono-date">${featured.date}</span>
            </div>
            <h3>${featured.title}</h3>
            <p>${featured.summary}</p>

            <div class="mini-metrics-2x2">
              ${featured.metrics
                .map(
                  (m) => `
                <div class="mini-metric-box">
                  <span class="mm-lbl">${m.label}</span>
                  <span class="mm-val">${m.value}</span>
                </div>`
                )
                .join("")}
            </div>

            <div class="project-tech-row">
              ${featured.stack.map((t) => `<span class="tech-pill">${t}</span>`).join("")}
            </div>
          </div>

          <div class="project-card-actions">
            <button type="button" class="btn-case open-modal-btn" data-id="${featured.id}">Case study ↗</button>
            <button type="button" class="btn-quick open-modal-btn" data-id="${featured.id}">Quick view</button>
            <a href="${featured.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-code">Code ↗</a>
          </div>
        </div>
      </article>`;
  } else {
    featuredMount.innerHTML = "";
  }

  gridMount.innerHTML = gridItems
    .map(
      (project) => `
      <article class="project-card-surface">
        ${renderPreviewMarkup(project)}
        <div class="project-content">
          <div class="project-meta-row">
            <span class="project-index-cat">${project.categoryTag}</span>
            <span class="mono-date">${project.date}</span>
          </div>
          <h3>${project.title}</h3>
          <p class="project-desc">${project.summary}</p>
          <div class="project-tech-row">
            ${project.stack.slice(0, 4).map((t) => `<span class="tech-pill">${t}</span>`).join("")}
            ${project.stack.length > 4 ? `<span class="tech-pill">+${project.stack.length - 4}</span>` : ""}
          </div>
          <div class="project-card-actions">
            <button type="button" class="btn-case open-modal-btn" data-id="${project.id}">Case study ↗</button>
            <button type="button" class="btn-quick open-modal-btn" data-id="${project.id}">Quick view</button>
            ${
              project.repoUrl
                ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-code">Code ↗</a>`
                : ""
            }
          </div>
        </div>
      </article>`
    )
    .join("");
}

function renderCertificates(filter = "all") {
  const mount = document.getElementById("certsGrid");
  if (!mount) return;
  const list = filter === "all" ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === filter);

  mount.innerHTML = list
    .map(
      (cert) => `
      <article class="cert-card">
        <button type="button" class="cert-thumb-btn" data-open-cert="${cert.id}" aria-label="View ${cert.title}">
          <img src="${cert.image}" alt="${cert.title} certificate" loading="lazy" />
        </button>
        <div class="cert-card-body">
          <div class="cert-top">
            <span class="cert-issuer">${cert.issuer}</span>
            <span class="cert-badge-pill">${cert.badge}</span>
          </div>
          <h3>${cert.title}</h3>
          <p>${cert.note}</p>
          <div class="cert-actions">
            <button type="button" class="cert-link-btn" data-open-cert="${cert.id}">View certificate →</button>
            ${
              cert.verifyUrl
                ? `<a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="cert-verify-link">Verify ↗</a>`
                : `<a href="${cert.pdf}" target="_blank" rel="noopener noreferrer" class="cert-verify-link">PDF ↗</a>`
            }
          </div>
        </div>
      </article>`
    )
    .join("");
}

// Modal logic
const projectModal = document.getElementById("projectModal");
const certModal = document.getElementById("certModal");
const cmdModal = document.getElementById("cmdModal");
const toastEl = document.getElementById("toast");

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toastEl.classList.remove("show"), 2500);
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  document.getElementById("modalPreview").innerHTML = renderPreviewMarkup(project);
  document.getElementById("modalKicker").textContent = project.categoryTag;
  document.getElementById("modalDate").textContent = project.date;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalSummary").textContent = project.summary;

  document.getElementById("modalMetrics").innerHTML = project.metrics
    .map(
      (m) => `
    <div class="mini-metric-box">
      <span class="mm-lbl">${m.label}</span>
      <span class="mm-val">${m.value}</span>
    </div>`
    )
    .join("");

  document.getElementById("modalHighlights").innerHTML = project.highlights
    .map((h) => `<li>${h}</li>`)
    .join("");

  document.getElementById("modalStack").innerHTML = project.stack
    .map((s) => `<span class="skill-chip"><span class="cyan-dot"></span>${s}</span>`)
    .join("");

  document.getElementById("modalActions").innerHTML = project.repoUrl
    ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="magnetic-link-primary">Open GitHub Repository ↗</a>`
    : `<a href="#contact" class="magnetic-link-primary" id="modalContactLink">Request Walkthrough ↗</a>`;

  const contactLink = document.getElementById("modalContactLink");
  if (contactLink) {
    contactLink.addEventListener("click", closeProjectModal);
  }

  projectModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  projectModal.hidden = true;
  document.body.style.overflow = "";
}

function openCertModal(certId) {
  const cert = CERTIFICATES.find((c) => c.id === certId);
  if (!cert) return;

  const img = document.getElementById("certModalImg");
  img.src = cert.image;
  img.alt = `${cert.title} certificate`;
  document.getElementById("certModalIssuer").textContent = cert.issuer;
  document.getElementById("certModalDate").textContent = cert.date;
  document.getElementById("certModalTitle").textContent = cert.title;
  document.getElementById("certModalNote").textContent = cert.note;

  document.getElementById("certModalMeta").innerHTML = `
    <span class="tech-pill">${cert.badge}</span>
    <span class="tech-pill">ID: ${cert.credentialId}</span>
  `;

  document.getElementById("certModalActions").innerHTML = `
    <a href="${cert.pdf}" target="_blank" rel="noopener noreferrer" class="magnetic-link-primary">Open Original PDF ↗</a>
    ${
      cert.verifyUrl
        ? `<a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="magnetic-link-outline">Verify Credential ↗</a>`
        : ""
    }
  `;

  certModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCertModal() {
  certModal.hidden = true;
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  const modalBtn = e.target.closest(".open-modal-btn, [data-open-project]");
  if (modalBtn) {
    openProjectModal(modalBtn.dataset.id || modalBtn.dataset.openProject);
    return;
  }
  const certBtn = e.target.closest("[data-open-cert]");
  if (certBtn) {
    openCertModal(certBtn.dataset.openCert);
  }
});

document.getElementById("modalClose").addEventListener("click", closeProjectModal);
projectModal.addEventListener("click", (e) => {
  if (e.target === projectModal) closeProjectModal();
});
document.getElementById("certModalClose").addEventListener("click", closeCertModal);
certModal.addEventListener("click", (e) => {
  if (e.target === certModal) closeCertModal();
});

// Filters
document.getElementById("skillTierFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".pill-filter");
  if (!btn) return;
  document.querySelectorAll("#skillTierFilters .pill-filter").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderSkills(btn.dataset.tier);
});

document.getElementById("projectFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".pill-filter");
  if (!btn) return;
  document.querySelectorAll("#projectFilters .pill-filter").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.filter);
});

document.getElementById("certFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".pill-filter");
  if (!btn) return;
  document.querySelectorAll("#certFilters .pill-filter").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderCertificates(btn.dataset.certFilter);
});

// Theme toggle
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
let storedTheme = null;
try {
  storedTheme = localStorage.getItem("nk_theme_v2");
} catch {}
if (storedTheme === "light") htmlEl.classList.remove("dark");
if (storedTheme === "dark") htmlEl.classList.add("dark");

function updateThemeAria() {
  const isDark = htmlEl.classList.contains("dark");
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
}
updateThemeAria();

function toggleTheme() {
  htmlEl.classList.toggle("dark");
  try {
    localStorage.setItem("nk_theme_v2", htmlEl.classList.contains("dark") ? "dark" : "light");
  } catch {}
  updateThemeAria();
}
themeToggle.addEventListener("click", toggleTheme);

// Scroll progress & active nav highlight
const siteHeader = document.getElementById("siteHeader");
const scrollProgress = document.getElementById("scrollProgress");
const sections = ["about", "skills", "projects", "experience", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function handleScroll() {
  const scrollY = window.scrollY;
  siteHeader.classList.toggle("scrolled", scrollY > 18);

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, Math.round((scrollY / maxScroll) * 100)) : 0;
  scrollProgress.style.width = `${pct}%`;
  scrollProgress.setAttribute("aria-valuenow", String(pct));

  let activeId = "";
  for (const sec of sections) {
    if (scrollY + 140 >= sec.offsetTop) activeId = sec.id;
  }
  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === activeId);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
function closeMobileMenu() {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}
menuToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", closeMobileMenu);
});
document.addEventListener("click", (e) => {
  if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && e.target !== menuToggle) {
    closeMobileMenu();
  }
});

// Command Palette (⌘K)
const COMMANDS = [
  { label: "Go to Home", group: "Navigate", run: () => smoothScrollToHash("#hero") },
  { label: "Go to About", group: "Navigate", run: () => smoothScrollToHash("#about") },
  { label: "Go to Skills", group: "Navigate", run: () => smoothScrollToHash("#skills") },
  { label: "Go to Projects", group: "Navigate", run: () => smoothScrollToHash("#projects") },
  { label: "Go to Experience & Education", group: "Navigate", run: () => smoothScrollToHash("#experience") },
  { label: "Go to Contact", group: "Navigate", run: () => smoothScrollToHash("#contact") },
  { label: "Toggle Light / Dark Theme", group: "Action", run: toggleTheme },
  { label: "Copy Email (Navanethank123@gmail.com)", group: "Action", run: () => copyEmail("Navanethank123@gmail.com") },
  { label: "Open GitHub Profile", group: "External", run: () => window.open("https://github.com/Navanethank", "_blank") },
  { label: "Open LinkedIn Profile", group: "External", run: () => window.open("https://www.linkedin.com/in/navanethan-k-5445702a5", "_blank") },
  ...PROJECTS.map((p) => ({
    label: `Inspect: ${p.title}`,
    group: "Project",
    run: () => openProjectModal(p.id)
  })),
  ...CERTIFICATES.map((c) => ({
    label: `Certificate: ${c.title}`,
    group: "Credential",
    run: () => openCertModal(c.id)
  }))
];

const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");
let filteredCmds = [];
let activeCmdIndex = 0;

function renderCmdList(query = "") {
  const q = query.trim().toLowerCase();
  filteredCmds = COMMANDS.filter(
    (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
  );
  activeCmdIndex = 0;

  if (filteredCmds.length === 0) {
    cmdList.innerHTML = `<div class="cmd-empty">No matching commands for "${query.replace(/</g, "&lt;")}"</div>`;
    return;
  }

  cmdList.innerHTML = filteredCmds
    .map(
      (item, idx) => `
      <button type="button" class="cmd-item ${idx === 0 ? "selected" : ""}" data-filtered-idx="${idx}">
        <span>${item.label}</span>
        <small>${item.group}</small>
      </button>`
    )
    .join("");
}

function updateCmdSelection(nextIdx) {
  if (!filteredCmds.length) return;
  activeCmdIndex = (nextIdx + filteredCmds.length) % filteredCmds.length;
  const items = cmdList.querySelectorAll(".cmd-item");
  items.forEach((el, idx) => {
    const isSel = idx === activeCmdIndex;
    el.classList.toggle("selected", isSel);
    if (isSel) el.scrollIntoView({ block: "nearest" });
  });
}

function openCmdPalette() {
  cmdInput.value = "";
  renderCmdList("");
  cmdModal.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => cmdInput.focus(), 10);
}

function closeCmdPalette() {
  cmdModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("cmdOpenBtn").addEventListener("click", openCmdPalette);
cmdInput.addEventListener("input", (e) => renderCmdList(e.target.value));
cmdInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    updateCmdSelection(activeCmdIndex + 1);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    updateCmdSelection(activeCmdIndex - 1);
  } else if (e.key === "Enter" && filteredCmds[activeCmdIndex]) {
    e.preventDefault();
    const cmd = filteredCmds[activeCmdIndex];
    closeCmdPalette();
    cmd.run();
  }
});

cmdList.addEventListener("click", (e) => {
  const btn = e.target.closest(".cmd-item");
  if (!btn) return;
  const cmd = filteredCmds[Number(btn.dataset.filteredIdx)];
  closeCmdPalette();
  if (cmd) cmd.run();
});
cmdModal.addEventListener("click", (e) => {
  if (e.target === cmdModal) closeCmdPalette();
});

document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdModal.hidden) openCmdPalette();
    else closeCmdPalette();
  } else if (e.key === "Escape") {
    closeMobileMenu();
    if (!cmdModal.hidden) closeCmdPalette();
    if (!projectModal.hidden) closeProjectModal();
    if (!certModal.hidden) closeCertModal();
  }
});

// Copy email & contact form
async function copyEmail(email) {
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Copied ${email}`);
  } catch {
    window.location.href = `mailto:${email}`;
  }
}

document.querySelectorAll(".copy-email-btn").forEach((btn) => {
  btn.addEventListener("click", () => copyEmail(btn.dataset.email));
});

const contactForm = document.getElementById("contactForm");
function buildContactBody() {
  const fd = new FormData(contactForm);
  const name = fd.get("name") || "Visitor";
  const email = fd.get("email") || "";
  const msg = fd.get("message") || "";
  return {
    subject: `Portfolio Inquiry from ${name}`,
    body: `Hi Navanethan,\n\n${msg}\n\nFrom: ${name}${email ? ` (${email})` : ""}`
  };
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const { subject, body } = buildContactBody();
  window.location.href = `mailto:Navanethank123@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  showToast("Opening email client...");
});

document.getElementById("gmailComposeBtn").addEventListener("click", () => {
  const { subject, body } = buildContactBody();
  window.open(
    `https://mail.google.com/mail/?view=cm&fs=1&to=Navanethank123@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    "_blank",
    "noopener,noreferrer"
  );
});

// Optional live GitHub repo count sync
fetch("https://api.github.com/users/Navanethank")
  .then((r) => (r.ok ? r.json() : null))
  .then((u) => {
    if (u && typeof u.public_repos === "number") {
      document.getElementById("heroRepoCount").textContent = String(u.public_repos);
    }
  })
  .catch(() => {});

// Smooth, slightly slower inertial scroll & anchor easing
let wheelAnimId = null;
let anchorAnimId = null;
let currentScrollY = window.scrollY;
let targetScrollY = window.scrollY;

function cancelAllScrollAnims() {
  if (wheelAnimId) {
    cancelAnimationFrame(wheelAnimId);
    wheelAnimId = null;
  }
  if (anchorAnimId) {
    cancelAnimationFrame(anchorAnimId);
    anchorAnimId = null;
  }
  currentScrollY = window.scrollY;
  targetScrollY = window.scrollY;
}

function smoothScrollToY(destY, duration = 1050) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const clamped = Math.min(Math.max(0, destY), maxY);
  if (prefersReduced) {
    window.scrollTo(0, clamped);
    return;
  }

  cancelAllScrollAnims();
  const startY = window.scrollY;
  const delta = clamped - startY;
  if (Math.abs(delta) < 1) return;

  const startTime = performance.now();
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const nextY = startY + delta * easeInOutCubic(progress);
    window.scrollTo(0, nextY);
    currentScrollY = nextY;
    targetScrollY = nextY;
    if (progress < 1) {
      anchorAnimId = requestAnimationFrame(step);
    } else {
      anchorAnimId = null;
    }
  }
  anchorAnimId = requestAnimationFrame(step);
}

function smoothScrollToHash(hash) {
  if (!hash || !hash.startsWith("#")) return;
  const target = document.querySelector(hash);
  if (!target) return;
  const offset = hash === "#hero" ? 0 : 76;
  const dest = target.getBoundingClientRect().top + window.scrollY - offset;
  try {
    history.replaceState(null, "", hash);
  } catch {}
  smoothScrollToY(dest, 1050);
}

function initSmoothScroll() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    if (document.querySelector(href)) {
      e.preventDefault();
      smoothScrollToHash(href);
    }
  });

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (prefersReduced || !isFinePointer) return;

  function stepWheel() {
    const diff = targetScrollY - currentScrollY;
    if (Math.abs(diff) < 0.35) {
      currentScrollY = targetScrollY;
      window.scrollTo(0, targetScrollY);
      wheelAnimId = null;
      return;
    }
    currentScrollY += diff * 0.068;
    window.scrollTo(0, currentScrollY);
    wheelAnimId = requestAnimationFrame(stepWheel);
  }

  window.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.metaKey) return;
      if (!projectModal.hidden || !certModal.hidden || !cmdModal.hidden) return;
      if (e.target.closest(".modal-dialog, .cmd-list, .nav-links.open")) return;

      e.preventDefault();
      if (anchorAnimId) {
        cancelAnimationFrame(anchorAnimId);
        anchorAnimId = null;
      }
      if (!wheelAnimId) {
        currentScrollY = window.scrollY;
        targetScrollY = window.scrollY;
      }
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      targetScrollY = Math.min(Math.max(0, targetScrollY + delta * 0.85), maxY);
      if (!wheelAnimId) {
        wheelAnimId = requestAnimationFrame(stepWheel);
      }
    },
    { passive: false }
  );

  window.addEventListener("pointerdown", cancelAllScrollAnims, { passive: true });
  window.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
      if (anchorAnimId || wheelAnimId) cancelAllScrollAnims();
    }
  });
}

// Subtle section reveals
function initReveals() {
  const targets = document.querySelectorAll(
    ".two-col-split, .evidence-strip, .skills-bento-grid, #featuredProjectMount, .projects-grid-3, .certs-block, .contact-split"
  );
  if (!("IntersectionObserver" in window)) return;

  targets.forEach((el) => el.setAttribute("data-reveal", ""));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  targets.forEach((el) => observer.observe(el));
}

// Layer 1: Fixed full-viewport constellation particle network (#particle-background)
function initParticleBackground() {
  const canvas = document.getElementById("particle-background");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let mouse = { x: -9999, y: -9999 };
  let animId = null;

  function createParticles() {
    const isMobile = width < 768;
    const count = isMobile ? 48 : Math.min(95, Math.max(60, Math.round((width * height) / 15500)));
    const darkPalette = ["#ecfdf5", "#34d399", "#2dd4bf"];
    const lightPalette = ["#334155", "#047857", "#0d9488"];
    const palette = document.documentElement.classList.contains("dark") ? darkPalette : lightPalette;

    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.3 + Math.random() * 1.5,
      colorIdx: i % 3,
      color: palette[i % 3]
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
  }

  function drawFrame() {
    const isDark = document.documentElement.classList.contains("dark");
    const darkPalette = ["#ecfdf5", "#34d399", "#2dd4bf"];
    const lightPalette = ["#475569", "#047857", "#0d9488"];
    const palette = isDark ? darkPalette : lightPalette;
    const linkDist = width < 768 ? 110 : 148;
    const mouseDist = 175;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!prefersReduced) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.min(Math.max(p.x, 0), width);
        p.y = Math.min(Math.max(p.y, 0), height);
      }

      // Proximity constellation lines
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < linkDist * linkDist) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / linkDist) * (isDark ? 0.24 : 0.16);
          ctx.strokeStyle = isDark
            ? `rgba(110, 231, 183, ${alpha.toFixed(3)})`
            : `rgba(15, 118, 110, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      // Subtle interactive cursor links
      if (mouse.x > 0 && mouse.y > 0) {
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        if (mDistSq < mouseDist * mouseDist) {
          const mDist = Math.sqrt(mDistSq);
          const mAlpha = (1 - mDist / mouseDist) * (isDark ? 0.36 : 0.24);
          ctx.strokeStyle = isDark
            ? `rgba(52, 211, 153, ${mAlpha.toFixed(3)})`
            : `rgba(4, 120, 87, ${mAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = palette[p.colorIdx];
      ctx.globalAlpha = isDark ? 0.78 : 0.58;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (!prefersReduced) {
      animId = requestAnimationFrame(drawFrame);
    }
  }

  window.addEventListener("resize", () => {
    resize();
    if (prefersReduced) drawFrame();
  }, { passive: true });

  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  }, { passive: true });

  resize();
  drawFrame();
}

// Layer 2: Hero-scoped rotating 3D point-cloud globe (#globe-background)
function initHeroGlobe() {
  const hero = document.getElementById("hero");
  const canvas = document.getElementById("globe-background");
  if (!hero || !canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rotY = 0;
  let targetTiltX = 0.24;
  let currentTiltX = 0.24;
  let inView = true;
  let animId = null;

  // Build 3D Fibonacci sphere points + neighbor edge indices
  const numPts = 210;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points = [];
  for (let i = 0; i < numPts; i++) {
    const y = 1 - (i / (numPts - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    points.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY
    });
  }

  const edges = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const dz = points[i].z - points[j].z;
      if (dx * dx + dy * dy + dz * dz < 0.13) {
        edges.push([i, j]);
      }
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function render() {
    if (!inView && !prefersReduced) {
      animId = null;
      return;
    }

    const isDark = document.documentElement.classList.contains("dark");
    ctx.clearRect(0, 0, width, height);

    if (!prefersReduced) {
      rotY += 0.0022;
      currentTiltX += (targetTiltX - currentTiltX) * 0.04;
    }

    const cx = width * 0.52;
    const cy = height * 0.48;
    const radius = Math.min(width, height) * (width < 768 ? 0.34 : 0.38);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(currentTiltX);
    const sinX = Math.sin(currentTiltX);

    const projected = points.map((pt) => {
      // Rotate around Y then tilt around X
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;
      const perspective = 2.6 / (2.6 - z2 * 0.85);
      return {
        sx: cx + x1 * radius * perspective,
        sy: cy + y2 * radius * perspective,
        z: z2
      };
    });

    // Draw subtle geodesic wireframe mesh
    for (let e = 0; e < edges.length; e++) {
      const a = projected[edges[e][0]];
      const b = projected[edges[e][1]];
      const avgZ = (a.z + b.z) * 0.5;
      if (avgZ < -0.55) continue;
      const alpha = ((avgZ + 1) * 0.5) * (isDark ? 0.15 : 0.09);
      ctx.strokeStyle = isDark
        ? `rgba(52, 211, 153, ${alpha.toFixed(3)})`
        : `rgba(5, 150, 105, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }

    // Draw 3D sphere points
    for (let i = 0; i < projected.length; i++) {
      const p = projected[i];
      const depth = (p.z + 1) * 0.5;
      const alpha = (0.08 + depth * 0.34) * (isDark ? 1 : 0.75);
      ctx.fillStyle = i % 3 === 0
        ? (isDark ? `rgba(45, 212, 191, ${alpha.toFixed(3)})` : `rgba(13, 148, 136, ${alpha.toFixed(3)})`)
        : (isDark ? `rgba(52, 211, 153, ${alpha.toFixed(3)})` : `rgba(4, 120, 87, ${alpha.toFixed(3)})`);
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, 1 + depth * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!prefersReduced) {
      animId = requestAnimationFrame(render);
    }
  }

  window.addEventListener("resize", () => {
    resize();
    if (prefersReduced) render();
  }, { passive: true });

  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    const normY = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    targetTiltX = 0.24 + normY * 0.28;
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView && !animId && !prefersReduced) {
        animId = requestAnimationFrame(render);
      }
    }, { threshold: 0.02 });
    obs.observe(hero);
  }

  resize();
  render();
}

// Init
document.getElementById("yearNow").textContent = String(new Date().getFullYear());
renderMarquee();
renderSkills("all");
renderProjects("all");
renderCertificates("all");
initParticleBackground();
initHeroGlobe();
initSmoothScroll();
initReveals();
