// Sample initial apps data
const defaultApps = [
  {
    id: 1,
    name: "Spotify Premod",
    version: "v8.9.xx",
    description: "Unlimited skips, no ads, offline listening, and premium features unlocked.",
    icon: "https://via.placeholder.com/80/1DB954/FFFFFF?text=SP",
    downloadUrl: "#"
  },
  {
    id: 2,
    name: "YouTube Premod",
    version: "v19.xx",
    description: "Background play, no ads, picture-in-picture, and premium features.",
    icon: "https://via.placeholder.com/80/FF0000/FFFFFF?text=YT",
    downloadUrl: "#"
  },
  {
    id: 3,
    name: "Netflix Premod",
    version: "v8.xx",
    description: "Full premium access, higher quality streaming, and no restrictions.",
    icon: "https://via.placeholder.com/80/E50914/FFFFFF?text=NF",
    downloadUrl: "#"
  },
  {
    id: 4,
    name: "Instagram Premod",
    version: "v300.xx",
    description: "Download stories, no ads, enhanced features, and more.",
    icon: "https://via.placeholder.com/80/E4405F/FFFFFF?text=IG",
    downloadUrl: "#"
  }
];

// Load apps from localStorage or use default
function loadApps() {
  const stored = localStorage.getItem('yobihApps');
  return stored ? JSON.parse(stored) : defaultApps;
}

function saveApps(apps) {
  localStorage.setItem('yobihApps', JSON.stringify(apps));
}

function renderApps(apps) {
  const grid = document.getElementById('apps-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  if (apps.length === 0) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--muted);">No apps available yet. Check back soon!</p>';
    return;
  }
  
  apps.forEach(app => {
    const card = document.createElement('div');
    card.className = 'app-card';
    card.innerHTML = `
      <img src="${app.icon}" alt="${app.name}" class="app-icon" onerror="this.src='https://via.placeholder.com/80/2a2a4a/FFFFFF?text=APP'">
      <h3>${app.name}</h3>
      <div class="version">${app.version || 'Latest'}</div>
      <p class="description">${app.description}</p>
      <a href="${app.downloadUrl}" class="download-btn" ${app.downloadUrl === '#' ? 'onclick="alert(\'Download link not set yet. Admin needs to update it.\'); return false;"' : 'target="_blank" download'}>Download Premod</a>
    `;
    grid.appendChild(card);
  });
}

// Search functionality
function setupSearch() {
  const searchInput = document.getElementById('search');
  if (!searchInput) return;
  
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const apps = loadApps();
    const filtered = apps.filter(app => 
      app.name.toLowerCase().includes(query) || 
      app.description.toLowerCase().includes(query)
    );
    renderApps(filtered);
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  const apps = loadApps();
  renderApps(apps);
  setupSearch();
});

// Export for admin page
window.YobihApps = { loadApps, saveApps, renderApps };