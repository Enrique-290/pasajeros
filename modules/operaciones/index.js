export const operacionesModule = {
  render({ data, state, appUtils }) {
    const q = state.ui.searchOperations || '';
    const status = state.ui.filterOperationsStatus || 'Todos';
    const filtered = data.operations.filter(op => {
      const hit = [op.folio, op.nombre_operacion, op.tipo_operacion].some(v => appUtils.textIncludes(v, q));
      const ok = status === 'Todos' || op.estado_general === status;
      return hit && ok;
    });
    const selected = data.operations.find(o => o.id === state.ui.selectedOperationId) || filtered[0] || null;
    const clientName = (id) => data.clients.find(c => c.id === id)?.nombre || '—';
    const opSegments = selected ? data.segments.filter(s => s.operation_id === selected.id).sort((a,b)=>a.orden-b.orden) : [];
    const opVehicles = selected ? data.operationVehicles.filter(v => v.operation_id === selected.id) : [];
    const pointName = id => data.points.find(p=>p.id===id)?.nombre || '—';

    return {
      title: 'Operaciones',
      subtitle: 'Módulo nuevo v6.0. Aquí nace la operación general.',
      content: `
        <section class="panel">
          <div class="panel-header"><div><h3>Nueva operación</h3><div class="muted tiny">Base maestra del evento o servicio</div></div></div>
          <form id="operation-form" class="form-grid">
            <div class="field-inline">
              <div><label class="label">Nombre operación</label><input class="input" name="nombre_operacion" placeholder="Congreso Veracruz 2026" required /></div>
              <div><label class="label">Cliente</label><select class="select" name="client_id" required>${data.clients.map(c=>`<option value="${c.id}">${c.nombre}</option>`).join('')}</select></div>
            </div>
            <div class="field-inline-3">
              <div><label class="label">Fecha</label><input class="input" type="date" name="fecha_operacion" value="${appUtils.todayISO()}" required /></div>
              <div><label class="label">Tipo</label><select class="select" name="tipo_operacion"><option>Aéreo</option><option>Terrestre</option><option>Mixto</option></select></div>
              <div><label class="label">Estado</label><select class="select" name="estado_general"><option>Programada</option><option>Activa</option><option>En curso</option><option>Cerrada</option><option>Cancelada</option></select></div>
            </div>
            <div class="field-inline">
              <div><label class="label">Pasajeros estimados</label><input class="input" name="total_pasajeros_estimados" type="number" min="0" value="0" /></div>
              <div><label class="label">Observaciones</label><textarea class="textarea" name="observaciones" placeholder="Notas operativas"></textarea></div>
            </div>
            <div class="actions-wrap"><button class="btn" type="submit">Guardar operación</button></div>
          </form>
        </section>
        <section class="layout-2">
          <article class="panel">
            <div class="panel-header">
              <div><h3>Listado de operaciones</h3><div class="muted tiny">Filtra y abre el detalle</div></div>
              <div class="actions-wrap">
                <input class="input" id="search-operations" placeholder="Buscar operación" value="${q}" />
                <select class="select" id="status-operations"><option ${status==='Todos'?'selected':''}>Todos</option><option ${status==='Programada'?'selected':''}>Programada</option><option ${status==='Activa'?'selected':''}>Activa</option><option ${status==='En curso'?'selected':''}>En curso</option><option ${status==='Cerrada'?'selected':''}>Cerrada</option><option ${status==='Cancelada'?'selected':''}>Cancelada</option></select>
              </div>
            </div>
            <div class="list">
              ${filtered.map(op => `<button class="list-card" data-open-operation="${op.id}" style="border:0;text-align:left;">
                <div class="row-between"><strong>${op.folio} · ${op.nombre_operacion}</strong><span class="badge ${appUtils.badgeClass(op.estado_general)}">${op.estado_general}</span></div>
                <div class="tiny muted">Cliente: ${clientName(op.client_id)}</div>
                <div class="tiny muted">Fecha: ${appUtils.formatDate(op.fecha_operacion)} · Tipo: ${op.tipo_operacion}</div>
              </button>`).join('') || '<div class="empty">No hay operaciones para mostrar.</div>'}
            </div>
          </article>
          <article class="panel">
            <div class="panel-header"><div><h3>Detalle de operación</h3><div class="muted tiny">Vista rápida del centro operativo</div></div></div>
            ${selected ? `
              <div class="stack">
                <div class="row-between"><strong>${selected.nombre_operacion}</strong><span class="badge ${appUtils.badgeClass(selected.estado_general)}">${selected.estado_general}</span></div>
                <div class="tiny muted">Cliente: ${clientName(selected.client_id)}</div>
                <div class="tiny muted">Fecha: ${appUtils.formatDate(selected.fecha_operacion)} · Tipo: ${selected.tipo_operacion}</div>
                <div class="tiny muted">Pasajeros estimados: ${selected.total_pasajeros_estimados || 0}</div>
                <div class="hr"></div>
                <div class="kpi-grid-2">
                  <div class="list-card"><strong>${opSegments.length}</strong><span class="tiny muted">Tramos</span></div>
                  <div class="list-card"><strong>${opVehicles.length}</strong><span class="tiny muted">Unidades</span></div>
                  <div class="list-card"><strong>${opVehicles.filter(v=>v.tipo_participacion==='Apoyo').length}</strong><span class="tiny muted">Apoyo</span></div>
                  <div class="list-card"><button class="btn btn-secondary" type="button" data-go-operation-vehicles="${selected.id}">Abrir unidades op.</button><span class="tiny muted">Asignación interna</span></div>
                </div>
                <div class="hr"></div>
                <div class="list">
                  ${opSegments.map(seg => `<div class="list-card"><strong>#${seg.orden} ${seg.nombre_tramo || 'Tramo'}</strong><div class="tiny muted">${pointName(seg.point_origin_id)} → ${pointName(seg.point_destination_id)}</div></div>`).join('') || '<div class="empty">Aún no tiene tramos.</div>'}
                </div>
              </div>
            ` : '<div class="empty">Selecciona una operación para verla aquí.</div>'}
          </article>
        </section>
      `
    };
  },
  bind({ data, saveData, render, state, appUtils }) {
    document.getElementById('operation-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const next = {
        id: appUtils.uid('op'),
        folio: `OP-${String(data.operations.length + 1001)}`,
        nombre_operacion: String(fd.get('nombre_operacion') || '').trim(),
        client_id: String(fd.get('client_id') || ''),
        fecha_operacion: String(fd.get('fecha_operacion') || ''),
        tipo_operacion: String(fd.get('tipo_operacion') || ''),
        estado_general: String(fd.get('estado_general') || 'Programada'),
        observaciones: String(fd.get('observaciones') || ''),
        total_pasajeros_estimados: Number(fd.get('total_pasajeros_estimados') || 0),
        created_by: state.session.email,
        created_at: appUtils.nowISO(),
        updated_at: appUtils.nowISO()
      };
      const operations = [next, ...data.operations];
      saveData({ operations });
      state.ui.selectedOperationId = next.id;
      e.currentTarget.reset();
      render();
    });
    document.getElementById('search-operations')?.addEventListener('input', (e)=>{ state.ui.searchOperations = e.target.value; render();});
    document.getElementById('status-operations')?.addEventListener('change', (e)=>{ state.ui.filterOperationsStatus = e.target.value; render();});
    document.querySelectorAll('[data-open-operation]').forEach(btn => btn.addEventListener('click', ()=>{ state.ui.selectedOperationId = btn.dataset.openOperation; render(); }));
    document.querySelectorAll('[data-go-operation-vehicles]').forEach(btn => btn.addEventListener('click', ()=>{ state.ui.selectedOperationVehicleOperationId = btn.dataset.goOperationVehicles; state.ui.selectedOperationId = btn.dataset.goOperationVehicles; state.currentView = 'unidades-operacion'; render(); }));
  }
};
