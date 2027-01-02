# Modern Interactive Portfolio & DevStudio

Personal portfolio website for **Navya** (B.Tech in Artificial Intelligence and Machine Learning), built as part of the **SkillMe Full Stack Engineer Internship**.

- **Week 1:** Semantic HTML structure, core CSS styling, color theme, and personal portfolio sections (`Home`, `About`, `Projects`, `Contact`).
- **Week 2:** Mobile-first responsive layout, accessible hamburger menu, dynamic project card rendering, and interactive category filtering with vanilla JavaScript.
- **Week 3:** Live GitHub repositories integration via the GitHub REST API, and Light/Dark Mode with CSS variables and `localStorage` persistence.

## Technologies Used

- **HTML:** Semantic markup (`header`, `nav`, `main`, `section`, `article`, `footer`), viewport configuration, and accessible ARIA attributes.
- **CSS:** Mobile-first responsive layout with Flexbox & CSS Grid, media queries (`768px`, `1024px`), CSS custom properties (`:root` and `body.dark`), hover effects, and smooth transitions.
- **JavaScript:** Vanilla ES6+ (`querySelector`, `addEventListener`, `map()`, `filter()`, template literals, `async`/`await`, `fetch()`, `try`/`catch`, and `localStorage`).

## Project Structure

```text
My-Portfolio/
├── images/          # Folder for portfolio images/assets
├── index.html       # Semantic HTML layout (projects & GitHub repos containers)
├── style.css        # Mobile-first responsive CSS, media queries & dark theme
├── script.js        # Vanilla JS (menu, project cards, filters, GitHub API, theme)
└── README.md        # Project documentation and setup instructions
```

## Week 2 Features

### Responsive Design (Mobile-First)
- Uses the `<meta name="viewport" content="width=device-width, initial-scale=1.0">` tag.
- **Mobile (`375px`):** Project cards stack in a single column (`1fr`) with a collapsible hamburger menu and no horizontal scrolling.
- **Tablet (`768px+`):** Inline navigation bar (hamburger button hidden) and a 2-column project grid.
- **Desktop (`1024px+`):** Spacious layout with a 3-column project grid.
- Smooth hover effects, transitions, and responsive spacing while preserving the Week 1 navy (`#1e3a5f`) and light ice-blue (`#eaf0f6`) color palette.

### JavaScript Functionality (`script.js`)
- Connected with `<script src="script.js" defer></script>` and logs a confirmation message to the browser console.
- **Accessible Mobile Hamburger Menu:**
  - Visible only on mobile screens and hidden on tablet/desktop (`768px+`).
  - Toggles the `.open` class on `<nav>` and updates `aria-expanded` and `aria-label`.
  - Automatically closes when a navigation link is clicked, when `Escape` is pressed, or when resizing to desktop width.
- **Dynamic Project Cards:**
  - Stores projects in a `projects` array of objects (`title`, `description`, `tags`, `link`).
  - Renders cards into the empty `.project-container` via `renderProjects()` using `map()`, template literals, and `innerHTML` (clearing the container before each render).
  - Adding a new object to `projects` automatically displays a new card without modifying `index.html`.
- **Category Filter Buttons (`All`, `HTML/CSS`, `JavaScript`):**
  - Uses `array.filter()` and `addEventListener()` to filter and re-render cards dynamically.
  - Highlights the active filter button with `.active` and updates `aria-pressed`.
  - Displays a live project count (`Showing X of Y projects`).

### Project Links Note
- **Personal Portfolio** and **Interactive Project Showcase** link to this verified repository (`https://github.com/navyareddyyaramala415-blip/My-Portfolio`).
- **Smart Travel Planner** links to its live GitHub repository (`https://github.com/navyareddyyaramala415-blip/smart-travel-planner`).

## Week 3 Features

### Live GitHub API Integration (`#github-repos`)
- Fetches real public repositories dynamically via `async function loadRepos()` using `fetch()` and `await response.json()` from:
  `https://api.github.com/users/navyareddyyaramala415-blip/repos?per_page=100`
