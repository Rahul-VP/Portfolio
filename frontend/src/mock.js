// Mock data for portfolio website
export const portfolioData = {
  personal: {
    name: "RAHUL V P",
    title: "Full-Stack Developer",
    bio: "Passionate software developer with 3+ years of experience building scalable web applications. I love creating clean, efficient code and turning complex problems into elegant solutions.",
    email: "rahulpoojary082003@gmail.com",
    location: "Karnataka, India",
    // Corrected avatar path and extension
    avatar: require('./assets/rahul08.JPG')
  },
  
  skills: [
    { name: "React", level: 90, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
    { name: "JavaScript", level: 85, color: "bg-gradient-to-r from-yellow-500 to-orange-500" },
    { name: "Node.js", level: 80, color: "bg-gradient-to-r from-green-500 to-emerald-500" },
    { name: "Python", level: 75, color: "bg-gradient-to-r from-purple-500 to-pink-500" },
    { name: "MongoDB", level: 70, color: "bg-gradient-to-r from-green-600 to-green-700" },
    { name: "FastAPI", level: 75, color: "bg-gradient-to-r from-teal-500 to-blue-600" },
    { name: "TypeScript", level: 80, color: "bg-gradient-to-r from-blue-600 to-indigo-600" },
    { name: "C", level: 65, color: "bg-gradient-to-r from-orange-500 to-red-500" }
  ],
  
  projects: [
    {
      id: 1,
      title: "Stock Portfolio Platform",
      description: "A full-stack web application for managing and tracking stock portfolios in real-time with price alerts, financial news, and interactive analytics.",
      image: require('./assets/stock.png'),
      technologies: ["React.js", "Chart.js", "Node.js", "MongoDB", "JWT"],
      liveDemo: "https://stock-portfolio-ten.vercel.app",
      github: "https://github.com/Rahul-VP/Stock-Portfolio",
      featured: true
    },
    {
      id: 2,
      title: "Indian Medicinal Plant Classifier",
      description: "A deep learning–based medicinal plant classifier that identifies 80 Indian plant species from leaf images.",
      image: require('./assets/Plant.png'),
      technologies: ["Python", "Streamlit", "Jupyter Notebook", "Gemini API"],
      github: "https://github.com/Rahul-VP/AI-Powered-Herb-Identification",
      featured: true
    },
    {
      id: 3,
      title: "Music Recommender",
      description: "A modern, feature-rich Angular 17 web application that recommends curated songs based on your current mood.",
      image: require('./assets/music.png'),
      technologies: ["Angular", "TypeScript", "Bootstrap 5", "Tailwind CSS"],
      liveDemo: "https://music-recommender-gilt.vercel.app",
      github: "https://github.com/Rahul-VP/Music-Recommender",
      featured: false
    },
    {
      id: 4,
      title: "Email Assistant",
      description: "An intelligent email writing assistant that helps you compose professional and effective emails with AI-powered suggestions.",
     image: require('./assets/email.png'),
      technologies: ["React.js", "Spring Boot", "Chrome Extension API", "Gemini API"],
      github: "https://github.com/Rahul-VP/Email-Assistant",
      featured: true
    },
    {
      id: 5,
      title: "Pastebin",
      description: "Pastebin-Lite is a production-ready MERN web app that lets users create and share text pastes via a unique URL, with optional expiration (TTL) and view limits. It uses Express + MongoDB for persistent storage with atomic view counting, and a React UI to create and view pastes safely (no XSS).",
      image: require('./assets/Pastebin.png'),
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      liveDemo: "https://paste-bin-lite-nine.vercel.app/",
      github: "https://github.com/Rahul-VP/PasteBin-Lite",
      featured: false
    },
    {
      id: 6,
      title: " Spell Checker",
      description: "A lightweight NLP-based backend that detects spelling mistakes and returns corrected text with suggestions.",
      image: require('./assets/Spell.png'),
      technologies: ["Python", "NLTK", "spaCy", "React.js"],
      liveDemo: "https://spell-checker-lhl0.onrender.com/",
      github: "https://github.com/Rahul-VP/Spell-Correction-Backend",
      featured: false
    }
  ],
  
  /*certificates: [
    {
      id: 1,
      title: "AWS Certified Solutions Architect",
      description: "Professional certification demonstrating expertise in designing distributed systems and architectures on AWS cloud platform.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
      issuer: "Amazon Web Services",
      issueDate: "2024",
      validUntil: "2027",
      credentialId: "AWS-SAA-2024-001",
      liveDemo: "https://credly.com/badges/aws-saa-rahulvp",
      featured: false
    },
    {
      id: 2,
      title: "Google Cloud Professional Developer",
      description: "Certification validating skills in developing scalable and highly available applications using Google Cloud Platform services.",
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&h=400&fit=crop",
      issuer: "Google Cloud",
      issueDate: "2023",
      validUntil: "2025",
      credentialId: "GCP-PD-2023-456",
      liveDemo: "https://google.accredible.com/rahulvp-gcp",
      featured: false
    },
    {
      id: 3,
      title: "Microsoft Azure Fundamentals",
      description: "Foundational certification demonstrating knowledge of Azure services, workloads, security, and governance.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
      issuer: "Microsoft",
      issueDate: "2023",
      validUntil: "2026",
      credentialId: "MS-AZ-900-789",
      liveDemo: "https://learn.microsoft.com/en-us/users/rahulvp/credentials/az-900",
      featured: false
    },
    {
      id: 4,
      title: "React Professional Certificate",
      description: "Advanced certification covering React ecosystem, including hooks, context, testing, and performance optimization.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
      issuer: "Meta (Facebook)",
      issueDate: "2023",
      validUntil: "2025",
      credentialId: "META-REACT-2023-012",
      liveDemo: "https://coursera.org/verify/professional-cert/rahulvp-react",
      featured: false
    },
    {
      id: 5,
      title: "Full Stack Web Development",
      description: "Comprehensive certification covering modern web development technologies, databases, and deployment strategies.",
      image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=600&h=400&fit=crop",
      issuer: "freeCodeCamp",
      issueDate: "2022",
      validUntil: "Lifetime",
      credentialId: "FCC-FULLSTACK-2022-345",
      liveDemo: "https://freecodecamp.org/certification/rahulvp/full-stack",
      featured: false
    }
  ],*/
  
  social: {
    github: "https://github.com/Rahul-VP",
    linkedin: "https://www.linkedin.com/in/vprahul/",
    twitter: "https://twitter.com/rahulvp",
    email: "rahulpoojary082003@gmail.com"
  }
};