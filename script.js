function renderTechStack(project) {
    if (!project.tech?.length) return "";

    return `<ul class="tech-stack" aria-label="Technology stack">
        ${project.tech.map(technology => `<li>${technology}</li>`).join("")}
    </ul>`;
}

function renderProjectImage(visual, loading) {
    const dimensions = visual.imageWidth && visual.imageHeight
        ? `width="${visual.imageWidth}" height="${visual.imageHeight}"`
        : "";

    return `<img src="${visual.image}" ${dimensions}
        alt="${visual.imageAlt ?? ""}" loading="${loading}" decoding="async">`;
}

function renderProjectLinks(project, onDetailPage) {
    const links = [];

    if (!onDetailPage) {
        links.push(`
            <a href="project-details.html?id=${encodeURIComponent(project.id)}" class="button button-primary">
                View details <span class="arrow" aria-hidden="true">↗</span>
            </a>`);
    }

    if (project.liveLink) {
        links.push(`
            <a href="${project.liveLink}" class="button ${onDetailPage ? "button-primary" : "button-outline"}" target="_blank" rel="noopener">
                Live demo <span class="arrow" aria-hidden="true">↗</span>
            </a>`);
    }

    if (project.githubLink) {
        links.push(`
            <a href="${project.githubLink}" class="text-link" target="_blank" rel="noopener">
                Source code <span class="arrow" aria-hidden="true">↗</span>
            </a>`);
    }

    return links.length ? `<div class="project-links">${links.join("")}</div>` : "";
}

function renderVisuals(project) {
    const visuals = project.visuals?.length ? project.visuals : project.image ? [project] : [];

    return visuals.map((visual, index) => `
        <figure class="detail-image">
            ${renderProjectImage(visual, index === 0 ? "eager" : "lazy")}
            ${visual.imageCaption ? `<figcaption>${visual.imageCaption}</figcaption>` : ""}
        </figure>
    `).join("");
}

function renderFeatures(project) {
    const highlights = project.highlights?.length;
    const features = highlights ? project.highlights : project.features;
    if (!features?.length) return "";

    return `<section class="feature-section" aria-labelledby="feature-title">
        <h2 id="feature-title">Key features</h2>
        <ul class="${highlights ? "feature-cards" : "feature-list"}">
            ${features.map(feature => highlights
                ? `<li><h3>${feature.title}</h3><p>${feature.description}</p></li>`
                : `<li>${feature}</li>`).join("")}
        </ul>
    </section>`;
}

const projectsGrid = document.querySelector("#projects-grid");

if (projectsGrid) {
    projectsGrid.insertAdjacentHTML("beforeend", projects.map(project => `
        <article class="project-card">
            ${project.image ? `<div class="project-image">${renderProjectImage(project, "lazy")}</div>` : ""}
            <div class="project-content">
                ${project.category ? `<p class="eyebrow">${project.category}</p>` : ""}
                <h3>${project.title}</h3>
                ${project.summary ? `<p class="project-summary">${project.summary}</p>` : ""}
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
        const overview = project.overview || project.description;
        const sections = [];
        if (overview) {
            sections.push(`<section class="overview" aria-labelledby="overview-title">
                <h2 id="overview-title">Overview</h2>
                <p>${overview}</p>
            </section>`);
        }
        if (project.tech?.length) {
            sections.push(`<section class="detail-tech" aria-labelledby="stack-title">
                <h2 id="stack-title">Technology</h2>
                ${renderTechStack(project)}
            </section>`);
        }
        const features = renderFeatures(project);
        if (features) sections.push(features);
        document.title = `${project.title} — Muzammil`;
        detailContainer.innerHTML = `
            <article>
                <header class="detail-header">
                    <div>
                        ${project.category ? `<p class="eyebrow">${project.category}</p>` : ""}
                        <h1>${project.title}<span class="accent">.</span></h1>
                        ${project.summary ? `<p class="detail-summary">${project.summary}</p>` : ""}
                    </div>
                    ${renderProjectLinks(project, true)}
                </header>
                ${renderVisuals(project)}
                ${sections.length ? `<div class="detail-content">${sections.join("")}</div>` : ""}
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
