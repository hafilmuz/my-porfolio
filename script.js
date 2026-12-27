function renderTechStack(project) {
    return `<ul class="tech-stack" aria-label="Technology stack">
        ${project.tech.map(technology => `<li>${technology}</li>`).join("")}
    </ul>`;
}

function renderProjectImage(project, loading) {
    return `<img src="${project.image}" width="${project.imageWidth}" height="${project.imageHeight}"
        alt="${project.imageAlt}" loading="${loading}" decoding="async">`;
}

function renderProjectLinks(project, onDetailPage) {
    const detailsLink = onDetailPage ? "" : `
        <a href="project-details.html?id=${encodeURIComponent(project.id)}" class="button button-primary">
            Project details <span class="arrow" aria-hidden="true">↗</span>
        </a>`;

    return `<div class="project-links">
        ${detailsLink}
        <a href="${project.liveLink}" class="button ${onDetailPage ? "button-primary" : "button-outline"}" target="_blank" rel="noopener">
            Live demo <span class="arrow" aria-hidden="true">↗</span>
        </a>
        <a href="${project.githubLink}" class="text-link" target="_blank" rel="noopener">
            Source code <span class="arrow" aria-hidden="true">↗</span>
        </a>
    </div>`;
}

const projectsGrid = document.querySelector("#projects-grid");

if (projectsGrid) {
    projectsGrid.insertAdjacentHTML("beforeend", projects.map(project => `
        <article class="project-card">
            <div class="project-image">
                ${renderProjectImage(project, "lazy")}
            </div>
            <div class="project-content">
                <p class="eyebrow">${project.category}</p>
                <h3>${project.title}</h3>
                <p class="project-summary">${project.summary}</p>
                ${renderTechStack(project)}
                ${renderProjectLinks(project, false)}
            </div>
        </article>
    `).join(""));
}

const detailContainer = document.querySelector("#project-detail-container");

if (detailContainer) {
    const projectId = new URLSearchParams(window.location.search).get("id");
    const project = projects.find(item => item.id === projectId);

    if (project) {
        document.title = `${project.title} — Muzammil`;
        detailContainer.innerHTML = `
            <article>
                <header class="detail-header">
                    <div>
                        <p class="eyebrow">${project.category}</p>
                        <h1>${project.title}<span class="accent">.</span></h1>
                        <p class="detail-summary">${project.summary}</p>
                    </div>
                    ${renderProjectLinks(project, true)}
                </header>

                <figure class="detail-image">
                    ${renderProjectImage(project, "eager")}
                    <figcaption>${project.imageCaption}</figcaption>
                </figure>

                <div class="detail-content">
                    <section class="overview" aria-labelledby="overview-title">
                        <h2 id="overview-title">Overview</h2>
                        <p>${project.description}</p>
                    </section>
                    <section class="detail-tech" aria-labelledby="stack-title">
                        <h2 id="stack-title">Technology</h2>
                        ${renderTechStack(project)}
                    </section>
                    <section class="feature-section" aria-labelledby="feature-title">
                        <h2 id="feature-title">Key features</h2>
                        <ul class="feature-list">
                            ${project.features.map(feature => `<li>${feature}</li>`).join("")}
                        </ul>
                    </section>
                </div>
            </article>`;
    } else {
        document.title = "Project not found — Muzammil";
        detailContainer.innerHTML = `
            <div class="empty-state">
                <h1>Project not found<span class="accent">.</span></h1>
                <a class="button button-primary" href="index.html#projects">Back to work <span class="arrow" aria-hidden="true">↗</span></a>
            </div>`;
    }
}
