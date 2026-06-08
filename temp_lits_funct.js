
const developerProfile = `
  Name:     Khanya Mfunda
  Role:     Junior Developer
  Location: Durban, South Africa
  Status:   Learning & Building
`;

console.log(developerProfile);

const generateCard = (name, role, skill) => {
  return `
    <div class="card">
      <h2>${name}</h2>
      <p class="role">${role}</p>
      <span class="badge">${skill}</span>
    </div>
  `;
};

console.log(generateCard("Khanya", "Junior Developer", "JavaScript"));

const greet = (name) => `Hello, ${name}!`;

console.log(greet("Khanya"));

const describeProject = (title, language) => {
  const description = `Project: ${title}`;
  const tech = `Built with: ${language}`;
  return `${description} | ${tech}`;
};

console.log(describeProject("String Helpers", "JavaScript"));

const projects = [
  { title: "String Helpers",     language: "JavaScript", done: true  },
  { title: "Portfolio Page",     language: "HTML/CSS",   done: true  },
  { title: "App",        language: "JavaScript", done: false },
  { title: "Project Week",         language: "JavaScript", done: false },
];

const summaries = projects.map(p => `[${p.language}] ${p.title}`);
console.log("All projects:", summaries);

const completed = projects.filter(p => p.done);
console.log("Completed:", completed.map(p => p.title));

const firstJS = projects.find(p => p.language === "JavaScript");
console.log("First JS project:", firstJS.title);

projects.forEach(p => {
  const status = p.done ? "✓ Done" : "○ In progress";
  console.log(`${status} — ${p.title}`);
});

const upcoming = projects
  .filter(p => !p.done && p.language === "JavaScript")
  .map(p => p.title.toUpperCase());

console.log("Upcoming JS projects:", upcoming);