- Sorts repositories by `stargazers_count` (highest first), breaking ties by `updated_at` (most recently updated first), and renders up to 6 cards (no fake repository data).
- Responsive grid matching the portfolio breakpoints: 1 column on mobile (`375px`), 2 columns on tablet (`768px+`), and 3 columns on desktop (`1024px+`).

### Repository Cards
- Each card displays:
  - Repository name
  - Description (shows `"No description yet"` when `null` or empty)
  - Main programming language badge (shows `"Not specified"` when `null`)
  - Star count (`★`)
  - Clickable link opening the GitHub repository in a new tab (`target="_blank" rel="noopener noreferrer"`)
- Dynamic text from the API is safely HTML-escaped before rendering.

### Loading & Error Handling
- Displays a visible `"Loading..."` message (`#repos-status`, `aria-live="polite"`) while fetching from GitHub.
- Checks `response.ok` and wraps the request in `try`/`catch` to handle HTTP errors (including GitHub API rate limits `403`), network failures, and empty repository lists.
- Automatically removes/hides the `"Loading..."` message once data finishes loading or replaces it with a friendly error message if the request fails.

### Light & Dark Mode
- Visible `#theme-toggle` button in the header/navigation on both mobile and desktop screens.
- Uses CSS custom properties (`:root` for Light Mode and `body.dark` overrides for Dark Mode) covering page backgrounds, surfaces/cards, text, muted text, headings, links, buttons, borders, tags, hero gradient, error messages, and shadows.
- Maintains strong text contrast and smooth transitions while keeping the responsive layout and mobile navigation intact.

### `localStorage` Theme Persistence
- Saves the selected theme as `"dark"` or `"light"` in `localStorage` under the key `"theme"`.
- Reads and applies the saved theme automatically on page load / refresh.
- Defaults to **Light Mode** when no saved theme exists (and handles blocked `localStorage` gracefully without errors).

## How to Run Locally

1. Clone or open the repository folder:
   ```bash
   git clone https://github.com/navyareddyyaramala415-blip/My-Portfolio.git
   cd My-Portfolio
   ```
2. Open `index.html` directly in any modern web browser **or** use the **Live Server** extension in VS Code to preview it locally.
3. Open **Chrome DevTools** (`F12` or `Ctrl+Shift+I`) -> **Console** tab to verify the message `"Portfolio script.js is running!"` and confirm there are no errors.

## How to Test Responsiveness & Features

1. Open DevTools (`F12`) and toggle **Device Toolbar** (`Ctrl+Shift+M`).
2. Test at **375px** width (mobile):
   - Confirm project cards stack in 1 column with no horizontal scrolling.
   - Click the hamburger menu button to open and close the navigation.
   - Click a navigation link and confirm the menu closes automatically.
3. Test at **768px** width (tablet):
   - Confirm the hamburger button is hidden and nav links appear inline.
   - Confirm project cards arrange in 2 columns.
4. Test at **1024px+** width (desktop):
   - Confirm the hamburger button is hidden and project cards display in a 3-column row.
5. Click the **All**, **HTML/CSS**, and **JavaScript** filter buttons:
   - `All` shows all 3 projects.
   - `HTML/CSS` shows **Personal Portfolio**, **Interactive Project Showcase**, and **Smart Travel Planner**.
   - `JavaScript` shows **Interactive Project Showcase** and **Smart Travel Planner**.
   - Confirm the active button stays highlighted.
6. Test **Live GitHub Repositories**:
   - Confirm `"Loading..."` appears briefly and disappears once live repository cards load.
   - Confirm each card shows repository name, description (or `"No description yet"`), language, star count, and opens the GitHub repo in a new tab.
7. Test **Dark Mode & Persistence**:
   - Click the **Dark** button in the header and confirm all sections, cards, navigation, and buttons switch cleanly to Dark Mode with readable contrast.
   - Refresh the page (`F5`) and confirm Dark Mode persists from `localStorage`.
   - Click **Light**, refresh again, and confirm Light Mode persists.
