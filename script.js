const username = 'broyadav780-netizen';
const projectGrid = document.querySelector('#projects');
const repoCount = document.querySelector('#repo-count');
document.querySelector('#year').textContent = new Date().getFullYear();

const featuredProjects = [
  {
    name: 'foodlabel-lens',
    description: 'A responsive prototype that makes packaged-food labels easier to understand, with explainable flags and suggested food swaps.'
  },
  {
    name: 'civic-pulse',
    description: 'A citizen-facing React and Tailwind prototype for reporting civic issues, tracking reports, and viewing issue details.'
  },
  {
    name: 'Antariksh-Lab',
    description: 'A student-focused space science lab with four self-contained learning projects, including a solar-system model and study tools.'
  },
  {
    name: 'campus-clash',
    description: 'A responsive sports and esports event directory with search, category filters, and a sample registration flow.'
  },
  {
    name: 'GenAI-Week2-Lab',
    description: 'A collection of eight small GenAI practice projects, from an offline resume maker to a billing PWA prototype.'
  }
];

function escapeHtml(value = '') {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function renderRepositories(repositories) {
  const projects = featuredProjects
    .map((featured) => ({ ...featured, repository: repositories.find((repo) => repo.name.toLowerCase() === featured.name.toLowerCase()) }))
    .filter((item) => item.repository && !item.repository.private);

  repoCount.textContent = `${String(projects.length).padStart(2, '0')} FEATURED PUBLIC PROJECTS / GITHUB`;
  if (!projects.length) {
    projectGrid.innerHTML = `<div class="empty-state">No featured public repositories could be loaded. <a href="https://github.com/${username}?tab=repositories">Browse my repositories on GitHub ↗</a></div>`;
    return;
  }

  projectGrid.innerHTML = projects.map((item, index) => {
    const repo = item.repository;
    return `
      <article class="project-card">
        <span class="project-index">${String(index + 1).padStart(2, '0')} / FEATURED</span>
        <h3>${escapeHtml(repo.name.replace(/[-_]/g, ' '))}</h3>
        <p>${escapeHtml(item.description)}</p>
        <div class="project-bottom">
          <span class="project-language">${escapeHtml(repo.language || 'OPEN SOURCE')}</span>
          <span class="project-stats"><span>☆ ${repo.stargazers_count}</span><span>⑂ ${repo.forks_count}</span></span>
        </div>
        <a class="project-link" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noreferrer" aria-label="Explore ${escapeHtml(repo.name)} on GitHub"></a>
      </article>`;
  }).join('');
}

async function loadRepositories() {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    renderRepositories(await response.json());
  } catch (error) {
    console.error('Unable to load GitHub repositories:', error);
    repoCount.textContent = 'FEATURED GITHUB PROJECTS';
    projectGrid.innerHTML = `<div class="empty-state">Projects could not load right now. <a href="https://github.com/${username}?tab=repositories">View the public repositories directly on GitHub ↗</a></div>`;
  }
}

loadRepositories();

