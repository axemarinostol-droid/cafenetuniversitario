/* ═══════════════════════════════════════
   CAFÉ-NET UCH · auth.js
   Compatible con file:// — sin flashing
═══════════════════════════════════════ */

const SESSION_KEY       = 'cafenet_session';
const REDIRECT_FLAG      = 'cafenet_redirecting'; // bandera anti-loop
const USER_PERSIST_KEY   = 'cafenet_user_storage';

function getPersistedUsers() {
  try {
    const raw = localStorage.getItem(USER_PERSIST_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function getPersistedUser(role, code) {
  if (!role || !code) return null;
  const key = `${role}|${code}`;
  return getPersistedUsers()[key] || null;
}

function savePersistedUser(role, code, data) {
  if (!role || !code || !data) return;
  const key = `${role}|${code}`;
  const current = getPersistedUsers();
  current[key] = data;
  localStorage.setItem(USER_PERSIST_KEY, JSON.stringify(current));
}

function loadPersistedUser(role, code, baseUser) {
  const persisted = getPersistedUser(role, code);
  return persisted ? Object.assign({}, baseUser, persisted) : baseUser;
}

function saveSession(role, user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ role, user }));
  savePersistedUser(role, user.codigo, user);
  // Limpiar bandera al guardar sesión nueva
  sessionStorage.removeItem(REDIRECT_FLAG);
}

function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function requireSession(expectedRole) {
  // Si ya estamos redirigiendo, no hacer nada más
  if (sessionStorage.getItem(REDIRECT_FLAG)) return null;

  const s = getSession();

  if (!s) {
    sessionStorage.setItem(REDIRECT_FLAG, '1');
    window.location.replace(getRootPath() + 'index.html');
    return null;
  }

  if (expectedRole && s.role !== expectedRole) {
    sessionStorage.setItem(REDIRECT_FLAG, '1');
    const dest = s.role === 'estudiante'
      ? getRootPath() + 'pages/estudiante/inicio.html'
      : getRootPath() + 'pages/trabajador/dashboard.html';
    window.location.replace(dest);
    return null;
  }

  // Sesión válida — limpiar bandera
  sessionStorage.removeItem(REDIRECT_FLAG);
  return s;
}

function logout() {
  // 1. Marcar que estamos saliendo (evita que otras páginas redirijan)
  sessionStorage.setItem(REDIRECT_FLAG, '1');
  // 2. Borrar sesión
  clearSession();
  // 3. Ir al login reemplazando el historial (no se puede volver atrás)
  window.location.replace(getRootPath() + 'index.html');
}

function getRootPath() {
  const path = window.location.pathname.replace(/\\/g, '/');
  const parts = path.split('/').filter(p => p.length > 0);
  const pagesIdx = parts.indexOf('pages');
  if (pagesIdx !== -1) return '../../';
  return '';
}

/* ── TOAST ── */
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ── MODALES ── */
function openModal(id)  { const el = document.getElementById(id); if (el) el.classList.add('open'); }
function closeModal(id) { const el = document.getElementById(id); if (el) el.classList.remove('open'); }

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-overlay').forEach(el => {
    el.addEventListener('click', e => { if (e.target === el) el.classList.remove('open'); });
  });
});
