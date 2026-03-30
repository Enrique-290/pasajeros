import { renderAuth, renderShell } from './components/layout.js';
import { STORAGE_KEYS, loadJSON, saveJSON } from './services/storage.js';
import { appUtils } from './services/utils.js';
import { USERS, mockClients, mockDrivers, mockVehicles, mockOperations, mockPoints, mockSegments, mockOperationVehicles } from './data/mockData.js';
import { dashboardModule } from './modules/dashboard/index.js';
import { operacionesModule } from './modules/operaciones/index.js';
import { puntosModule } from './modules/puntos/index.js';
import { tramosModule } from './modules/tramos/index.js';
import { clientesModule } from './modules/clientes/index.js';
import { choferesModule } from './modules/choferes/index.js';
import { unidadesModule } from './modules/unidades/index.js';
import { legacyServiciosModule } from './modules/legacy-servicios/index.js';
import { unidadesOperacionModule } from './modules/unidades-operacion/index.js';

const modules = {
  dashboard: dashboardModule,
  operaciones: operacionesModule,
  puntos: puntosModule,
  tramos: tramosModule,
  clientes: clientesModule,
  choferes: choferesModule,
  unidades: unidadesModule,
  'unidades-operacion': unidadesOperacionModule,
  'legacy-servicios': legacyServiciosModule,
};

const state = {
  session: loadJSON(STORAGE_KEYS.session, null),
  currentView: 'dashboard',
  ui: {
    selectedOperationId: null,
    selectedSegmentOperationId: 'all',
    searchClients: '',
    searchDrivers: '',
    searchVehicles: '',
    searchPoints: '',
    searchOperations: '',
    filterOperationsStatus: 'Todos',
    selectedOperationVehicleOperationId: null,
    searchOperationVehicles: ''
  }
};

function seedData() {
  saveJSON(STORAGE_KEYS.clients, mockClients);
  saveJSON(STORAGE_KEYS.drivers, mockDrivers);
  saveJSON(STORAGE_KEYS.vehicles, mockVehicles);
  saveJSON(STORAGE_KEYS.operations, mockOperations);
  saveJSON(STORAGE_KEYS.points, mockPoints);
  saveJSON(STORAGE_KEYS.segments, mockSegments);
  saveJSON(STORAGE_KEYS.operationVehicles, mockOperationVehicles);
}

function ensureData() {
  if (!loadJSON(STORAGE_KEYS.clients, null)) seedData();
}

function getData() {
  return {
    clients: loadJSON(STORAGE_KEYS.clients, []),
    drivers: loadJSON(STORAGE_KEYS.drivers, []),
    vehicles: loadJSON(STORAGE_KEYS.vehicles, []),
    operations: loadJSON(STORAGE_KEYS.operations, []),
    points: loadJSON(STORAGE_KEYS.points, []),
    segments: loadJSON(STORAGE_KEYS.segments, []),
    operationVehicles: loadJSON(STORAGE_KEYS.operationVehicles, [])
  };
}

function saveData(partial) {
  Object.entries(partial).forEach(([key, value]) => {
    if (STORAGE_KEYS[key]) saveJSON(STORAGE_KEYS[key], value);
  });
}

function render() {
  const app = document.getElementById('app');
  if (!state.session) {
    app.innerHTML = renderAuth();
    bindAuth();
    return;
  }

  const data = getData();
  const module = modules[state.currentView] || dashboardModule;
  const view = module.render({ state, data, appUtils });
  const mobileViews = [['dashboard','Inicio'],['operaciones','Oper.'],['puntos','Puntos'],['tramos','Tramos'],['clientes','Más']]
    .map(([key,label]) => `<button class="${state.currentView===key?'active':''}" data-nav="${key}">${label}</button>`).join('');

  app.innerHTML = renderShell({
    session: state.session,
    currentView: state.currentView,
    title: view.title,
    subtitle: view.subtitle,
    content: view.content,
    topActions: view.topActions || '',
    mobileNav: mobileViews
  });

  bindShell(module, data);
}

function bindAuth() {
  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get('email') || '').trim().toLowerCase();
    const password = String(fd.get('password') || '');
    const found = USERS.find(u => u.email === email && u.password === password);
    if (!found) {
      document.getElementById('login-error').textContent = 'Credenciales incorrectas.';
      return;
    }
    state.session = found;
    saveJSON(STORAGE_KEYS.session, found);
    render();
  });
}

function bindShell(module, data) {
  document.querySelectorAll('[data-nav]').forEach(btn => btn.addEventListener('click', () => {
    state.currentView = btn.dataset.nav;
    render();
  }));

  document.querySelector('[data-action="logout"]')?.addEventListener('click', () => {
    state.session = null;
    saveJSON(STORAGE_KEYS.session, null);
    render();
  });

  document.querySelector('[data-action="seed"]')?.addEventListener('click', () => {
    seedData();
    state.ui.selectedOperationId = null;
    render();
  });

  if (module.bind) {
    module.bind({
      state,
      data,
      saveData,
      render,
      appUtils
    });
  }
}

ensureData();
render();
