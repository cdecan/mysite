// Add or reorder projects here. Images live in public/project-images/.
const source = (repo) => ({ label: "Source code", url: `https://github.com/cdecan/${repo}` });

export const projects = [
  {
    title: "Dodge",
    description:
      "A browser survival game with A* pathfinding, continuous collision detection and an automated deployment pipeline.",
    tags: ["JavaScript", "Canvas", "GitHub Actions"],
    links: [{ label: "Play", url: "https://cdecan.github.io/dodge/" }, source("dodge")],
  },
  {
    title: "Employee Manager",
    image: "employeemanager.png",
    description: "A desktop app for managing employee information such as vacation dates and contact details.",
    tags: ["Python", "PyQt", "SQLite"],
    links: [source("EmployeeDB")],
  },
  {
    title: "qbnb",
    image: "qbnb.png",
    description: "A containerized command-line application modelled on Airbnb.",
    tags: ["Python", "Flask-SQLAlchemy", "SQLite", "Docker"],
    links: [
      { label: "Docker image", url: "https://hub.docker.com/r/sllama/qbnb_group22" },
      source("Group-22"),
    ],
  },
  {
    title: "Linguistics Database",
    image: "ldb.png",
    description: "A website for managing a linguistics database, with login, editing and advanced search.",
    tags: ["Web", "Database"],
    links: [],
  },
  {
    title: "Bitcoin Core Architecture Analysis",
    image: "architecture.png",
    description: "An analysis of the conceptual and concrete architectures of Bitcoin Core.",
    tags: ["Software architecture"],
    links: [{ label: "View report", url: "https://cdecan.github.io/322" }],
  },
  {
    title: "Neural Network Models",
    image: "digits.png",
    description:
      "Python models for handwritten digit recognition (MNIST), perceptron classification and function regression.",
    tags: ["Python", "Machine learning"],
    links: [source("nn")],
  },
  {
    title: "Tank Game",
    image: "tanks.png",
    description: "A Java game based on Tanks! from Wii Play.",
    tags: ["Java"],
    links: [source("Tank_Game")],
  },
  {
    title: "Sentence Encoder",
    image: "mlr.png",
    description: "A desktop app that converts sentences into numbers for a number guessing game.",
    tags: ["GUI"],
    links: [source("MLRTool")],
  },
  {
    title: "Bash Tools for Java",
    image: "bash.png",
    description: "Shell scripts that compile Java files and find which files use a given method.",
    tags: ["Bash"],
    links: [source("bash-java")],
  },
  {
    title: "Rivals of Aether Character",
    image: "workshop.png",
    description: "A custom playable character published on the Steam Workshop.",
    tags: ["GML"],
    links: [
      {
        label: "Steam Workshop",
        url: "https://steamcommunity.com/sharedfiles/filedetails/?id=1890501881",
      },
    ],
  },
];

export const skills = [
  ["Languages", "Java, Python, C, C#, JavaScript, SQL, Bash, Haskell, Prolog, GML"],
  ["Web", "HTML, CSS"],
  ["Tools", "Git, Docker"],
];
