/**
 * SABARISH J — PORTFOLIO DATA
 * Easily update graduation year, resume PDF path, certificate links, or project details here.
 */
window.PORTFOLIO_DATA = {
  profile: {
    firstName: "SABARISH",
    lastName: "J",
    fullName: "Sabarish J",
    initials: "SJ",
    role: "B.Tech AI & Data Science Student | Aspiring AI Developer",
    institution: "KPR Institute of Engineering and Technology",
    typingWords: [
      "Aspiring AI Developer",
      "Python Learner",
      "Computer Vision Explorer",
      "Hackathon Builder"
    ],
    eyebrow: "EXPLORE. LEARN. INNOVATE.",
    bio: "I am a first-year B.Tech Artificial Intelligence and Data Science student at KPR Institute of Engineering and Technology. I enjoy transforming ideas into practical technology solutions through AI-assisted development, computer vision, and web applications.",
    tagline: "Explore. Learn. Innovate.",
    location: "Tamil Nadu, India",
    availability: "Open to Hackathons & Collaborations",
    profilePhoto: "./profile.jpg",
    // Add your PDF file (e.g. "./resume.pdf") when ready
    resumeUrl: "",
    floatingBadges: ["Python", "AI & DS", "Computer Vision"]
  },

  about: {
    whatIBuild: [
      "AI-powered applications",
      "Web-based software platforms",
      "Computer vision prototypes",
      "Sustainability-focused technology solutions",
      "Intelligent automation systems"
    ],
    howIWork: "I believe in learning by building. I explore emerging technologies, experiment with AI development tools, solve practical problems, and continuously improve my projects through implementation and feedback.",
    myGoals: [
      "Develop strong AI and software engineering skills",
      "Participate in competitive hackathons",
      "Collaborate on innovative projects",
      "Gain practical development experience",
      "Build technology that solves real-world problems"
    ],
    summaryBadge: "Professional Summary",
    summaryTitle: "Learning by building practical AI & software solutions",
    summaryParagraphs: [
      "I am a first-year B.Tech Artificial Intelligence and Data Science student interested in Artificial Intelligence, Data Science, Python programming, and software development.",
      "I enjoy transforming ideas into practical technology solutions through project development, experimentation, and continuous learning. I have explored AI-assisted development, computer vision, and web application development through various projects and technical activities.",
      "My goal is to develop innovative solutions, strengthen my technical expertise, and collaborate with people who share an interest in technology."
    ],
    quickFacts: [
      { label: "Institution", value: "KPR Institute of Engineering & Technology" },
      { label: "Location", value: "Tamil Nadu, India" }
    ]
  },

  education: [
    {
      badge: "First Year • Current",
      degree: "B.Tech – Artificial Intelligence and Data Science",
      institution: "KPR Institute of Engineering and Technology",
      meta: "Expected Graduation: [Add Graduation Year]"
    },
    {
      badge: "HSC",
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Higher Secondary Education",
      meta: "Score: 89.33%"
    },
    {
      badge: "SSLC",
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Secondary School Education",
      meta: "Score: 93.32%"
    }
  ],

  skillCategories: [
    {
      title: "Programming",
      items: [
        { name: "Python", level: "Beginner" },
        { name: "C Programming", level: "Basic" }
      ]
    },
    {
      title: "AI & Data Science",
      items: [
        { name: "Artificial Intelligence" },
        { name: "Generative AI" },
        { name: "Data Science Fundamentals" },
        { name: "Computer Vision" },
        { name: "AI-Assisted Prototyping" }
      ]
    },
    {
      title: "Development Tools",
      items: [
        { name: "Google Colab" },
        { name: "Git" },
        { name: "GitHub" },
        { name: "WSL" },
        { name: "Antigravity" },
        { name: "ChatGPT" }
      ]
    },
    {
      title: "Project Technologies",
      items: [
        { name: "OpenCV" },
        { name: "YOLOv8" },
        { name: "ByteTrack" },
        { name: "Streamlit" },
        { name: "Plotly" },
        { name: "SQLite" }
      ]
    }
  ],

  projects: [
    {
      category: "Artificial Intelligence / Sustainability / Web App",
      title: "EcoTransform AI",
      status: "Qualified – Compute 50, PSG Tech",
      summary: "An AI-powered sustainability platform designed to help users understand waste management and estimate environmental benefits associated with recycling, reuse, and upcycling.",
      features: [
        "AI-assisted material identification",
        "Sustainability impact dashboard",
        "Estimated environmental savings",
        "Waste management insights",
        "Material analysis and history"
      ],
      // Verify exact stack from the GitHub repository if needed
      tags: ["AI", "Sustainability", "Web Application"],
      repoUrl: "https://github.com/sabarishj04/ecotransform-ai",
      liveUrl: "https://ecotransform-ai.onrender.com/"
    },
    {
      category: "Artificial Intelligence / Computer Vision / Traffic",
      title: "FlowGuard AI",
      status: "Live Prototype",
      summary: "An intelligent traffic monitoring platform designed to analyze vehicle movement, monitor traffic density, and provide road safety insights using computer vision.",
      features: [
        "Vehicle detection and tracking",
        "Traffic density analysis",
        "Traffic monitoring dashboard",
        "Video-based traffic analysis",
        "Incident monitoring capabilities"
      ],
      tags: ["Python", "Streamlit", "YOLOv8", "OpenCV", "ByteTrack", "Plotly", "SQLite"],
      repoUrl: "https://github.com/sabarishj04/flowguard-ai",
      liveUrl: "https://flowguard-ai-fcri.onrender.com/"
    },
    {
      category: "AI Hackathon Project / Web Application",
      title: "SeatSmart AI",
      status: "Hackathon Project",
      summary: "An AI-assisted examination seating arrangement system designed to simplify examination management through automated seating generation and invigilator allocation.",
      features: [
        "Teacher and student portals",
        "Automated seating arrangement generation",
        "Invigilator allocation",
        "Examination management support"
      ],
      tags: ["AI-Assisted", "Web Application", "Automation"],
      repoUrl: "https://github.com/sabarishj04/seatsmart-ai",
      liveUrl: ""
    },
    {
      category: "Sustainability / Class-Level Group Project",
      title: "Waste-to-Wealth",
      status: "Demonstrated at Class Level",
      summary: "A group project focused on converting waste materials into useful resources and promoting sustainable practices.",
      features: [
        "Completed and demonstrated at class level",
        "Focused on waste-to-resource conversion"
      ],
      tags: ["Sustainability", "Group Project"],
      repoUrl: "",
      liveUrl: ""
    }
  ],

  certificationsDriveUrl: "https://drive.google.com/drive/folders/1MNAooJzHjUAEtRx5F9kh_-4mlFX7uMkZ",

  certifications: [
    { title: "Introduction to Large Language Models", issuer: "Google Cloud", type: "Certification", url: "" },
    { title: "Introduction to Generative AI", issuer: "Google Cloud", type: "Certification", url: "" },
    { title: "Introduction to Responsible AI", issuer: "Simplilearn", type: "Certification", url: "" },
    { title: "C Programming Basics", issuer: "Simplilearn", type: "Certification", url: "" },
    { title: "IBM AI Fundamentals Badge", issuer: "IBM", type: "Badge", url: "" },
    { title: "AI-Enabled Learning Workshop", issuer: "Neuroverse'26", type: "Workshop", url: "" },
    { title: "AI-Agent Workshop", issuer: "Neuroverse'26", type: "Workshop", url: "" }
  ],

  achievements: [
    { title: "Compute 50 – PSG Tech", detail: "Project qualification with EcoTransform AI", type: "Qualification" },
    { title: "NSIC Winner – 2019", detail: "Competition recognition", type: "Award" },
    { title: "AI Hackathon", detail: "College-level hackathon participation", type: "Participation" },
    { title: "Observation Report – Elektrotec 2026", detail: "Technical observation report", type: "Participation" },
    { title: "CPR Training", detail: "Emergency response training session", type: "Participation" },
    { title: "Chess", detail: "Competitive chess participation", type: "Participation" }
  ],

  interests: [
    "Artificial Intelligence",
    "Data Science and Analytics",
    "Generative AI",
    "Computer Vision",
    "Algorithm Development",
    "Software Engineering",
    "Sustainable Technology"
  ],

  additionalExperience: [
    "Active on LinkedIn (10+ posts; verify current connection count before displaying)",
    "GitHub repositories with project documentation",
    "AI-assisted software development and rapid prototyping",
    "Technical project demonstrations",
    "Participation in workshops and technical activities"
  ],

  contact: {
    email: "sabarishj0412@gmail.com",
    platforms: [
      { short: "GH", label: "GitHub", url: "https://github.com/sabarishj04" },
      { short: "IN", label: "LinkedIn", url: "https://www.linkedin.com/in/sabarish-j-023b67430/" },
      { short: "CV", label: "Resume (PDF)", url: "#contact" }
    ]
  }
};
