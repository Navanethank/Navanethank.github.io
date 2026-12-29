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
              <stop offset="0%" stop-color="#8ba2b8" stop-opacity="0.28" />
              <stop offset="100%" stop-color="#8ba2b8" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          <path d="M4 42 C35 34, 65 14, 98 20 C130 26, 160 8, 195 15 L236 10 L236 52 L4 52 Z" fill="url(#churnArea)" />
          <path d="M4 42 C35 34, 65 14, 98 20 C130 26, 160 8, 195 15 L236 10" stroke="#8ba2b8" stroke-width="2" />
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
          <path d="M4 44 L44 36 L82 28 L120 14 L158 22 L198 11 L236 18" stroke="#6f89a2" stroke-width="2" />
          <circle cx="120" cy="14" r="3.5" fill="#9db4c8" />
          <circle cx="198" cy="11" r="3.5" fill="#8ba2b8" />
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
      if (e.target.closest(".modal-dialog, .cmd-list, .nav-links.open, .astro-chat-log")) return;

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
    const darkPalette = ["#cbd5e1", "#8ba2b8", "#64748b"];
    const lightPalette = ["#475569", "#64748b", "#334155"];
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
    const darkPalette = ["#cbd5e1", "#8ba2b8", "#64748b"];
    const lightPalette = ["#475569", "#64748b", "#334155"];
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
          const alpha = (1 - dist / linkDist) * (isDark ? 0.16 : 0.12);
          ctx.strokeStyle = isDark
            ? `rgba(148, 163, 184, ${alpha.toFixed(3)})`
            : `rgba(100, 116, 139, ${alpha.toFixed(3)})`;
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
          const mAlpha = (1 - mDist / mouseDist) * (isDark ? 0.28 : 0.2);
          ctx.strokeStyle = isDark
            ? `rgba(157, 180, 200, ${mAlpha.toFixed(3)})`
            : `rgba(51, 65, 85, ${mAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = palette[p.colorIdx];
      ctx.globalAlpha = isDark ? 0.62 : 0.48;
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

    const cx = width * 0.5;
    const cy = height * 0.5;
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
      const alpha = ((avgZ + 1) * 0.5) * (isDark ? 0.13 : 0.08);
      ctx.strokeStyle = isDark
        ? `rgba(148, 163, 184, ${alpha.toFixed(3)})`
        : `rgba(71, 85, 105, ${alpha.toFixed(3)})`;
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
      const alpha = (0.07 + depth * 0.28) * (isDark ? 1 : 0.72);
      ctx.fillStyle = i % 3 === 0
        ? (isDark ? `rgba(203, 213, 225, ${alpha.toFixed(3)})` : `rgba(51, 65, 85, ${alpha.toFixed(3)})`)
        : (isDark ? `rgba(139, 162, 184, ${alpha.toFixed(3)})` : `rgba(91, 115, 140, ${alpha.toFixed(3)})`);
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

// Layer 3: Waypoint-Driven 3D Bot (#astroBotDock) — serpentine pathing, gutter hops, Iron Man vertical boosters & click-to-chat
function initAstroBot() {
  const dock = document.getElementById("astroBotDock");
  const stageWrap = document.getElementById("astroStageWrap");
  const botBtn = document.getElementById("astroBotBtn");
  const floatRig = document.getElementById("astroFloatRig");
  const tiltRig = document.getElementById("astroTiltRig");
  const headRig = document.getElementById("astroHeadRig");
  const eyeTrack = document.getElementById("astroEyeTrack");
  const legL = document.getElementById("astroLegL");
  const legR = document.getElementById("astroLegR");
  const armL = document.getElementById("astroArmL");
  const armR = document.getElementById("astroArmR");
  const floorShadow = botBtn ? botBtn.querySelector(".astro-floor-shadow") : null;
  const sparkLayer = document.getElementById("astroSparkLayer");
  const bubble = document.getElementById("astroBotBubble");
  const bubbleBadge = document.getElementById("astroBubbleBadge");
  const bubbleClose = document.getElementById("astroBubbleClose");
  const chatLog = document.getElementById("astroChatLog");
  const chatForm = document.getElementById("astroChatForm");
  const chatInput = document.getElementById("astroChatInput");
  const minBtn = document.getElementById("astroMinBtn");
  const restoreBtn = document.getElementById("astroRestoreBtn");
  if (!dock || !stageWrap || !botBtn || !floatRig || !tiltRig || !headRig || !eyeTrack || !legL || !legR || !armL || !armR) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const CONTAINER_SELECTOR = [
    ".hero-metrics-bar",
    ".pillar-card",
    ".evidence-card",
    ".marquee-wrap",
    ".skill-bento-card",
    ".featured-project-card",
    ".project-card-surface",
    ".timeline-entry",
    ".cert-card",
    ".contact-card",
    ".footer-bottom"
  ].join(", ");

  let curX = 0;
  let curY = 0;
  let curBodyRx = 0;
  let curBodyRy = 0;
  let curHeadRx = 2;
  let curHeadRy = 0;
  let idleLookRx = 2;
  let idleLookRy = 0;
  let pointerX = 0;
  let pointerY = 0;
  let hasPointer = false;

  let walkPhase = 0;
  let strideStrength = 0;
  let isWalking = false;
  let isHopping = false;
  let isRocketFlight = false;
  let flightDir = 0; // -1 ascending, +1 descending
  let isHoveringBot = false;
  let facingDir = 1; // +1 right, -1 left
  let curTiltZ = 0;

  let waypointQueue = [];
  let activeWp = null;
  let heroWingSide = 1;
  let tourCycleCount = 0;

  let animRaf = null;
  let lastFrameAt = 0;
  let lastSparkAt = 0;
  let blinkTimer = null;
  let reactTimer = null;
  let landTimer = null;
  let wanderTimer = null;
  let scrollSyncTimer = null;
  let isMinimized = false;
  let currentContainer = null;
  let hasGreeted = false;

  function getContainerLabel(el) {
    if (!el) return "the page";
    if (el.classList.contains("hero-metrics-bar")) return "Hero Highlights";
    if (el.classList.contains("marquee-wrap")) return "Tech Stack Stream";
    if (el.classList.contains("contact-card")) return "Contact Form";
    if (el.classList.contains("footer-bottom")) return "Page Footer";
    const h = el.querySelector("h3, .ev-src");
    return h ? h.textContent.trim().replace(/\s*↗\s*$/, "") : "a portfolio card";
  }

  function updateBubblePlacement(stageX, stageViewportTop) {
    if (!bubble) return;
    const w = stageWrap.offsetWidth || 146;
    const viewW = document.documentElement.clientWidth || window.innerWidth;
    const bubbleW = Math.min(315, viewW - 24);
    const idealLeft = (w - bubbleW) * 0.5;
    const minLeft = 12 - stageX;
    const maxLeft = viewW - 12 - bubbleW - stageX;
    const clampedLeft = Math.max(minLeft, Math.min(maxLeft, idealLeft));

    bubble.style.left = `${clampedLeft.toFixed(1)}px`;
    bubble.style.right = "auto";
    bubble.classList.toggle("bubble-below", stageViewportTop < 330);
  }

  function getContainerBounds(el) {
    const r = el.getBoundingClientRect();
    const w = stageWrap.offsetWidth || 146;
    const h = stageWrap.offsetHeight || 178;
    const viewW = document.documentElement.clientWidth || window.innerWidth;
    // Align dark sneaker soles (SVG y=195 of 220) cleanly onto the container's top border
    const soleOffset = h * (195 / 220);
    const minX = Math.max(10, Math.min(viewW - w - 10, r.left + window.scrollX + 10));
    const maxX = Math.max(minX, Math.min(viewW - w - 10, r.right + window.scrollX - w - 10));
    const y = Math.max(76, r.top + window.scrollY - soleOffset + 2);
    return { minX, maxX, y, width: r.width, w, cx: r.left + window.scrollX + r.width * 0.5 };
  }

  // Pick safe resting zones that keep centered Hero CTAs and timeline text unobstructed
  function getSafeRestX(el, approachSide = 0) {
    const b = getContainerBounds(el);
    const span = b.maxX - b.minX;
    if (span <= 8) return b.minX;

    if (el.classList.contains("hero-metrics-bar")) {
      return approachSide < 0 || heroWingSide < 0
        ? b.minX + span * 0.08
        : b.minX + span * 0.92;
    }
    if (el.classList.contains("timeline-entry")) {
      return b.minX + span * 0.86;
    }
    if (el.classList.contains("marquee-wrap")) {
      return approachSide < 0 ? b.minX + span * 0.16 : b.minX + span * 0.84;
    }
    if (el.classList.contains("featured-project-card")) {
      return approachSide < 0 ? b.minX + span * 0.2 : b.minX + span * 0.82;
    }
    if (el.classList.contains("contact-card")) {
      return approachSide < 0 ? b.minX + span * 0.22 : b.minX + span * 0.8;
    }
    if (el.classList.contains("footer-bottom")) {
      return approachSide < 0 ? b.minX + span * 0.25 : b.minX + span * 0.78;
    }
    const ratio = approachSide < 0 ? 0.34 : approachSide > 0 ? 0.66 : 0.5;
    return b.minX + span * ratio;
  }

  function clearWander() {
    clearTimeout(wanderTimer);
    wanderTimer = null;
  }

  function isChatOpen() {
    return Boolean(bubble && !bubble.hidden);
  }

  function getAllContainers() {
    return Array.from(document.querySelectorAll(CONTAINER_SELECTOR)).filter((el) => el.offsetParent !== null);
  }

  // Arrange containers into clean horizontal rows & serpentine tour order (L->R, drop down, R->L, drop down...)
  function buildSerpentineTour(inViewOnly = true) {
    const all = getAllContainers();
    if (!all.length) return [];

    let pool = all;
    if (inViewOnly) {
      const visible = all.filter((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 64 && r.top < window.innerHeight - 24;
      });
      if (visible.length) pool = visible;
    }

    const items = pool.map((el) => {
      const b = getContainerBounds(el);
      return { el, y: b.y, cx: b.cx };
    });
    items.sort((a, b) => a.y - b.y || a.cx - b.cx);

    const rows = [];
    for (const item of items) {
      const lastRow = rows[rows.length - 1];
      if (!lastRow || Math.abs(item.y - lastRow[0].y) > 34) {
        rows.push([item]);
      } else {
        lastRow.push(item);
      }
    }

    const ordered = [];
    rows.forEach((row, rowIdx) => {
      row.sort((a, b) => (rowIdx % 2 === 0 ? a.cx - b.cx : b.cx - a.cx));
      row.forEach((item) => ordered.push(item.el));
    });
    return ordered;
  }

  function pickNextTourContainer(strictInView = false) {
    const tour = buildSerpentineTour(true);
    if (!tour.length) return null;

    if (strictInView) {
      const firstOther = tour.find((el) => el !== currentContainer);
      return firstOther || tour[0];
    }

    if (currentContainer) {
      const idx = tour.indexOf(currentContainer);
      if (idx !== -1) {
        if (tour.length > 1) {
          const nextIdx = (idx + 1) % tour.length;
          if (nextIdx === 0) tourCycleCount += 1;
          return tour[nextIdx];
        }
        tourCycleCount += 1;
        return currentContainer;
      }
    }
    return tour[0];
  }

  function buildFlightBezier(x0, y0, x3, y3, containerEl, outerReturnSweep = false) {
    const dx = x3 - x0;
    const dy = y3 - y0;
    const dist = Math.hypot(dx, dy);
    const absDy = Math.abs(dy);
    const viewW = document.documentElement.clientWidth || window.innerWidth;
    const botW = stageWrap.offsetWidth || 146;

    let c1x = x0 + dx * 0.16;
    let c2x = x3 - dx * 0.08;

    // When returning back up to the top of a section grid, arc gracefully around the outer left/right corridor
    if (outerReturnSweep && dy < -90) {
      const flankRight = tourCycleCount % 2 === 0;
      const flankX = flankRight ? Math.max(x0, x3, viewW - botW - 18) : Math.min(x0, x3, 18);
      c1x = Math.max(12, Math.min(viewW - botW - 12, flankX));
      c2x = c1x;
    }

    const c1y =
      dy < 0
        ? y0 - Math.min(92, Math.max(46, absDy * 0.25))
        : y0 - Math.min(54, Math.max(28, absDy * 0.16));
    const c2y = y3 - Math.min(72, Math.max(36, absDy * 0.2));

    // Slower, cinematic flight pacing (~1.45s to ~3.2s depending on travel distance)
    const duration = Math.max(1450, Math.min(3200, 1080 + dist * 2.45));
    return {
      kind: "fly",
      p0: { x: x0, y: y0 },
      c1: { x: c1x, y: c1y },
      c2: { x: c2x, y: c2y },
      p3: { x: x3, y: y3 },
      elapsed: 0,
      duration,
      container: containerEl
    };
  }

  // Append slow multi-stop strolls + curious inspection pauses along wide container ledges
  function appendScenicLedgeWalk(queue, el, startX, endX, y) {
    const span = endX - startX;
    if (Math.abs(span) < 16) return;

    const isWide = Math.abs(span) >= 135;
    if (isWide && !el.classList.contains("hero-metrics-bar")) {
      const midX = startX + span * 0.52;
      queue.push({ kind: "walk", x: midX, y, speed: 34 });
      queue.push({ kind: "pause", elapsed: 0, duration: 680, lookRy: span > 0 ? 12 : -12, lookRx: 4 });
      queue.push({ kind: "walk", x: endX, y, speed: 34 });
    } else {
      queue.push({ kind: "walk", x: endX, y, speed: 36 });
    }
  }

  function planPathTo(nextEl) {
    if (!nextEl || !nextEl.isConnected) return [];

    const b = getContainerBounds(nextEl);
    const span = b.maxX - b.minX;
    const queue = [];

    // Case 1: Single visible container patrol (e.g. Hero Highlights outer wings <-> center-adjacent walks + sweeping air arc)
    if (nextEl === currentContainer) {
      if (nextEl.classList.contains("hero-metrics-bar")) {
        const onRightHalf = curX > b.minX + span * 0.5;
        heroWingSide = onRightHalf ? -1 : 1;
        const outerEdge = onRightHalf ? b.minX + span * 0.94 : b.minX + span * 0.06;
        const oppOuter = onRightHalf ? b.minX + span * 0.06 : b.minX + span * 0.94;
        const oppInner = onRightHalf ? b.minX + span * 0.2 : b.minX + span * 0.8;

        // First stroll slowly out to the outer wing corner, pause & glance, fly high over centered Hero CTAs, then stroll along opposite wing
        const shouldWalkOut = Math.abs(outerEdge - curX) > 12;
        const launchFromX = shouldWalkOut ? outerEdge : curX;
        if (shouldWalkOut) {
          queue.push({ kind: "walk", x: outerEdge, y: b.y, speed: 34 });
          queue.push({ kind: "pause", elapsed: 0, duration: 650, lookRy: onRightHalf ? -12 : 12, lookRx: 2 });
        }
        const flight = buildFlightBezier(launchFromX, b.y, oppOuter, b.y, nextEl, false);
        flight.c1.y = b.y - 105;
        flight.c2.y = b.y - 105;
        flight.duration = Math.max(1650, Math.min(2700, 1200 + Math.abs(oppOuter - launchFromX) * 1.65));
        queue.push(flight);
        queue.push({ kind: "pause", elapsed: 0, duration: 520, lookRy: onRightHalf ? 10 : -10, lookRx: 3 });
        queue.push({ kind: "walk", x: oppInner, y: b.y, speed: 32 });
        return queue;
      } else if (span >= 40) {
        const nextX = curX > b.minX + span * 0.5 ? b.minX + span * 0.16 : b.minX + span * 0.84;
        appendScenicLedgeWalk(queue, nextEl, curX, nextX, b.y);
        return queue;
      }
      return queue;
    }

    const sameRow = Math.abs(b.y - curY) <= 14;
    const movingRight = b.cx >= curX;

    // Case 2: Adjacent container on the SAME horizontal row -> slow ledge walk to edge -> floaty gutter hop -> slow scenic settle
    if (sameRow && currentContainer && currentContainer.isConnected) {
      const a = getContainerBounds(currentContainer);
      const exitX = movingRight ? a.maxX : a.minX;
      const enterX = movingRight ? b.minX : b.maxX;
      const restX = getSafeRestX(nextEl, movingRight ? -1 : 1);

      if (Math.abs(exitX - curX) > 10) {
        queue.push({ kind: "walk", x: exitX, y: a.y, speed: 40 });
      }
      const hopDist = Math.hypot(enterX - exitX, b.y - a.y);
      queue.push({
        kind: "hop",
        x0: exitX,
        y0: a.y,
        x1: enterX,
        y1: b.y,
        apexHeight: Math.min(24, Math.max(14, hopDist * 0.3)),
        elapsed: 0,
        duration: Math.max(560, Math.min(820, 440 + hopDist * 2.6))
      });
      if (Math.abs(restX - enterX) > 10) {
        appendScenicLedgeWalk(queue, nextEl, enterX, restX, b.y);
      }
      return queue;
    }

    // Case 3: Cross-row / perimeter flight -> walk to departure corner -> slow curved Iron Man flight -> slow scenic patrol on destination
    const entryEdgeX = getSafeRestX(nextEl, movingRight ? -1 : 1);
    const farSideX =
      span >= 95 && !nextEl.classList.contains("timeline-entry") && !nextEl.classList.contains("hero-metrics-bar")
        ? getSafeRestX(nextEl, movingRight ? 1 : -1)
        : entryEdgeX;

    let launchX = curX;
    let launchY = curY;

    const maxFlightGap = Math.max(window.innerHeight * 0.95, 560);
    if (Math.abs(b.y - curY) > maxFlightGap) {
      launchY = b.y > curY ? Math.max(0, window.scrollY - 190) : window.scrollY + window.innerHeight + 70;
      launchX = Math.max(24, Math.min((document.documentElement.clientWidth || 900) - 180, entryEdgeX + (movingRight ? -90 : 90)));
      curX = launchX;
      curY = launchY;
    } else if (currentContainer && currentContainer.isConnected) {
      const a = getContainerBounds(currentContainer);
      const edgeCandidate = Math.max(a.minX, Math.min(a.maxX, movingRight ? a.maxX - 8 : a.minX + 8));
      if (Math.abs(edgeCandidate - curX) > 16 && Math.abs(edgeCandidate - curX) < 360) {
        queue.push({ kind: "walk", x: edgeCandidate, y: a.y, speed: 40 });
        queue.push({ kind: "pause", elapsed: 0, duration: 420, lookRy: movingRight ? 14 : -14, lookRx: b.y < a.y ? 10 : -8 });
        launchX = edgeCandidate;
        launchY = a.y;
      }
    }

    const isLoopUpReturn = b.y < launchY - 90;
    queue.push(buildFlightBezier(launchX, launchY, entryEdgeX, b.y, nextEl, isLoopUpReturn));

    // After touching down on a wide container, calmly stroll partway across its ledge as part of the path
    if (Math.abs(farSideX - entryEdgeX) >= 32) {
      queue.push({ kind: "pause", elapsed: 0, duration: 540, lookRy: farSideX > entryEdgeX ? 10 : -10, lookRx: 2 });
      appendScenicLedgeWalk(queue, nextEl, entryEdgeX, farSideX, b.y);
    }
    return queue;
  }

  function scheduleWander(delayOverride = null) {
    clearWander();
    if (prefersReduced || isMinimized || isHoveringBot || isChatOpen()) return;

    const wait = typeof delayOverride === "number" ? delayOverride : 1650 + Math.random() * 900;
    wanderTimer = setTimeout(() => {
      if (isMinimized || prefersReduced || isHoveringBot || isChatOpen()) return;
      const nextEl = pickNextTourContainer(false);
      if (nextEl) {
        goToContainer(nextEl, false);
      } else {
        idleLookRy = idleLookRy > 0 ? -10 : 10;
        scheduleAnimation();
        scheduleWander();
      }
    }, wait);
  }

  function applyPose(arcLift = 0) {
    stageWrap.style.transform = `translate3d(${curX.toFixed(1)}px, ${(curY - arcLift).toFixed(1)}px, 0)`;
    updateBubblePlacement(curX, curY - window.scrollY);

    if (isRocketFlight || isHopping) {
      legL.style.transform = "";
      legR.style.transform = "";
      armL.style.transform = "";
      armR.style.transform = "";
      floatRig.style.transform = "";
      if (floorShadow) {
        const airborneRatio = isHopping
          ? Math.min(1, arcLift / 26)
          : activeWp && activeWp.kind === "fly"
            ? Math.sin(Math.min(1, activeWp.elapsed / activeWp.duration) * Math.PI)
            : 0.5;
        const shScale = Math.max(0.42, 0.88 - airborneRatio * 0.42);
        floorShadow.style.opacity = Math.max(0.16, 0.72 - airborneRatio * 0.5).toFixed(2);
        floorShadow.style.transform = `translateX(-50%) scale(${shScale.toFixed(3)})`;
      }
    } else {
      const s = strideStrength;
      const sinP = Math.sin(walkPhase);
      const cosP = Math.cos(walkPhase);

      if (s > 0.008) {
        const liftL = Math.max(0, sinP) * 7.8 * s;
        const liftR = Math.max(0, -sinP) * 7.8 * s;
        const swingL = cosP * 18 * s * facingDir;
        const swingR = -cosP * 18 * s * facingDir;
        const stepBounce = Math.abs(sinP) * 3.6 * s;
        const hipRoll = cosP * 2.2 * s;

        legL.style.transform = `translateY(${(-liftL).toFixed(2)}px) rotate(${swingL.toFixed(2)}deg)`;
        legR.style.transform = `translateY(${(-liftR).toFixed(2)}px) rotate(${swingR.toFixed(2)}deg)`;
        armL.style.transform = `rotate(${(-cosP * 13 * s * facingDir).toFixed(2)}deg)`;
        if (!isHoveringBot && !botBtn.classList.contains("is-reacting")) {
          armR.style.transform = `rotate(${(-cosP * 13 * s * facingDir).toFixed(2)}deg)`;
        } else {
          armR.style.transform = "";
        }
        floatRig.style.transform = `translate3d(0, ${(-stepBounce).toFixed(2)}px, 0) rotateZ(${hipRoll.toFixed(2)}deg)`;
        if (floorShadow) {
          const shScale = Math.max(0.76, 1 - stepBounce * 0.035);
          floorShadow.style.opacity = "";
          floorShadow.style.transform = `translateX(-50%) scale(${shScale.toFixed(3)})`;
        }
      } else {
        legL.style.transform = "";
        legR.style.transform = "";
        armL.style.transform = "";
        armR.style.transform = "";
        floatRig.style.transform = "";
        if (floorShadow) {
          floorShadow.style.opacity = "";
          floorShadow.style.transform = "translateX(-50%) scale(1)";
        }
      }
    }

    tiltRig.style.transform = `rotateX(${curBodyRx.toFixed(2)}deg) rotateY(${curBodyRy.toFixed(2)}deg) rotateZ(${curTiltZ.toFixed(2)}deg)`;
    headRig.style.transform = `translateZ(10px) rotateX(${curHeadRx.toFixed(2)}deg) rotateY(${curHeadRy.toFixed(2)}deg)`;
    const totalEyeRx = curBodyRx + curHeadRx;
    const totalEyeRy = curBodyRy + curHeadRy;
    const ex = Math.max(-8, Math.min(8, totalEyeRy * 0.28));
    const ey = Math.max(-5, Math.min(5, -totalEyeRx * 0.24));
    eyeTrack.style.transform = `translate(${ex.toFixed(2)}px, ${ey.toFixed(2)}px)`;
  }

  function spawnJetSpark() {
    if (!sparkLayer || prefersReduced || isMinimized || sparkLayer.childElementCount >= 10) return;
    const w = stageWrap.offsetWidth || 146;
    const h = stageWrap.offsetHeight || 178;
    const xPct = Math.random() < 0.5 ? 0.38 : 0.62;
    const spark = document.createElement("span");
    spark.className = "astro-spark";
    spark.style.left = `${(w * xPct + (Math.random() - 0.5) * 10).toFixed(1)}px`;
    spark.style.top = `${(h * 0.89).toFixed(1)}px`;
    spark.style.setProperty("--sx", `${((Math.random() - 0.5) * 26).toFixed(1)}px`);
    spark.style.setProperty("--sy", `${(flightDir < 0 ? 28 + Math.random() * 20 : 18 + Math.random() * 14).toFixed(1)}px`);
    sparkLayer.appendChild(spark);
    setTimeout(() => spark.remove(), 460);
  }

  function clearFlightClasses() {
    isRocketFlight = false;
    flightDir = 0;
    botBtn.classList.remove("is-rocket-flight", "is-flying-up", "is-flying-down");
  }

  function clearHopClasses() {
    isHopping = false;
    botBtn.classList.remove("is-hopping");
  }

  function clearTrailClasses() {
    botBtn.classList.remove("bot-trail-left", "bot-trail-right");
  }

  function triggerTouchdown() {
    botBtn.classList.remove("is-landing");
    void botBtn.offsetWidth;
    botBtn.classList.add("is-landing");
    clearTimeout(landTimer);
    landTimer = setTimeout(() => botBtn.classList.remove("is-landing"), 320);
  }

  function evalCubicBezier(p0, c1, c2, p3, t) {
    const mt = 1 - t;
    const mt2 = mt * mt;
    const t2 = t * t;
    const x = mt2 * mt * p0.x + 3 * mt2 * t * c1.x + 3 * mt * t2 * c2.x + t2 * t * p3.x;
    const y = mt2 * mt * p0.y + 3 * mt2 * t * c1.y + 3 * mt * t2 * c2.y + t2 * t * p3.y;
    const vx = 3 * mt2 * (c1.x - p0.x) + 6 * mt * t * (c2.x - c1.x) + 3 * t2 * (p3.x - c2.x);
    const vy = 3 * mt2 * (c1.y - p0.y) + 6 * mt * t * (c2.y - c1.y) + 3 * t2 * (p3.y - c2.y);
    return { x, y, vx, vy };
  }

  function tick(now) {
    if (isMinimized || prefersReduced) {
      animRaf = null;
      lastFrameAt = 0;
      return;
    }

    const dt = lastFrameAt ? Math.min(0.05, (now - lastFrameAt) / 1000) : 0.016;
    lastFrameAt = now;

    if (!activeWp && waypointQueue.length) {
      activeWp = waypointQueue.shift();
      if (activeWp.kind === "fly") {
        spawnJetSpark();
      }
    }

    let arcLift = 0;
    let isMoving = Boolean(activeWp);
    let curveVx = 0;

    if (activeWp) {
      if (activeWp.kind === "pause") {
        isWalking = false;
        botBtn.classList.remove("is-walking");
        clearFlightClasses();
        clearHopClasses();
        clearTrailClasses();
        strideStrength += (0 - strideStrength) * Math.min(1, dt * 10);
        if (strideStrength < 0.01) {
          strideStrength = 0;
          walkPhase = 0;
        }
        idleLookRy = activeWp.lookRy;
        idleLookRx = activeWp.lookRx;
        activeWp.elapsed += dt * 1000;
        if (activeWp.elapsed >= activeWp.duration) {
          activeWp = null;
        }
      } else if (activeWp.kind === "walk") {
        clearFlightClasses();
        clearHopClasses();
        const dx = activeWp.x - curX;
        const dy = activeWp.y - curY;
        const dist = Math.hypot(dx, dy);
        if (dist > 1.2) {
          isWalking = true;
          botBtn.classList.add("is-walking");
          if (Math.abs(dx) > 3) facingDir = dx >= 0 ? 1 : -1;
          if (Math.abs(dx) > 5) {
            botBtn.classList.toggle("bot-trail-left", dx > 0);
            botBtn.classList.toggle("bot-trail-right", dx < 0);
          } else {
            clearTrailClasses();
          }
          const easeSpeed = dist < 24 ? activeWp.speed * (0.45 + (dist / 24) * 0.55) : activeWp.speed;
          const step = Math.min(dist, easeSpeed * dt);
          curX += (dx / dist) * step;
          curY += (dy / dist) * step;
          walkPhase += Math.max(4.0, Math.min(6.4, easeSpeed * 0.135)) * dt;
          strideStrength += (1 - strideStrength) * Math.min(1, dt * 9);
        } else {
          curX = activeWp.x;
          curY = activeWp.y;
          isWalking = false;
          botBtn.classList.remove("is-walking");
          activeWp = null;
        }
      } else if (activeWp.kind === "hop") {
        isWalking = false;
        botBtn.classList.remove("is-walking");
        clearFlightClasses();
        isHopping = true;
        botBtn.classList.add("is-hopping");
        strideStrength = 0;
        walkPhase = 0;

        activeWp.elapsed += dt * 1000;
        const u = Math.min(1, activeWp.elapsed / activeWp.duration);
        const p = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        const dir = activeWp.x1 >= activeWp.x0 ? 1 : -1;
        facingDir = dir;
        botBtn.classList.toggle("bot-trail-left", dir > 0);
        botBtn.classList.toggle("bot-trail-right", dir < 0);

        curX = activeWp.x0 + (activeWp.x1 - activeWp.x0) * p;
        curY = activeWp.y0 + (activeWp.y1 - activeWp.y0) * p;
        arcLift = Math.sin(p * Math.PI) * activeWp.apexHeight;

        if (u >= 1) {
          curX = activeWp.x1;
          curY = activeWp.y1;
          arcLift = 0;
          clearHopClasses();
          activeWp = null;
        }
      } else if (activeWp.kind === "fly") {
        isWalking = false;
        botBtn.classList.remove("is-walking");
        clearHopClasses();
        strideStrength = 0;
        walkPhase = 0;

        activeWp.elapsed += dt * 1000;
        const u = Math.min(1, activeWp.elapsed / activeWp.duration);
        const t = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        const pt = evalCubicBezier(activeWp.p0, activeWp.c1, activeWp.c2, activeWp.p3, t);
        curX = pt.x;
        curY = pt.y;
        curveVx = pt.vx;

        if (Math.abs(pt.vx) > 12) {
          facingDir = pt.vx >= 0 ? 1 : -1;
          botBtn.classList.toggle("bot-trail-left", pt.vx > 0);
          botBtn.classList.toggle("bot-trail-right", pt.vx < 0);
        }

        // Dynamic flight attitude: boost upward while climbing (vy < 18) -> switch to hover-brake before landing (vy >= 18)
        isRocketFlight = true;
        flightDir = pt.vy < 18 ? -1 : 1;
        botBtn.classList.add("is-rocket-flight");
        botBtn.classList.toggle("is-flying-up", flightDir < 0);
        botBtn.classList.toggle("is-flying-down", flightDir > 0);

        if (now - lastSparkAt > 92) {
          lastSparkAt = now;
          spawnJetSpark();
        }

        if (u >= 1) {
          curX = activeWp.p3.x;
          curY = activeWp.p3.y;
          clearFlightClasses();
          triggerTouchdown();
          activeWp = null;
        }
      }

      if (!activeWp && !waypointQueue.length) {
        isMoving = false;
        clearTrailClasses();
        idleLookRy = Math.random() < 0.5 ? -8 : 8;
        idleLookRx = 2;
        scheduleWander();
      }
    } else {
      isWalking = false;
      botBtn.classList.remove("is-walking");
      clearTrailClasses();
      strideStrength += (0 - strideStrength) * Math.min(1, dt * 10);
      if (strideStrength < 0.01) {
        strideStrength = 0;
        walkPhase = 0;
      }
    }

    // Body attitude stays purely aligned to locomotion (never tilts toward cursor)
    const goalBodyRx = isRocketFlight
      ? flightDir < 0
        ? 11
        : -8
      : isHopping
        ? 3
        : isWalking
          ? -3
          : 0;
    const goalBodyRy = isRocketFlight
      ? facingDir * 10
      : isHopping
        ? facingDir * 14
        : isWalking
          ? facingDir * 12
          : 0;
    const goalTiltZ = isRocketFlight
      ? Math.max(-10, Math.min(10, (curveVx / 480) * 9))
      : isHopping
        ? facingDir * 3.5
        : 0;

    curBodyRx += (goalBodyRx - curBodyRx) * Math.min(1, dt * 7);
    curBodyRy += (goalBodyRy - curBodyRy) * Math.min(1, dt * 7);
    curTiltZ += (goalTiltZ - curTiltZ) * Math.min(1, dt * 7);

    // Only the head & recessed LED eyes orient toward the mouse pointer
    let goalHeadRx;
    let goalHeadRy;
    if (hasPointer && finePointer && !prefersReduced) {
      const botW = stageWrap.offsetWidth || 146;
      const botH = stageWrap.offsetHeight || 178;
      const headScreenX = curX - window.scrollX + botW * 0.5;
      const headScreenY = curY - arcLift - window.scrollY + botH * 0.38;
      const dx = pointerX - headScreenX;
      const dy = pointerY - headScreenY;
      const focal = 340;
      const worldHeadRy = Math.max(-34, Math.min(34, (Math.atan2(dx, focal) * 180) / Math.PI));
      const worldHeadRx = Math.max(-22, Math.min(24, (-Math.atan2(dy, focal) * 180) / Math.PI));
      goalHeadRy = Math.max(-40, Math.min(40, worldHeadRy - curBodyRy));
      goalHeadRx = Math.max(-28, Math.min(28, worldHeadRx - curBodyRx));
    } else {
      goalHeadRx = isChatOpen()
        ? 1
        : isRocketFlight
          ? flightDir < 0
            ? 5
            : -4
          : isHopping
            ? 2
            : isWalking
              ? -2
              : idleLookRx;
      goalHeadRy = isChatOpen()
        ? 0
        : isRocketFlight || isWalking || isHopping
          ? facingDir * 10
          : idleLookRy;
    }

    const headLerp = Math.min(1, dt * (hasPointer ? 11 : 7));
    curHeadRx += (goalHeadRx - curHeadRx) * headLerp;
    curHeadRy += (goalHeadRy - curHeadRy) * headLerp;

    applyPose(arcLift);

    const needsMore =
      isMoving ||
      Boolean(activeWp) ||
      waypointQueue.length > 0 ||
      strideStrength > 0.01 ||
      Math.abs(goalBodyRx - curBodyRx) > 0.08 ||
      Math.abs(goalBodyRy - curBodyRy) > 0.08 ||
      Math.abs(goalTiltZ - curTiltZ) > 0.08 ||
      Math.abs(goalHeadRx - curHeadRx) > 0.08 ||
      Math.abs(goalHeadRy - curHeadRy) > 0.08;

    if (needsMore) {
      animRaf = requestAnimationFrame(tick);
    } else {
      curBodyRx = goalBodyRx;
      curBodyRy = goalBodyRy;
      curTiltZ = goalTiltZ;
      curHeadRx = goalHeadRx;
      curHeadRy = goalHeadRy;
      applyPose(0);
      animRaf = null;
      lastFrameAt = 0;
    }
  }

  function scheduleAnimation() {
    if (!animRaf && !prefersReduced && !isMinimized) {
      lastFrameAt = 0;
      animRaf = requestAnimationFrame(tick);
    }
  }

  function goToContainer(el, instant = false) {
    if (!el || !el.isConnected || isMinimized) return;

    const prevEl = currentContainer;
    if (prevEl && prevEl !== el) {
      prevEl.removeAttribute("data-bot-perched");
    }
    currentContainer = el;
    currentContainer.setAttribute("data-bot-perched", "true");

    if (instant || prefersReduced) {
      waypointQueue = [];
      activeWp = null;
      const b = getContainerBounds(el);
      const restX = getSafeRestX(el, 0);
      curX = restX;
      curY = b.y;
      isWalking = false;
      clearFlightClasses();
      clearHopClasses();
      clearTrailClasses();
      strideStrength = 0;
      botBtn.classList.remove("is-walking");
      applyPose(0);
      if (!prefersReduced) scheduleWander();
      return;
    }

    // Temporarily restore prevEl reference so planPathTo can read departure edge cleanly
    const savedCur = currentContainer;
    currentContainer = prevEl;
    const nextQueue = planPathTo(el);
    currentContainer = savedCur;

    waypointQueue = nextQueue;
    activeWp = null;
    clearWander();
    if (!waypointQueue.length) {
      scheduleWander();
      return;
    }
    scheduleAnimation();
  }

  function syncVisibleArea(instant = false) {
    if (isMinimized || isChatOpen()) return;
    if (currentContainer && currentContainer.isConnected) {
      const r = currentContainer.getBoundingClientRect();
      if (r.top >= 65 && r.top <= window.innerHeight - 30) {
        if (instant) goToContainer(currentContainer, true);
        return;
      }
    }
    const nextEl = pickNextTourContainer(!instant);
    if (nextEl) goToContainer(nextEl, instant);
  }

  // Track pointer with ONLY the head while keeping hover-pause effortless for clicking
  if (finePointer) {
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        pointerX = e.clientX;
        pointerY = e.clientY;
        hasPointer = true;
        if (!isMinimized && !prefersReduced) scheduleAnimation();
      },
      { passive: true }
    );
    document.addEventListener("mouseleave", () => {
      hasPointer = false;
      if (!isMinimized && !prefersReduced) scheduleAnimation();
    });
    window.addEventListener("blur", () => {
      hasPointer = false;
      if (!isMinimized && !prefersReduced) scheduleAnimation();
    });
    stageWrap.addEventListener("pointerenter", () => {
      isHoveringBot = true;
      clearWander();
      if (!activeWp && !waypointQueue.length) {
        idleLookRx = 0;
        idleLookRy = 0;
        scheduleAnimation();
      }
    });
    stageWrap.addEventListener("pointerleave", () => {
      isHoveringBot = false;
      if (!activeWp && !waypointQueue.length && !isChatOpen()) scheduleWander();
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (isMinimized) return;
      updateBubblePlacement(curX, curY - window.scrollY);
      if (hasPointer && finePointer && !prefersReduced) scheduleAnimation();
      clearTimeout(scrollSyncTimer);
      scrollSyncTimer = setTimeout(() => {
        if (isChatOpen()) return;
        const botViewportTop = curY - window.scrollY;
        if (botViewportTop < -15 || botViewportTop > window.innerHeight - 25) {
          syncVisibleArea(false);
        }
      }, 130);
    },
    { passive: true }
  );

  window.addEventListener(
    "resize",
    () => {
      if (!isMinimized) {
        if (currentContainer && currentContainer.isConnected) {
          goToContainer(currentContainer, true);
        } else {
          syncVisibleArea(true);
        }
      }
    },
    { passive: true }
  );

  ["projectFilters", "certFilters", "skillTierFilters"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", () => {
        setTimeout(() => {
          if (currentContainer && !currentContainer.isConnected) {
            currentContainer = null;
            const nextEl = pickNextTourContainer(true);
            if (nextEl) goToContainer(nextEl, false);
          }
        }, 40);
      });
    }
  });

  // Conversational Mini-Chat Engine grounded in live portfolio data
  function appendMessage(role, text, actions = []) {
    if (!chatLog) return;
    const msg = document.createElement("div");
    msg.className = `astro-msg ${role === "user" ? "astro-msg-user" : "astro-msg-bot"}`;
    const p = document.createElement("div");
    p.textContent = text;
    msg.appendChild(p);

    if (actions.length) {
      const wrap = document.createElement("div");
      wrap.className = "astro-msg-actions";
      actions.forEach((act) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "astro-msg-action";
        btn.textContent = act.label;
        btn.addEventListener("click", () => {
          if (act.projectId) {
            setBubbleOpen(false);
            openProjectModal(act.projectId);
          } else if (act.scroll) {
            setBubbleOpen(false);
            smoothScrollToHash(act.scroll);
          } else if (act.cmd) {
            setBubbleOpen(false);
            openCmdPalette();
          } else if (act.copyEmail) {
            copyEmail("Navanethank123@gmail.com");
          } else if (act.url) {
            window.open(act.url, "_blank", "noopener,noreferrer");
          }
        });
        wrap.appendChild(btn);
      });
      msg.appendChild(wrap);
    }

    chatLog.appendChild(msg);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function buildBotResponse(rawInput) {
    const q = rawInput.trim().toLowerCase();

    if (/^(hi|hello|hey|yo|sup|hola|good\s*(morning|afternoon|evening))\b/.test(q)) {
      return {
        text: `Hi there! I'm ML-BOT — currently taking a stroll near ${getContainerLabel(currentContainer)}. What would you like to explore on Navanethan's portfolio?`,
        actions: [
          { label: "Top ML work →", scroll: "#projects" },
          { label: "Quick Search ⌘K", cmd: true }
        ]
      };
    }

    if (q.includes("how are you") || q.includes("who are you") || q.includes("your name")) {
      return {
        text: "I'm ML-BOT, Navanethan's autonomous 3D companion! I wander freely around his portfolio cards and can tell you all about his ML systems, skills, and credentials.",
        actions: [{ label: "See Capabilities →", scroll: "#skills" }]
      };
    }

    if (q.includes("walk") || q.includes("move") || q.includes("roam") || q.includes("stop") || q.includes("fly")) {
      return {
        text: "I follow your pointer with my head as I patrol along each row of cards, hop cleanly across gaps, and fire my boosters between rows! Close this chat anytime and I'll resume my tour."
      };
    }

    // Specific project lookup
    const projectMap = [
      { keys: ["optisupply", "forecast", "inventory", "demand", "wape", "lightgbm"], id: "optisupply" },
      { keys: ["credit", "risk", "loan", "fastapi"], id: "credit-risk" },
      { keys: ["churn", "netflix", "streamlit"], id: "churn" },
      { keys: ["nebula", "mail", "gmail", "voice"], id: "nebula-mail" },
      { keys: ["fieldsync", "field", "territory", "beat", "sqlite"], id: "fieldsync" },
      { keys: ["priberry", "skill tag", "jd"], id: "priberry" },
      { keys: ["job board", "funnel", "1206", "1,206"], id: "job-board" },
      { keys: ["spam", "email detection", "nltk"], id: "spam-detection" },
      { keys: ["forest", "fire", "algerian"], id: "forest-fire" }
    ];
    for (const entry of projectMap) {
      if (entry.keys.some((k) => q.includes(k))) {
        const p = PROJECTS.find((item) => item.id === entry.id);
        if (p) {
          const metricStr = p.metrics.slice(0, 2).map((m) => `${m.label}: ${m.value}`).join(" · ");
          const actions = [{ label: "Open case study ↗", projectId: p.id }];
          if (p.repoUrl) actions.push({ label: "GitHub Code ↗", url: p.repoUrl });
          return {
            text: `${p.title} — ${p.summary} (${metricStr}).`,
            actions
          };
        }
      }
    }

    if (q.includes("project") || q.includes("work") || q.includes("build") || q.includes("best") || q.includes("top") || q.includes("ml")) {
      return {
        text: "Navanethan has 9 case studies across ML, NLP, analytics, and full-stack AI — led by OptiSupply AI (17.1% WAPE LightGBM quantile forecasting), Credit Risk Intelligence (FastAPI + React + SHAP), and Job Board Funnel Analytics (1,206 records).",
        actions: [
          { label: "Inspect OptiSupply AI ↗", projectId: "optisupply" },
          { label: "All 9 Projects →", scroll: "#projects" }
        ]
      };
    }

    if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language") || q.includes("tool") || q.includes("python") || q.includes("react") || q.includes("sql") || q.includes("docker")) {
      const matched = [];
      SKILL_GROUPS.forEach((g) =>
        g.items.forEach((item) => {
          if (q.includes(item.name.toLowerCase())) matched.push(`${item.name} (${item.tier})`);
        })
      );
      if (matched.length) {
        return {
          text: `Yes — ${matched.join(", ")} is in his stack! Across his builds he combines Python, Pandas, LightGBM/XGBoost, SHAP, FastAPI, Flask, Streamlit, React, TypeScript, SQL/MySQL, and MongoDB.`,
          actions: [{ label: "Filter Skills →", scroll: "#skills" }]
        };
      }
      return {
        text: "Core stack: Python, SQL/MySQL, TypeScript, JavaScript, LightGBM, XGBoost, Scikit-learn, SHAP, Pandas, FastAPI, Flask, Streamlit, React, MongoDB Atlas, SQLite, and Docker.",
        actions: [{ label: "Explore Capabilities →", scroll: "#skills" }]
      };
    }

    if (q.includes("cert") || q.includes("intern") || q.includes("experience") || q.includes("zaalima") || q.includes("coursera") || q.includes("udemy") || q.includes("award")) {
      return {
        text: `He holds ${CERTIFICATES.length} verified certificates & honors — including Zaalima Data Analytics Assessment (Score 49/50), Python Internship at Odugaatech, CodeBind Web Development training, TPT Ideathon 3rd Prize, and Udemy/Coursera credentials.`,
        actions: [{ label: "View Certificates →", scroll: "#certificates" }]
      };
    }

    if (q.includes("who") || q.includes("navanethan") || q.includes("about") || q.includes("educat") || q.includes("cgpa") || q.includes("college") || q.includes("kct") || q.includes("diploma")) {
      return {
        text: "Navanethan K is a B.Tech Information Technology undergraduate at Kumaraguru College of Technology (2023–2027, CGPA 7.2) with a Diploma in CSE from Thiagarajar Polytechnic College, focused on end-to-end ML, explainable AI, and full-stack apps.",
        actions: [{ label: "Read About section →", scroll: "#about" }]
      };
    }

    if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach") || q.includes("github") || q.includes("linkedin") || q.includes("resume")) {
      return {
        text: "You can reach Navanethan directly at Navanethank123@gmail.com, on GitHub (Navanethank), or via LinkedIn — he's open to Data Analyst, ML Engineer, and Full-Stack AI roles.",
        actions: [
          { label: "Copy email", copyEmail: true },
          { label: "Contact form →", scroll: "#contact" },
          { label: "GitHub ↗", url: "https://github.com/Navanethank" }
        ]
      };
    }

    if (q.includes("search") || q.includes("find")) {
      return {
        text: "Want to jump straight to any project, section, or certificate? Open Quick Search anytime with Ctrl+K (⌘K).",
        actions: [{ label: "Open Search ⌘K", cmd: true }]
      };
    }

    return {
      text: "Great question! Try asking me about Navanethan's top ML projects (like OptiSupply AI or Credit Risk), his technical skills, education/CGPA, 16 certifications, or contact info.",
      actions: [
        { label: "Browse Projects →", scroll: "#projects" },
        { label: "Open Search ⌘K", cmd: true }
      ]
    };
  }

  function handleUserMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMessage("user", clean);
    triggerReaction();
    const reply = buildBotResponse(clean);
    setTimeout(() => {
      appendMessage("bot", reply.text, reply.actions || []);
    }, 180);
  }

  function scheduleBlink() {
    if (prefersReduced) return;
    const wait = 2600 + Math.random() * 2500;
    blinkTimer = setTimeout(() => {
      if (!isMinimized && !document.hidden) {
        botBtn.classList.add("is-blinking");
        setTimeout(() => botBtn.classList.remove("is-blinking"), 130);
      }
      scheduleBlink();
    }, wait);
  }
  scheduleBlink();

  function triggerReaction() {
    botBtn.classList.remove("is-reacting");
    void botBtn.offsetWidth;
    botBtn.classList.add("is-reacting");
    clearTimeout(reactTimer);
    reactTimer = setTimeout(() => botBtn.classList.remove("is-reacting"), 950);
  }

  function setBubbleOpen(open) {
    if (!bubble) return;
    if (open) {
      clearWander();
      waypointQueue = [];
      activeWp = null;
      isWalking = false;
      clearFlightClasses();
      clearHopClasses();
      clearTrailClasses();
      botBtn.classList.remove("is-walking");
      if (bubbleBadge) bubbleBadge.textContent = "ML-BOT · CHATTING";
      updateBubblePlacement(curX, curY - window.scrollY);
      bubble.hidden = false;
      requestAnimationFrame(() => bubble.classList.add("open"));
      botBtn.setAttribute("aria-expanded", "true");
      scheduleAnimation();

      if (!hasGreeted) {
        hasGreeted = true;
        appendMessage(
          "bot",
          `Hey! I was just exploring ${getContainerLabel(currentContainer)}. Ask me about Navanethan's ML projects, skills, certificates, or say hi!`,
          [{ label: "Quick Search ⌘K", cmd: true }]
        );
      }
      if (finePointer && chatInput) {
        setTimeout(() => chatInput.focus(), 60);
      }
    } else {
      bubble.classList.remove("open");
      botBtn.setAttribute("aria-expanded", "false");
      if (bubbleBadge) bubbleBadge.textContent = "ML-BOT · ROAMING";
      setTimeout(() => {
        if (!bubble.classList.contains("open")) bubble.hidden = true;
      }, 190);
      if (!activeWp && !waypointQueue.length) scheduleWander();
    }
  }

  botBtn.addEventListener("click", () => {
    triggerReaction();
    const nextOpen = bubble ? bubble.hidden || !bubble.classList.contains("open") : false;
    setBubbleOpen(nextOpen);
  });

  if (bubbleClose) {
    bubbleClose.addEventListener("click", () => setBubbleOpen(false));
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = chatInput.value;
      if (!val.trim()) return;
      chatInput.value = "";
      handleUserMessage(val);
    });
  }

  dock.querySelectorAll("[data-bot-ask]").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleUserMessage(btn.dataset.botAsk);
    });
  });

  if (minBtn && restoreBtn) {
    minBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      isMinimized = true;
      clearWander();
      waypointQueue = [];
      activeWp = null;
      setBubbleOpen(false);
      if (currentContainer) currentContainer.removeAttribute("data-bot-perched");
      dock.classList.add("is-minimized");
      restoreBtn.hidden = false;
    });
    restoreBtn.addEventListener("click", () => {
      isMinimized = false;
      dock.classList.remove("is-minimized");
      restoreBtn.hidden = true;
      syncVisibleArea(true);
      triggerReaction();
      scheduleWander();
    });
  }

  document.addEventListener("click", (e) => {
    if (bubble && !bubble.hidden && !dock.contains(e.target)) {
      setBubbleOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bubble && !bubble.hidden) {
      setBubbleOpen(false);
    }
  });

  // Keep boots locked cleanly onto cards after CSS scroll-reveal slide-up completes
  document.addEventListener("transitionend", (e) => {
    if (
      !isMinimized &&
      !activeWp &&
      !waypointQueue.length &&
      currentContainer &&
      currentContainer.isConnected &&
      e.target instanceof Element &&
      e.target.hasAttribute("data-reveal") &&
      e.target.contains(currentContainer)
    ) {
      const b = getContainerBounds(currentContainer);
      if (Math.abs(b.y - curY) > 1 && Math.abs(b.y - curY) < 40) {
        curY = b.y;
        applyPose(0);
      }
    }
  });

  requestAnimationFrame(() => syncVisibleArea(true));
  window.addEventListener("load", () => {
    if (!isMinimized) syncVisibleArea(true);
  });
}

// Init
document.getElementById("yearNow").textContent = String(new Date().getFullYear());
renderMarquee();
renderSkills("all");
renderProjects("all");
renderCertificates("all");
initParticleBackground();
initHeroGlobe();
initAstroBot();
initSmoothScroll();
initReveals();
