import { appUtils } from '../services/utils.js';

export function renderAuth() {
  return `
    <div class="auth-shell">
      <section class="auth-hero">
        <div>
          <h1>Control Transporte v6.1</h1>
          <p>Base modular lista para crecer por módulos, con nueva estructura de operaciones, puntos y tramos.</p>
          <div class="auth-cards">
            <div class="mini-card"><strong>Base nueva</strong><div class="tiny">Operaciones → Puntos → Tramos</div></div>
            <div class="mini-card"><strong>Diseño responsivo</strong><div class="tiny">Celular, tablet y laptop</div></div>
            <div class="mini-card"><strong>Modular</strong><div class="tiny">Código separado como Dinamita POS</div></div>
            <div class="mini-card"><strong>Local demo</strong><div class="tiny">Guardado en localStorage</div></div>
          </div>
        </div>
        <small>Accesos demo: admin / operador / chofer</small>
      </section>
      <section class="auth-panel">
        <div class="login-card">
          <h2>Iniciar sesión</h2>
          <p>Usa uno de los accesos demo incluidos.</p>
          <form id="login-form" class="form-grid">
            <div>
              <label class="label">Correo</label>
              <input class="input" type="email" name="email" placeholder="admin@controltransporte.com" required />
            </div>
            <div>
              <label class="label">Contraseña</label>
              <input class="input" type="password" name="password" placeholder="123456" required />
            </div>
            <button class="btn" type="submit">Entrar</button>
          </form>
          <div class="helper-row">
            <span>admin@controltransporte.com / 123456</span>
            <span>operador@controltransporte.com / 123456</span>
            <span>chofer@controltransporte.com / 123456</span>
          </div>
          <p id="login-error" class="muted tiny"></p>
        </div>
      </section>
    </div>
  `;
}

export function renderShell({ session, currentView, content, title, subtitle, topActions = '', mobileNav = '' }) {
  const nav = [
    ['dashboard', 'Dashboard'],
    ['operaciones', 'Operaciones'],
    ['puntos', 'Puntos'],
    ['tramos', 'Tramos'],
    ['clientes', 'Clientes'],
    ['choferes', 'Choferes'],
    ['unidades', 'Unidades'],
    ['unidades-operacion', 'Unidades op.'],
    ['legacy-servicios', 'Servicios (legado)']
  ];

  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <h2>Control Transporte</h2>
          <small>Arquitectura modular v6.1</small>
        </div>
        <nav class="nav-list">
          ${nav.map(([key,label]) => `<button class="nav-btn ${currentView===key?'active':''}" data-nav="${key}"><span>${label}</span></button>`).join('')}
        </nav>
        <div class="sidebar-footer">
          <div><strong>${appUtils.escapeHtml(session.name)}</strong></div>
          <div class="tiny full">Rol: ${appUtils.escapeHtml(session.role)}</div>
          <div class="actions-wrap" style="margin-top:10px;">
            <button class="btn btn-secondary" data-action="seed">Reset demo</button>
            <button class="btn btn-outline" data-action="logout">Salir</button>
          </div>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div>
            <h1>${title}</h1>
            <p>${subtitle}</p>
          </div>
          <div class="topbar-actions">${topActions}</div>
        </header>
        ${content}
      </main>
      <div class="mobile-bottomnav">${mobileNav}</div>
    </div>
  `;
}
