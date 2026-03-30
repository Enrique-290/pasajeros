export const dashboardModule = {
  render({ data, state, appUtils }) {
    const today = appUtils.todayISO();
    const operationsToday = data.operations.filter(o => o.fecha_operacion === today);
    const activeOps = data.operations.filter(o => ['Activa','En curso'].includes(o.estado_general));
    const activeSegments = data.segments.filter(s => ['Programado','En abordaje','En ruta'].includes(s.estado_tramo));
    const supportUnits = data.operationVehicles.filter(v => v.tipo_participacion === 'Apoyo');
    const principalUnits = data.operationVehicles.filter(v => v.tipo_participacion === 'Principal');
    const selected = data.operations.find(o => o.id === (state.ui.selectedOperationId || data.operations[0]?.id));
    const selectedSegments = selected ? data.segments.filter(s => s.operation_id === selected.id).sort((a,b)=>a.orden-b.orden) : [];
    const selectedVehicles = selected ? data.operationVehicles.filter(v => v.operation_id === selected.id) : [];
    const getPoint = id => data.points.find(p=>p.id===id)?.nombre || '—';
    const getVehicle = id => data.vehicles.find(v=>v.id===id)?.nombre_unidad || '—';
    const getDriver = id => data.drivers.find(d=>d.id===id)?.nombre || '—';

    return {
      title: 'Dashboard',
      subtitle: 'Base modular nueva: operaciones, puntos, tramos y unidades en operación.',
      topActions: `<button class="btn" data-nav="operaciones">Nueva operación</button>`,
      content: `
        <section class="grid-cards">
          <article class="metric"><small>Operaciones hoy</small><strong>${operationsToday.length}</strong><span class="tag">${today}</span></article>
          <article class="metric"><small>Operaciones activas</small><strong>${activeOps.length}</strong><span class="tag">Monitoreo</span></article>
          <article class="metric"><small>Tramos activos</small><strong>${activeSegments.length}</strong><span class="tag">Punto → Punto</span></article>
          <article class="metric"><small>Unidades de apoyo</small><strong>${supportUnits.length}</strong><span class="tag">Cobertura</span></article>
        </section>
        <section class="layout-2">
          <article class="panel">
            <div class="panel-header">
              <div><h3>Operaciones recientes</h3><div class="muted tiny">Resumen general</div></div>
              <div class="chip-row">
                ${data.operations.slice(0,4).map(op => `<button class="chip ${selected?.id===op.id?'active':''}" data-select-operation="${op.id}">${op.folio}</button>`).join('')}
              </div>
            </div>
            <div class="list">
              ${data.operations.map(op => `<div class="list-card">
                <div class="row-between"><strong>${op.folio} · ${op.nombre_operacion}</strong><span class="badge ${appUtils.badgeClass(op.estado_general)}">${op.estado_general}</span></div>
                <div class="tiny muted">Fecha: ${appUtils.formatDate(op.fecha_operacion)} · Tipo: ${op.tipo_operacion}</div>
                <div class="tiny muted">Pasajeros estimados: ${op.total_pasajeros_estimados || 0}</div>
              </div>`).join('')}
            </div>
          </article>
          <article class="panel">
            <div class="panel-header"><div><h3>Detalle rápido</h3><div class="muted tiny">Operación seleccionada</div></div></div>
            ${selected ? `
              <div class="stack">
                <div><strong>${selected.nombre_operacion}</strong></div>
                <div class="tiny muted">Cliente: ${(data.clients.find(c=>c.id===selected.client_id)?.nombre)||'—'}</div>
                <div class="hr"></div>
                <div class="kpi-grid-2">
                  <div class="list-card"><strong>${selectedSegments.length}</strong><span class="tiny muted">Tramos</span></div>
                  <div class="list-card"><strong>${selectedVehicles.length}</strong><span class="tiny muted">Unidades</span></div>
                  <div class="list-card"><strong>${selectedVehicles.filter(v=>v.tipo_participacion==='Principal').length}</strong><span class="tiny muted">Principales</span></div>
                  <div class="list-card"><strong>${selectedVehicles.filter(v=>v.tipo_participacion==='Apoyo').length}</strong><span class="tiny muted">Apoyo</span></div>
                </div>
                <div class="hr"></div>
                <div class="list">
                  ${selectedSegments.map(seg => `<div class="list-card">
                    <div class="row-between"><strong>#${seg.orden} ${seg.nombre_tramo || 'Tramo'}</strong><span class="badge ${appUtils.badgeClass(seg.estado_tramo)}">${seg.estado_tramo}</span></div>
                    <div class="tiny muted">${getPoint(seg.point_origin_id)} → ${getPoint(seg.point_destination_id)}</div>
                    <div class="tiny muted">${seg.hora_salida_programada || '—'} → ${seg.hora_llegada_estimada || '—'}</div>
                  </div>`).join('') || '<div class="empty">Esta operación aún no tiene tramos.</div>'}
                </div>
                <div class="hr"></div>
                <div class="list">
                  ${selectedVehicles.map(item => `<div class="list-card">
                    <div class="row-between"><strong>${item.alias_operativo || getVehicle(item.vehicle_id)}</strong><span class="badge ${appUtils.badgeClass(item.tipo_participacion)}">${item.tipo_participacion}</span></div>
                    <div class="tiny muted">Unidad: ${getVehicle(item.vehicle_id)}</div>
                    <div class="tiny muted">Chofer: ${getDriver(item.driver_id)}</div>
                  </div>`).join('') || '<div class="empty">Sin unidades asignadas.</div>'}
                </div>
              </div>
            ` : '<div class="empty">No hay operación seleccionada.</div>'}
          </article>
        </section>
      `
    };
  },
  bind({ state, render }) {
    document.querySelectorAll('[data-select-operation]').forEach(btn => btn.addEventListener('click', () => {
      state.ui.selectedOperationId = btn.dataset.selectOperation;
      render();
    }));
  }
};
