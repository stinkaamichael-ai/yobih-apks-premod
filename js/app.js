let apps = [];

async function loadApps() {
  try {
    const response = await fetch('apps.json');
    apps = await response.json();
    // Also check localStorage for admin-added apps
    const localApps = JSON.parse(localStorage.getItem('yobihApps') || '[]');
    if (localApps.length) {
      apps = [...apps, ...localApps];
    }
    renderApps(apps);
  } catch (err) {
    console.error('Failed to load apps', err);
    document.getElementById('appsGrid').innerHTML = '<p>Failed to load apps. Please refresh.</p>';
  }
}

function renderApps(appsToRender) {
  const grid = document.getElementById('appsGrid');
  if (!appsToRender.length) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;">No apps found.</p>';
    return;
  }

  grid.innerHTML = appsToRender.map(app => `
    <div class="app-card">
      <img src="${app.icon}" alt="${app.name}">
      <h3>${app.name}</h3>
      <div class="app-meta">${app.version} • ${app.size} • ${app.downloads.toLocaleString()} downloads</div>
      <p class="app-desc">${app.description}</p>
      <div class="mod-features">
        ${app.modFeatures.map(f => `<span class="mod-tag">${f}</span>`).join('')}
      </div>
      <a href="${app.download}" class="download-btn" download>Download APK</a>
    </div>
  `).join('');
}

// Search
document.getElementById('search').addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = apps.filter(app => 
    app.name.toLowerCase().includes(term) || 
    app.description.toLowerCase().includes(term) ||
    app.category.toLowerCase().includes(term)
  );
  renderApps(filtered);
});

// Filters
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.category;
    const filtered = cat === 'all' ? apps : apps.filter(a => a.category === cat);
    renderApps(filtered);
  });
});

loadApps();
