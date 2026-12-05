const username = 'broyadav780-netizen';
const projectGrid = document.querySelector('#projects');
const repoCount = document.querySelector('#repo-count');
document.querySelector('#year').textContent = new Date().getFullYear();

function escapeHtml(value = '') {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function renderRepositories(repositories) {
  const featured = repositories
    .filter((repo) => !repo.fork && !repo.archived)
    .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 6);

  repoCount.textContent = `${String(featured.length).padStart(2, '0')} PUBLIC PROJECT${featured.length === 1 ? '' : 'S'} / GITHUB`;
  if (!featured.length) {
    projectGrid.innerHTML = `<div class="empty-state">No public projects are available to feature yet. Browse <a href="https://github.com/${username}?tab=repositories">all repositories</a> on GitHub.</div>`;
    return;
  }

  projectGrid.innerHTML = featured.map((repo, index) => `
    <article class="project-card">
      <span class="project-index">${String(index + 1).padStart(2, '0')} / REPOSITORY</span>
      <h3>${escapeHtml(repo.name.replace(/[-_]/g, ' '))}</h3>
      <p>${escapeHtml(repo.description || 'An open-source project. Visit the repository to explore the code and documentation.')}</p>
      <div class="project-bottom">
        <span class="project-language">${escapeHtml(repo.language || 'SOURCE CODE')}</span>
        <span class="project-stats"><span>☆ ${repo.stargazers_count}</span><span>⑂ ${repo.forks_count}</span></span>
      </div>
      <a class="project-link" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noreferrer" aria-label="Explore ${escapeHtml(repo.name)} on GitHub"></a>
    </article>`).join('');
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
    repoCount.textContent = 'GITHUB PROJECTS';
    projectGrid.innerHTML = `<div class="empty-state">Projects could not load right now. <a href="https://github.com/${username}?tab=repositories">View the public repositories directly on GitHub ↗</a></div>`;
  }
}

loadRepositories();

