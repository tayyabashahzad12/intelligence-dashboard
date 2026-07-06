const API_BASE = '/api';

function getToken() { return localStorage.getItem('token'); }
function getUser() { const u = localStorage.getItem('user'); return u ? JSON.parse(u) : null; }
function isAuthenticated() { return !!getToken(); }

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/auth/login.html';
}

async function fetchWithAuth(url, options = {}) {
    const token = getToken();
    if (!token) { logout(); throw new Error('No token'); }
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...options.headers
    };
    const res = await fetch(`${API_BASE}${url}`, { ...options, headers });
    if (res.status === 401) { logout(); throw new Error('Session expired'); }
    return res;
}

function showNotification(msg, type = 'success') {
    const div = document.createElement('div');
    div.textContent = msg;
    div.style.position = 'fixed';
    div.style.bottom = '20px';
    div.style.right = '20px';
    div.style.padding = '12px 24px';
    div.style.borderRadius = '30px';
    div.style.background = type === 'success' ? '#00aa66' : '#ff4444';
    div.style.color = 'white';
    div.style.zIndex = '9999';
    div.style.boxShadow = '0 0 15px rgba(0,0,0,0.3)';
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

function formatDate(dateStr) {
    return new Date(dateStr).toLocaleString();
}