let API = "http://localhost:5000";
let token = "";
let backendReady = false;

// Try to read backend port written by the backend at startup (frontend/backend_port.json)
(async function discoverBackend() {
  try {
    const res = await fetch('/backend_port.json', { cache: 'no-store' });
    if (res.ok) {
      const j = await res.json();
      if (j && j.port) {
        API = `http://127.0.0.1:${j.port}`;
        console.log('✓ Discovered backend at', API);
        document.getElementById('status') && (document.getElementById('status').textContent = `Backend: ${API}`);
        backendReady = true;
      }
    } else {
      console.warn('backend_port.json not found, using default:', API);
      document.getElementById('status') && (document.getElementById('status').textContent = `Backend: ${API} (default)`);
      backendReady = true;
    }
  } catch (e) {
    console.warn('Could not discover backend, using default:', API, e.message);
    document.getElementById('status') && (document.getElementById('status').textContent = `Backend: ${API} (default)`);
    backendReady = true;
  }
})();

function register() {
  fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  }).then(r => r.json()).then(console.log);
}

function login() {
  fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  }).then(r => r.json()).then(data => {
    token = data.token;
    loadFeed();
  });
}

function loadFeed() {
  fetch(`${API}/posts/feed`)
    .then(r => r.json())
    .then(posts => {
      feed.innerHTML = posts.map(p => `
        <div class="post">
          <strong>${p.user.username}</strong>: ${p.text}
          <button onclick="likePost('${p._id}')">❤️</button>
        </div>
      `).join("");
    });
}

function likePost(id) {
  fetch(`${API}/posts/${id}/like`, {
    method: "POST",
    headers: { "Authorization": token }
  });
}
