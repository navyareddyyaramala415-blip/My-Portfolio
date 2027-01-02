// Confirm JavaScript is connected and running
console.log("Portfolio script.js is running!");

/* ========================================
   1. Project Data Array
   Add a new object here to automatically
   display a new project card on the page.
   ======================================== */
const projects = [
    {
        title: "Personal Portfolio",
        description:
            "A responsive personal portfolio website built with HTML and CSS to showcase my skills, education, and projects.",
        tags: ["HTML/CSS"],
        link: "https://github.com/navyareddyyaramala415-blip/My-Portfolio"
    },
    {
        title: "Interactive Project Showcase",
        description:
            "Week 2 DevStudio upgrade featuring a mobile hamburger menu, dynamic project rendering, and category filtering with vanilla JavaScript.",
        tags: ["HTML/CSS", "JavaScript"],
        link: "https://github.com/navyareddyyaramala415-blip/My-Portfolio"
    },
    {
        title: "Smart Travel Planner",
        description:
            "A full-stack travel planning web app featuring 25 Indian destination guides, interactive Leaflet/OpenStreetMap maps, search and category filtering, traveler ratings & reviews, custom trip planning, budget calculator, booking management (REST API + MySQL), and JWT authentication.",
        tags: ["HTML/CSS", "JavaScript", "Leaflet.js", "Java", "Spring Boot", "MySQL", "JWT"],
        link: "https://github.com/navyareddyyaramala415-blip/smart-travel-planner"
    }
];

/* ========================================
   2. DOM Element Selection
   ======================================== */
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
const navLinks = document.querySelectorAll("#primary-nav a");
const projectsContainer = document.querySelector(".project-container");
const projectCount = document.querySelector("#project-count");
const filterButtons = document.querySelectorAll(".filter-btn");

/* ========================================
   3. Mobile Hamburger Menu
   ======================================== */
function closeMobileMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Automatically close the mobile menu when a nav link is clicked
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            closeMobileMenu();
        });
    });

    // Close the mobile menu on Escape key press
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && nav.classList.contains("open")) {
            closeMobileMenu();
        }
    });

    // Reset menu state when resizing to tablet/desktop width
    window.addEventListener("resize", () => {
        if (window.innerWidth >= 768 && nav.classList.contains("open")) {
            closeMobileMenu();
        }
    });
}

/* ========================================
   4. Render Project Cards Dynamically
   ======================================== */
function renderProjects(projectList = projects) {
    if (!projectsContainer) return;

    // Clear existing cards before every render
    projectsContainer.innerHTML = "";

    if (projectCount) {
        const label = projects.length === 1 ? "project" : "projects";
        projectCount.textContent = `Showing ${projectList.length} of ${projects.length} ${label}`;
    }

    if (projectList.length === 0) {
        projectsContainer.innerHTML = `
            <p class="empty-message">No projects match this filter yet.</p>
        `;
        return;
    }

    // Build HTML for each project card using map() and template literals
    const cardsHTML = projectList
        .map((project) => {
            const tagsHTML = project.tags
                .map((tag) => `<span class="tag">${tag}</span>`)
                .join("");

            const hasRealLink = project.link && project.link !== "#";
            const linkHTML = hasRealLink
                ? `<a class="project-link" href="${project.link}" target="_blank" rel="noopener noreferrer">View on GitHub &rarr;</a>`
                : `<span class="project-link project-link-placeholder" title="No public link added yet">Link Coming Soon (Placeholder)</span>`;

            return `
                <article class="project-card">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-tags">
                        ${tagsHTML}
                    </div>
                    ${linkHTML}
                </article>
            `;
        })
        .join("");

    projectsContainer.innerHTML = cardsHTML;
}

/* ========================================
   5. Project Filter Buttons
   ======================================== */
