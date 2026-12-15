import portraitImg from "@/assets/images/padmesh-portrait.jpg";

export const NAV_ITEMS = [
  { path: "/", label: "Home", index: "00" },
  { path: "/about", label: "About", index: "01" },
  { path: "/interests", label: "Interests", index: "02" },
  { path: "/projects", label: "Projects", index: "03" },
  { path: "/contact", label: "Contact", index: "04" },
];

export const PROFILE = {
  name: "Padmesh",
  degree: "B.E. Computer Science and Engineering",
  college: "Kamaraj College of Engineering and Technology",
  school: "S.H.N.V. Matriculation Higher Secondary School",
  tagline:
    "Computer Science & Engineering student exploring Linux systems, Cloud Computing, Application Development, Artificial Intelligence, and Machine Learning.",
  introNote:
    "Focused on understanding how software systems work from the operating system layer up to intelligent web applications.",
  // To use your real portrait photo, place an image in src/assets/images/
  // and import it here (e.g., portraitSrc: portraitImg).
  portraitSrc: portraitImg,
};

export const INTEREST_AREAS = [
  {
    id: "linux",
    index: "01",
    title: "Linux",
    category: "Systems & Environment",
    summary:
      "Exploring command-line workflows, shell environments, system configuration, and open-source tooling.",
    keywords: ["Shell & CLI", "System Workflows", "Open Source"],
  },
  {
    id: "cloud",
    index: "02",
    title: "Cloud Computing",
    category: "Infrastructure",
    summary:
      "Learning how modern applications are hosted, scaled, and orchestrated across cloud platforms.",
    keywords: ["Cloud Architecture", "Deployment", "Scalability"],
  },
  {
    id: "app-dev",
    index: "03",
    title: "Application Development",
    category: "Software Engineering",
    summary:
      "Designing and building structured, responsive applications with clean interfaces and modular architecture.",
    keywords: ["Web Interfaces", "Modular Code", "UI Engineering"],
  },
  {
    id: "ai",
    index: "04",
    title: "Artificial Intelligence",
    category: "Intelligent Systems",
    summary:
      "Studying the foundations of intelligent agents, reasoning systems, and modern AI workflows.",
    keywords: ["AI Foundations", "Problem Solving", "Automation"],
  },
  {
    id: "ml",
    index: "05",
    title: "Machine Learning",
    category: "Data & Models",
    summary:
      "Building and integrating Python-based machine learning models into interactive web experiences.",
    keywords: ["Python", "Model Integration", "Data Workflows"],
  },
];

export const PROJECTS = [
  {
    id: "veriscope",
    index: "01",
    title: "VeriScope – ML-Based Multimodal Fake News Detection and Risk Ranking",
    subtitle: "College Thinkathon Prototype | October 9, 2026",
    asideSummary:
      "Multimodal verification across text news, images, screenshots, and video reels.",
    description:
      "VeriScope is a machine learning-based multimodal fake news detection and risk-ranking prototype. It analyses text news, images/screenshots and videos/reels through different processing pipelines.",
    features: [
      {
        index: "01",
        title: "Text News Detection",
        points: [
          "Text preprocessing.",
          "TF-IDF feature extraction.",
          "Logistic Regression model.",
          "Prediction and prototype risk score.",
          "Automated summary.",
        ],
      },
      {
        index: "02",
        title: "Image and Screenshot Analysis",
        points: [
          "Uses Tesseract OCR to extract text from images and screenshots.",
          "Sends extracted text through the machine learning pipeline.",
        ],
      },
      {
        index: "03",
        title: "Video and Reel Analysis",
        points: [
          "Extracts audio from videos.",
          "Uses Whisper for speech transcription.",
          "Processes the transcript through the machine learning pipeline.",
        ],
      },
      {
        index: "04",
        title: "Risk Ranking",
        points: [
          "Ranks up to 10 text news items.",
          "Displays them from highest to lowest prototype risk score.",
        ],
      },
    ],
    disclaimer:
      "The included ML dataset is intentionally tiny and is used only to demonstrate the application pipeline. It is not scientifically accurate and must not be presented as a validated misinformation detector. The risk score is a prototype metric, not a scientifically validated probability of misinformation.",
    stack: [
      "Python",
      "TF-IDF",
      "Logistic Regression",
      "Tesseract OCR",
      "Whisper",
    ],
    status: "Prototype",
    githubUrl: "",
    workflowSteps: [
      {
        step: "01",
        label: "Text Pipeline",
        detail:
          "Preprocesses text, extracts TF-IDF features, and scores with Logistic Regression.",
      },
      {
        step: "02",
        label: "Image / Screenshot",
        detail:
          "Extracts embedded text via Tesseract OCR and routes it to the ML pipeline.",
      },
      {
        step: "03",
        label: "Video / Reel",
        detail:
          "Extracts audio, transcribes speech with Whisper, and evaluates the transcript.",
      },
    ],
  },
];

export const EDUCATION = [
  {
    id: "kcet",
    index: "01",
    degree: "B.E. Computer Science and Engineering",
    institution: "Kamaraj College of Engineering and Technology",
    stage: "Undergraduate Studies",
    focus:
      "Building a strong foundation in computer science principles, programming, systems, and applied software engineering.",
  },
  {
    id: "shnv",
    index: "02",
    degree: "Higher Secondary Education",
    institution: "S.H.N.V. Matriculation Higher Secondary School",
    stage: "Schooling",
    focus:
      "Completed foundational schooling prior to pursuing Computer Science and Engineering.",
  },
];

export const LEARNING_TOPICS = [
  {
    id: "exp-linux-cloud",
    index: "01",
    topic: "Linux & Cloud Foundations",
    question: "How do local Linux environments translate to cloud deployments?",
    notes:
      "Connecting everyday Linux command-line fluency with cloud-native hosting and application lifecycle concepts.",
  },
  {
    id: "exp-ml-web",
    index: "02",
    topic: "Python ML on the Web",
    question: "How can machine learning models feel seamless in a web app?",
    notes:
      "Exploring clean interfaces between Python ML pipelines and responsive web frontends.",
  },
  {
    id: "exp-app-craft",
    index: "03",
    topic: "Application Development & AI",
    question: "What makes software both intelligent and pleasant to use?",
    notes:
      "Combining structured application development with thoughtful UI hierarchy and AI-assisted capabilities.",
  },
];

export const CONTACT_CHANNELS = [
  {
    id: "email",
    label: "Email",
    value: "pmpadmesh007@gmail.com",
    href: "mailto:pmpadmesh007@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/PMPadmesh28",
    href: "https://github.com/PMPadmesh28",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/p-m-padmesh-03383637b",
    href: "https://www.linkedin.com/in/p-m-padmesh-03383637b/",
  },
];
