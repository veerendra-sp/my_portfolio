/**
 * ============================================================================
 *  PORTFOLIO CONFIGURATION — VEERENDRA S P
 *  ----------------------------------------------------------------------------
 *  Populated from VSP_CV_NEW.docx, SIH 2026 Certificate, and provided links.
 *  Edit this file anytime to update your photo, add future certificates,
 *  or add more project links.
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. SITE & THEME SETTINGS
  // --------------------------------------------------------------------------
  meta: {
    pageTitle: "Veerendra S P | MCA Student & Software Developer",
    description:
      "Portfolio of Veerendra S P — MCA Candidate, Web Developer, and Python & AI Project Developer based in Shivamogga, Karnataka, India.",
    brandText: "Veerendra",
    brandAccent: ".",
    copyrightYear: "2026",
    copyrightOwner: "Veerendra S P",
  },

  theme: {
    defaultMode: "dark", // "dark" | "light"
    defaultAccent: "violet-amber", // "violet-amber" | "cyan-emerald" | "indigo-rose"
    showThemeSwitcher: true,
  },

  moisture: {
    enabled: true, // Interactive fogged-glass condensation overlay (wipe with mouse/scroll)
  },

  winter: {
    enabled: true, // Ambient layered winter snowfall & frost shimmer
    density: 95, // Base snowflake count (scales gently with viewport area)
    wind: 0.35, // Gentle horizontal breeze & mouse-responsive drift
    frostGlow: true, // Subtle icy frost vignette when snow is active
  },

  folio: {
    enabled: true, // Interactive 3D Sketchbook / Archival Folio with drag-to-open hand gesture
    coverTitle: "Archival Folio",
    coverSubtitle: "Profile, Selected Work & SIH 2026 Certificate",
    coverEdition: "EDITION 2026 • SHIVAMOGGA",
  },

  // --------------------------------------------------------------------------
  // 2. HERO SECTION
  // --------------------------------------------------------------------------
  hero: {
    availabilityBadge: "Fresher • Open to Software & Web Developer Roles",
    greeting: "Hy! I Am",
    fullName: "Veerendra S P.",
    initials: "VSP",
    // Transparent-background cutout so head pops cleanly above the circular frame
    profileImage: "assets/img/profile-cutout.png",
    typedRoles: [
      "MCA Candidate",
      "Web Developer",
      "Python & AI Developer",
      "Fresher Software Engineer",
    ],
    tagline:
      "MCA student at JNN College of Engineering, Shivamogga, building responsive web applications and AI-powered computer-vision solutions with Python, HTML, CSS3, and JavaScript.",
    primaryCta: {
      label: "Download Resume",
      href: "assets/Veerendra_SP_Resume.pdf",
      download: true,
    },
    secondaryCta: {
      label: "Let's Connect",
      href: "#contact",
    },
    socials: [
      { name: "GitHub", url: "https://github.com/veerendra-sp", icon: "github" },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/sp-veerendra-5a0b411ba/",
        icon: "linkedin",
      },
      { name: "Email", url: "mailto:veerendrasp17@gmail.com", icon: "email" },
    ],
  },

  // --------------------------------------------------------------------------
  // 3. ABOUT SECTION
  // --------------------------------------------------------------------------
  about: {
    sectionEyebrow: "Introduction",
    sectionTitle: "About Me",
    aboutImage: "", // Uses the clean developer code card with your resume details
    focus: "Web Development & Python AI/ML",
    available: true,
    headline:
      "Combining responsive web development with practical Python & AI engineering.",
    paragraphs: [
      "I am Veerendra S P, a fresher and Master of Computer Applications (MCA) candidate at JNN College of Engineering, Shivamogga (2025–2027), with a Bachelor of Science (B.Sc.) degree from DVS College of Arts and Science, Shivamogga (2022–2025).",
      "Since February 2025, I have worked as a Web Developer at Mitra Softwares, Shivamogga, developing responsive client websites using HTML, CSS3, and JavaScript while collaborating with teams on testing, debugging, and cross-device performance.",
      "I also enjoy building applied AI and computer-vision systems — including a Smart Zebra Crossing Monitoring System powered by Python, YOLOv8, OpenCV, Streamlit, and SQLite.",
    ],
    highlights: [
      { value: "MCA", label: "JNNCE (2025–2027)" },
      { value: "B.Sc.", label: "DVS College (2022–2025)" },
      { value: "SIH '26", label: "Hackathon Participant" },
    ],
  },

  // --------------------------------------------------------------------------
  // 4. SKILLS & TECH STACK
  // --------------------------------------------------------------------------
  skills: {
    sectionEyebrow: "Technical Skills",
    sectionTitle: "Skills & Tech Stack",
    categories: [
      {
        title: "Frontend",
        items: [
          { name: "HTML5", iconClass: "devicon-html5-plain colored" },
          { name: "CSS3", iconClass: "devicon-css3-plain colored" },
          { name: "JavaScript", iconClass: "devicon-javascript-plain colored" },
          { name: "Bootstrap", iconClass: "devicon-bootstrap-plain colored" },
          { name: "Sass", iconClass: "devicon-sass-original colored" },
          { name: "AngularJS", iconClass: "devicon-angularjs-plain colored" },
          { name: "jQuery", iconClass: "devicon-jquery-plain colored" },
        ],
      },
      {
        title: "Backend & Core",
        items: [
          { name: "Python", iconClass: "devicon-python-plain colored" },
          { name: "Java", iconClass: "devicon-java-plain colored" },
          { name: "C", iconClass: "devicon-c-plain colored" },
          { name: "Flask", iconClass: "devicon-flask-original" },
          { name: "Django", iconClass: "devicon-django-plain" },
          { name: "Node.js", iconClass: "devicon-nodejs-plain colored" },
          { name: "SQLite", iconClass: "devicon-sqlite-plain colored" },
          { name: "MySQL", iconClass: "devicon-mysql-plain colored" },
          { name: "REST APIs", icon: "api" },
        ],
      },
      {
        title: "AI / ML & Data",
        items: [
          { name: "NumPy", iconClass: "devicon-numpy-plain colored" },
          { name: "Pandas", iconClass: "devicon-pandas-plain" },
          { name: "Matplotlib", iconClass: "devicon-matplotlib-plain colored" },
          { name: "Scikit-learn", iconClass: "devicon-scikitlearn-plain colored" },
          { name: "TensorFlow", iconClass: "devicon-tensorflow-original colored" },
          { name: "Keras", iconClass: "devicon-keras-plain colored" },
          { name: "OpenCV", iconClass: "devicon-opencv-plain colored" },
        ],
      },
      {
        title: "Design, Tools & Practices",
        items: [
          { name: "GitHub", iconClass: "devicon-github-original" },
          { name: "Git", iconClass: "devicon-git-plain colored" },
          { name: "VS Code", iconClass: "devicon-vscode-plain colored" },
          { name: "Jupyter", iconClass: "devicon-jupyter-plain colored" },
          { name: "Figma", iconClass: "devicon-figma-plain colored" },
          { name: "Antigravity", icon: "antigravity" },
          { name: "UML Modeling", iconClass: "devicon-unifiedmodelinglanguage-plain colored" },
          { name: "DSA", icon: "dsa" },
          { name: "Agile & Testing", icon: "agile" },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. EDUCATION TIMELINE
  // --------------------------------------------------------------------------
  education: {
    sectionEyebrow: "Academic Background",
    sectionTitle: "Education",
    items: [
      {
        degree: "Master of Computer Applications (MCA)",
        institution: "JNN College of Engineering, Shivamogga",
        period: "2025 – 2027",
        score: "Pursuing",
        description:
          "Postgraduate studies focused on software engineering, web technologies, databases, and applied AI/ML projects.",
      },
      {
        degree: "Bachelor of Science (B.Sc.)",
        institution: "DVS College of Arts and Science, Shivamogga",
        period: "2022 – 2025",
        score: "Completed",
        description:
          "Undergraduate degree building a strong analytical foundation in computer science, programming, and problem-solving.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. FEATURED PROJECTS
  // --------------------------------------------------------------------------
  projects: {
    sectionEyebrow: "Selected Work",
    sectionTitle: "Featured Projects",
    githubProfileUrl: "https://github.com/veerendra-sp",
    items: [
      {
        title: "Smart Zebra Crossing Monitoring System",
        category: "Python & AI",
        featured: true,
        image: "", // Add screenshot path later e.g. "assets/img/zebra-project.png"
        description:
          "Automated AI pedestrian safety monitoring system integrating YOLOv8n object detection, HSV traffic-signal classification, and morphological crosswalk ROI analysis across images, videos, and live webcams. Includes a multi-page Streamlit dashboard with SQLite event logging, Plotly KPI analytics, CSV export, and cooldown-controlled multilingual voice alerts (English, Hindi, Kannada).",
        technologies: ["Python", "YOLOv8", "OpenCV", "Streamlit", "SQLite"],
        liveUrl: "",
        githubUrl: "https://github.com/veerendra-sp",
      },
      {
        title: "Client Web Applications — Mitra Softwares",
        category: "Web Development",
        featured: false,
        image: "",
        description:
          "Developed responsive websites for real client projects at Mitra Softwares (Feb 2025 – Present), focusing on clean HTML/CSS3/JavaScript implementation, cross-device usability, testing, and debugging.",
        technologies: ["HTML", "CSS3", "JavaScript", "Responsive Design"],
        liveUrl: "",
        githubUrl: "https://github.com/veerendra-sp",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 7. CERTIFICATIONS (Add more items to this array in the future)
  // --------------------------------------------------------------------------
  certifications: {
    sectionEyebrow: "Credentials",
    sectionTitle: "Certifications",
    items: [
      {
        title: "Smart India Hackathon 2026 — Certificate of Participation",
        issuer:
          "J N N College of Engineering, Shivamogga (Ministry of Education, AICTE & MoE's Innovation Cell)",
        date: "September 17, 2026",
        credentialId: "",
        description: "",
        skills: [
          "Smart India Hackathon 2026",
          "Problem Solving",
          "Team Collaboration",
          "Innovation",
        ],
        imageOrPdfUrl: "assets/img/sih-2026-certificate.jpg",
        previewUrl: "assets/img/sih-2026-certificate.jpg",
        verifyUrl: "",
      },
      // Add future certificates here in the same format!
    ],
  },

  // --------------------------------------------------------------------------
  // 8. CONTACT SECTION
  // --------------------------------------------------------------------------
  contact: {
    sectionEyebrow: "Let's Talk",
    sectionTitle: "Get In Touch",
    intro:
      "I'm a fresher actively looking for entry-level software developer, web developer, and Python/AI internship or full-time opportunities. Feel free to reach out!",
    email: "veerendrasp17@gmail.com",
    phone: "+91 9743060107",
    location: "Shivamogga, Karnataka, India",
    locationMapUrl: "https://maps.google.com/?q=Shivamogga,+Karnataka,+India",
    form: {
      mode: "mailto",
      web3formsAccessKey: "",
      googleScriptUrl: "",
    },
  },
};
