/* ═══════════════════════════════════════
   CAFÉ-NET UCH · sidebar.js
═══════════════════════════════════════ */

function buildSidebar(role, activePage) {
  const session = requireSession(role);
  if (!session) return null;

  const isWorker = role === 'trabajador';
  const u = session.user;
  const initials = ((u.nombre || ' ')[0] + (u.apellido || ' ')[0]).toUpperCase();
  const root = getRootPath();
  const sub  = isWorker ? 'trabajador' : 'estudiante';

  const navEst = [
    { section: 'Mi Cuenta' },
    { page: 'inicio',      icon: '🏠', label: 'Inicio' },
    { page: 'menu',        icon: '🍽️', label: 'Ver Menú' },
    { page: 'pedidos',     icon: '🧾', label: 'Mis Pedidos' },
    { page: 'puntos',      icon: '⭐', label: 'Mis Puntos' },
    { page: 'promociones', icon: '🎁', label: 'Promociones' },
    { section: 'Soporte' },
    { page: 'ayuda',       icon: '❓', label: 'Ayuda' },
  ];

  const navTrab = [
    { section: 'Panel' },
    { page: 'dashboard',    icon: '📊', label: 'Dashboard' },
    { page: 'pedidos',      icon: '🧾', label: 'Pedidos' },
    { page: 'gestion-menu', icon: '🍽️', label: 'Gestión Menú' },
    { page: 'nueva-venta',  icon: '💳', label: 'Nueva Venta' },
    { section: 'Gestión' },
    { page: 'promociones',  icon: '🎁', label: 'Promociones' },
    { page: 'inventario',   icon: '📦', label: 'Inventario' },
    { page: 'reportes',     icon: '📈', label: 'Reportes' },
  ];

  const nav = isWorker ? navTrab : navEst;
  let navHTML = '';
  let openSection = false;

  nav.forEach(item => {
    if (item.section) {
      if (openSection) navHTML += '</div>';
      navHTML += `<div class="nav-section"><div class="nav-label">${item.section}</div>`;
      openSection = true;
    } else if (item.external) {
      // Enlace externo (sale del dashboard)
      navHTML += `<a class="nav-item" href="${item.external}">
        <span class="icon">${item.icon}</span>${item.label}
      </a>`;
    } else {
      const active = item.page === activePage ? ' active' : '';
      navHTML += `<a class="nav-item${active}" href="${root}pages/${sub}/${item.page}.html">
        <span class="icon">${item.icon}</span>${item.label}
      </a>`;
    }
  });
  if (openSection) navHTML += '</div>';

  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="sidebar-logo">
        <div class="logo-icon logo-image"><img src="${root}img/cafenetlogo.png" alt="Logo Café-Net UCH"></div>
        <div class="logo-text">
          <small>UCH · ${isWorker ? 'Trabajador' : 'Estudiante'}</small>
        </div>
      </div>
      ${navHTML}
      <div class="sidebar-footer">
        <div class="user-card">
          <div class="user-avatar">${initials}</div>
          <div class="user-info">
            <span>${u.nombre} ${u.apellido || ''}</span>
            <small>${u.cargo ? u.cargo + ' · ' + u.codigo : 'Cód: ' + u.codigo}</small>
          </div>
        </div>
        <button class="logout-btn" onclick="logout()">↩ Cerrar sesión</button>
      </div>`;
  }

  if (sidebar) {
    const style = document.createElement('style');
    style.textContent = `
      .logo-image {
        width: 72px;
        height: 72px;
        min-width: 72px;
        min-height: 72px;
        border-radius: 18px;
        background-color: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 28px rgba(28,10,0,0.18);
        overflow: hidden;
      }
      .logo-image img {
        width: 110%;
        height: 110%;
        object-fit: cover;
        transform: scale(1.05);
      }
      .menu-toggle { display: none; }
      @media(max-width:768px) {
        .menu-toggle { display: flex; }
      }
    `;
    document.head.appendChild(style);

    const topbar = document.querySelector('.topbar');
    if (topbar && !topbar.querySelector('.menu-toggle')) {
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'menu-toggle';
      toggle.setAttribute('aria-label', 'Abrir menú');
      toggle.textContent = '☰';
      topbar.insertBefore(toggle, topbar.firstChild);

      toggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
      });
    }

    let overlay = document.getElementById('sidebar-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'sidebar-overlay';
      overlay.className = 'sidebar-overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
      });
    }

    sidebar.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          sidebar.classList.remove('open');
          overlay.classList.remove('active');
        }
      });
    });
  }

  if (isWorker) document.body.classList.add('theme-worker');
  return session;
}
