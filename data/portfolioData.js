export const personalInfo = {
  name: "harsh",
  fullName: "harsh vardhan soni",
  handle: "techitachi_ · next.js / react · full-stack & aiml",
  email: "harshvardhansoni012004@gmail.com",
  phone: "6269584026",
  github: "https://github.com/harshvardhansoni12-code",
  linkedin: "https://linkedin.com/in/harsh-vardhan-soni-68741a294",
  twitter: "https://x.com/techitachi_",
  twitterHandle: "@techitachi_",
  location: "jabalpur, in",
  degree: "B.Tech CSE (AI/ML)",
  expectedGraduation: "2028",
  summary:
    "B.Tech Computer Science student specializing in Artificial Intelligence and Machine Learning, with hands-on experience building full-stack web applications using React, Next.js, Node.js and PostgreSQL. Familiar with REST API development, real-time communication, database integration and AI API integration. Interested in Software Development Engineer and Full Stack Developer opportunities.",
};

export const projects = [
  {
    id: "shrinkster",
    title: "shrinkster",
    resumeTitle: "Shrinkster – URL Shortener",
    subtitle: "modern, high-speed url shortening service with analytics & custom aliases",
    tags: ["next.js", "react", "javascript", "tailwind css", "prisma", "postgresql", "node.js", "rest api", "vercel"],
    techStack: "Next.js, React.js, Prisma ORM, PostgreSQL",
    description:
      "a minimalist url shortener that converts long urls into short, shareable links. features high-speed redirection routing, custom alias creation, copy utilities, and backend route optimization.",
    details:
      "developed with next.js and react to provide an instant, frictionless user experience. designed backend api routes for rapid hash generation, collision-free code mapping, and sub-millisecond redirection. backed by postgresql and prisma orm for robust link persistence.",
    bullets: [
      "Developed a responsive URL-shortening interface using Next.js and React.js for submitting URLs and accessing generated short links.",
      "Implemented backend API routes to create shortened URLs and redirect short codes to their original URLs.",
      "Integrated Prisma ORM with PostgreSQL for database operations and URL data management.",
      "Implemented unique short-code generation and optimized URL lookup for efficient redirection.",
    ],
    showLiveInResume: true,
    github: "https://github.com/harshvardhansoni12-code",
    demo: "https://shrinkster-six.vercel.app/",
  },
  {
    id: "examinee",
    title: "examinee",
    resumeTitle: "Examinee – AI-Powered Quiz Application",
    subtitle: "ai powered study & revision platform for automated flashcards, notes, & mcqs",
    tags: ["next.js", "react", "javascript", "tailwind css", "shadcn/ui", "framer motion", "nextauth", "prisma", "postgresql", "google gemini api", "node.js", "rest api"],
    techStack: "Next.js, Google Gemini API, Prisma ORM, PostgreSQL",
    description:
      "an ai-powered study and revision platform that transforms student notes and raw pdfs into structured study outputs with automatic summary generation, smart flashcard creation, and mcq quizzes for efficient exam prep.",
    details:
      "built using next.js, react, tailwind css, shadcn/ui, and framer motion for a fluid frontend experience. integrated google gemini api for structured prompt workflows and parsing complex study materials. implemented nextauth for authentication and postgresql with prisma for storing student progress, quiz results, and flashcard decks.",
    bullets: [
      "Developed an AI-powered learning application with automatic summary generation, flashcard creation and multiple-choice question generation.",
      "Integrated Google Gemini API to process raw text and generate structured study materials.",
      "Implemented application functionality using Next.js, Prisma and PostgreSQL.",
      "Designed reusable workflows for converting uploaded learning content into structured, interactive study resources.",
    ],
    showLiveInResume: true,
    github: "https://github.com/harshvardhansoni12-code",
    demo: "https://examinee-qxup.vercel.app",
  },
  {
    id: "chat-mini",
    title: "chat-mini",
    resumeTitle: "Chat-mini – Real-Time Messaging Application",
    subtitle: "real-time room-based messaging app with typing indicators & presence tracking",
    tags: ["next.js", "react", "javascript", "tailwind css", "node.js", "socket.io", "prisma", "postgresql", "nextauth", "node.js", "rest api"],
    techStack: "Next.js, Socket.IO, Prisma ORM, PostgreSQL",
    description:
      "real-time chat application with room-based messaging. users can create rooms, join instantly, exchange live messages, view typing indicators, and track room participant updates with persistent storage.",
    details:
      "engineered with socket.io and websockets on node.js/express for bi-directional event broadcast. uses postgresql via prisma to persist message histories and room records. features responsive ui with tailwind css, nextauth session management, and live typing indicators.",
    bullets: [
      "Developed a real-time messaging application supporting room creation, room joining and instant message exchange.",
      "Implemented real-time communication using Socket.IO, including typing indicators and room/member updates.",
      "Integrated PostgreSQL with Prisma ORM to persist chat data.",
      "Managed Socket.IO connection events and synchronized room-specific communication across multiple clients.",
    ],
    showLiveInResume: true,
    github: "https://github.com/harshvardhansoni12-code",
    demo: "https://chat-mini-beryl.vercel.app/",
  },
];

export const skills = [
  {
    category: "Languages",
    items: "JavaScript, TypeScript, Python, SQL",
  },
  {
    category: "Frontend",
    items: "React.js, Next.js, HTML5, CSS3, Tailwind CSS",
  },
  {
    category: "Backend",
    items: "Node.js, Express.js, REST APIs, WebSockets, Socket.IO",
  },
  {
    category: "Database & ORM",
    items: "PostgreSQL, Prisma",
  },
  {
    category: "Authentication & Integration",
    items: "NextAuth, Google Gemini API",
  },
  {
    category: "Tools",
    items: "Git, GitHub, Docker, Postman, VS Code",
  },
];

export const education = {
  institution: "Baderia Global Institute of Engineering and Management",
  degree: "Bachelor of Technology – Artificial Intelligence and Machine Learning",
  graduation: "Expected Graduation: June 2028",
};
