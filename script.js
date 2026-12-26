document.addEventListener('DOMContentLoaded', () => {

    // DOM Elements
    const projectsGrid = document.getElementById('projects-grid');
    const header = document.querySelector('.glass-nav');

    // Render Projects
    if (projectsGrid && typeof projects !== 'undefined') {
        projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'project-card fade-on-scroll';

            card.innerHTML = `
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}">
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.description}</p>
                    <div class="tech-stack">
                        ${project.tech.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="project-details.html?id=${project.id}" class="btn-secondary">Details</a>
                        <a href="${project.liveLink}" class="btn-secondary" target="_blank">Live Demo</a>
                        <a href="${project.githubLink}" class="social-icon" target="_blank" title="GitHub"><i class="fab fa-github"></i> ↗</a>
                    </div>
                </div>
            `;
            projectsGrid.appendChild(card);
        });
    }

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-on-scroll').forEach(el => {
        observer.observe(el);
    });
});