function applyFilter(selectedFilter) {
    // Update active button state and aria-pressed attribute
    filterButtons.forEach((button) => {
        const isActive = button.dataset.filter === selectedFilter;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    // Filter projects array using array.filter()
    if (selectedFilter === "All") {
        renderProjects(projects);
    } else {
        const filteredProjects = projects.filter((project) =>
            project.tags.includes(selectedFilter)
        );
        renderProjects(filteredProjects);
    }
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;
        applyFilter(selectedFilter);
    });
});

// Initial render on page load
renderProjects(projects);

/* ========================================
   6. Live GitHub Repositories (Week 3)
   ======================================== */
const GITHUB_USERNAME = "navyareddyyaramala415-blip";
const reposContainer = document.querySelector("#repos-container");
const reposStatus = document.querySelector("#repos-status");

function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function renderRepos(repos) {
    if (!reposContainer) return;

    reposContainer.innerHTML = "";

    const cardsHTML = repos
        .map((repo) => {
            const name = escapeHTML(repo.name || "Untitled repository");
            const description =
                repo.description && repo.description.trim() !== ""
                    ? escapeHTML(repo.description)
                    : "No description yet";
            const language = escapeHTML(repo.language || "Not specified");
            const stars = Number(repo.stargazers_count) || 0;
            const repoUrl = escapeHTML(repo.html_url || `https://github.com/${GITHUB_USERNAME}`);

            return `
                <article class="repo-card">
                    <h3>${name}</h3>
                    <p>${description}</p>
                    <div class="repo-meta">
                        <span class="repo-language">${language}</span>
                        <span class="repo-stars" aria-label="${stars} stars">★ ${stars}</span>
                    </div>
                    <a class="project-link" href="${repoUrl}" target="_blank" rel="noopener noreferrer">View Repository &rarr;</a>
                </article>
            `;
        })
        .join("");

    reposContainer.innerHTML = cardsHTML;
}

async function loadRepos() {
    if (!reposContainer || !reposStatus) return;

    reposStatus.textContent = "Loading...";
    reposStatus.classList.remove("error");
    reposStatus.hidden = false;
    reposContainer.innerHTML = "";

    try {
        const response = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`
        );

        if (!response.ok) {
            if (response.status === 403) {
                throw new Error("GitHub API rate limit reached. Please try again in a few minutes.");
            }
            throw new Error(`GitHub API request failed (status ${response.status}).`);
        }

        const repos = await response.json();

        if (!Array.isArray(repos) || repos.length === 0) {
            reposStatus.textContent = "No public repositories found yet.";
            return;
        }

        // Sort by star count (highest first), then most recently updated
        const sortedRepos = [...repos].sort((a, b) => {
            const starDiff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
            if (starDiff !== 0) return starDiff;
            return new Date(b.updated_at) - new Date(a.updated_at);
        });

        // Display up to 6 repositories (shows at least 5 if available)
        renderRepos(sortedRepos.slice(0, 6));

        // Remove the loading message once data finishes loading
        reposStatus.textContent = "";
        reposStatus.hidden = true;
    } catch (error) {
        console.error("Failed to load GitHub repositories:", error);
        reposContainer.innerHTML = "";
        reposStatus.classList.add("error");
        reposStatus.textContent =
            "Sorry, we couldn't load live GitHub repositories right now. Please check your connection or try again later.";
    }
}

loadRepos();

/* ========================================
   7. Dark Mode Toggle & Persistence (Week 3)
   ======================================== */
const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark", isDark);

    if (themeToggle) {
        themeToggle.textContent = isDark ? "Light" : "Dark";
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }
}

function getSavedTheme() {
    try {
        const saved = localStorage.getItem("theme");
        return saved === "dark" ? "dark" : "light";
    } catch (error) {
        return "light";
    }
}

// Default to Light Mode when no theme is saved
applyTheme(getSavedTheme());

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDarkNow = document.body.classList.contains("dark");
        const nextTheme = isDarkNow ? "light" : "dark";
        applyTheme(nextTheme);

        try {
            localStorage.setItem("theme", nextTheme);
        } catch (error) {
            console.warn("Unable to save theme preference:", error);
        }
    });
}
