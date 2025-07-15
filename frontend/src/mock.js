// Mock data for portfolio website
export const portfolioData = {
  personal: {
    name: "RAHUL V P",
    title: "Software Developer",
    bio: "Passionate software developer with 3+ years of experience building scalable web applications. I love creating clean, efficient code and turning complex problems into elegant solutions.",
    email: "rahul.vp@example.com",
    location: "Mumbai, India",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
  },
  
  skills: [
    { name: "React", level: 90, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
    { name: "JavaScript", level: 85, color: "bg-gradient-to-r from-yellow-500 to-orange-500" },
    { name: "Node.js", level: 80, color: "bg-gradient-to-r from-green-500 to-emerald-500" },
    { name: "Python", level: 75, color: "bg-gradient-to-r from-purple-500 to-pink-500" },
    { name: "MongoDB", level: 70, color: "bg-gradient-to-r from-green-600 to-green-700" },
    { name: "FastAPI", level: 75, color: "bg-gradient-to-r from-teal-500 to-blue-600" },
    { name: "TypeScript", level: 80, color: "bg-gradient-to-r from-blue-600 to-indigo-600" },
    { name: "AWS", level: 65, color: "bg-gradient-to-r from-orange-500 to-red-500" }
  ],
  
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, shopping cart, payment integration, and admin dashboard.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
      liveDemo: "https://demo-ecommerce.example.com",
      github: "https://github.com/rahulvp/ecommerce-platform",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
      liveDemo: "https://taskmanager.example.com",
      github: "https://github.com/rahulvp/task-manager",
      featured: true
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Interactive weather dashboard with location-based forecasts, historical data visualization, and responsive design.",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
      technologies: ["React", "Chart.js", "OpenWeather API", "Tailwind CSS"],
      liveDemo: "https://weather-dashboard.example.com",
      github: "https://github.com/rahulvp/weather-dashboard",
      featured: false
    },
    {
      id: 4,
      title: "Social Media Analytics",
      description: "Analytics dashboard for social media metrics with data visualization, trend analysis, and automated reporting features.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      technologies: ["Python", "Flask", "D3.js", "Redis", "Celery"],
      liveDemo: "https://analytics.example.com",
      github: "https://github.com/rahulvp/social-analytics",
      featured: true
    },
    {
      id: 5,
      title: "Recipe Sharing Platform",
      description: "Community-driven recipe sharing platform with user profiles, ratings, comments, and advanced search functionality.",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
      technologies: ["React", "FastAPI", "PostgreSQL", "Cloudinary"],
      liveDemo: "https://recipes.example.com",
      github: "https://github.com/rahulvp/recipe-platform",
      featured: false
    }
  ],
  
  social: {
    github: "https://github.com/rahulvp",
    linkedin: "https://linkedin.com/in/rahulvp",
    twitter: "https://twitter.com/rahulvp",
    email: "rahul.vp@example.com"
  }
};

// Mock form submission
export const submitContactForm = async (formData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Store in localStorage for demo purposes
  const existingMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
  const newMessage = {
    id: Date.now(),
    ...formData,
    timestamp: new Date().toISOString()
  };
  
  existingMessages.push(newMessage);
  localStorage.setItem('contactMessages', JSON.stringify(existingMessages));
  
  return { success: true, message: "Message sent successfully!" };
};

// Mock function to get contact messages (for demo)
export const getContactMessages = () => {
  return JSON.parse(localStorage.getItem('contactMessages') || '[]');
};