const domain = window.location.hostname;

const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(domain);

const preview = new URLSearchParams(window.location.search).get("project");

const project = projects[isLocal && preview ? preview : domain];

if (project) {
    document.title = `${project.name} — Archived`;

    document.getElementById("project-name").textContent = project.name;
    document.getElementById("project-text").textContent = project.name;
    document.getElementById("project-github").href = project.github;
    document.getElementById("github-label").textContent = "View Source Code";
}

document.getElementById("developer-name").textContent = developer.name;
document.getElementById("developer-github").href = developer.github;
document.getElementById("linkedin").href = developer.linkedin;

if (developer.portfolio) {
    const portfolio = document.getElementById("portfolio");

    portfolio.href = developer.portfolio;
    portfolio.hidden = false;
}