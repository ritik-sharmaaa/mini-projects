/**
 * projects.js
 * Central data store for all portfolio projects.
 * To add a new project, simply append a new object to this array.
 * No other file needs to be modified.
 */

export const projects = [
  {
    id: 1,
    title: "Calculator",
    description: "A clean, fully functional calculator with keyboard support, history log, and smooth button animations.",
    category: "Mini Apps",
    tags: ["HTML", "CSS", "JavaScript"],
    image: null, // Will show gradient placeholder
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    liveDemo: "#",
    sourceCode: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Tic Tac Toe",
    description: "Two-player Tic Tac Toe game with win detection, draw detection, score tracking, and restart functionality.",
    category: "Games",
    tags: ["JavaScript", "CSS Grid"],
    image: null,
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    liveDemo: "#",
    sourceCode: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Weather App",
    description: "Real-time weather app using OpenWeatherMap API. Shows temperature, humidity, wind speed, and 5-day forecast.",
    category: "Mini Apps",
    tags: ["JavaScript", "API", "CSS"],
    image: null,
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    liveDemo: "#",
    sourceCode: "#",
    featured: true,
  },
  {
    id: 4,
    title: "Stopwatch",
    description: "Precise stopwatch with lap recording, pause/resume, and reset. Millisecond accuracy with clean display.",
    category: "Mini Apps",
    tags: ["JavaScript", "HTML", "CSS"],
    image: null,
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    liveDemo: "#",
    sourceCode: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Quiz App",
    description: "Interactive quiz application with multiple-choice questions, score tracking, and result summary screen.",
    category: "Mini Apps",
    tags: ["JavaScript", "HTML", "CSS"],
    image: null,
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    liveDemo: "#",
    sourceCode: "#",
    featured: false,
  },
  {
    id: 6,
    title: "To-Do List",
    description: "Task management app with add, delete, complete, and filter functionality. Data persists via localStorage.",
    category: "Mini Apps",
    tags: ["JavaScript", "LocalStorage"],
    image: null,
    gradient: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
    liveDemo: "#",
    sourceCode: "#",
    featured: false,
  },
];

/**
 * Future projects that are planned or in progress.
 * Shows visitors what's coming next.
 */
export const futureProjects = [
  {
    id: "f1",
    title: "React Dashboard",
    description: "A data analytics dashboard built with React and Chart.js showing interactive graphs and statistics.",
    eta: "Coming Soon",
    tags: ["React", "Chart.js"],
  },
  {
    id: "f2",
    title: "Expense Tracker",
    description: "Full-stack expense tracker with Node.js backend, MongoDB, and React frontend.",
    eta: "In Progress",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    id: "f3",
    title: "Recipe Finder",
    description: "Search recipes by ingredients using Spoonacular API, save favorites, and generate shopping lists.",
    eta: "Planned",
    tags: ["React", "API"],
  },
];

/**
 * Filter categories for the projects section.
 * "All" always stays first.
 */
export const filterCategories = ["All", "Mini Apps", "Games", "JavaScript", "React"];
