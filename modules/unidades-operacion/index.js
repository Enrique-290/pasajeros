export const unidadesOperacionModule = {
  render({ data, state, appUtils }) {
    const selectedOpId = state.ui.selectedOperationVehicleOperationId || state.ui.selectedOperationId || data.operations[0]?.id || '';
    const selectedOperation = data.operations.find(op => op.id === selectedOpId) || null;
    const q = state.ui.searchOperationVehicles || '';

    const operationOptions = data.operations.map(op => `<option value="${op.id}" ${selectedOpId===op.id?'selected':''}>${op.folio} · ${op.nombre_operacion}</option>`).join('');
    const vehicleOptions = data.vehicles.filter(v => v.activo !== false).map(v => `<option value="${v.id}">${v.nombre_unidad} · ${v.tipo_unidad} · Cap ${v.capacidad || 0}</option>`).join('');
    const driverOptions = data.drivers.filter(d => d.activo !== false).map(d => `<option value="${d.id}">${d.nombre} · ${d.estatus}</option>`).join('');

    const operationVehicles = data.operationVehicles
      .filter(item => !selectedOpId || item.operation_id === selectedOpId)
      .filter(item => {
        const vehicle = data.vehicles.find(v => v.id === item.vehicle_id);
        const driver = data.drivers.find(d => d.id === item.driver_id);
        return [item.alias_operativo, item.tipo_participacion, item.estado_operativo, vehicle?.nombre_unidad, driver?.nombre]
          .some(v => appUtils.textIncludes(v, q));
      });

    const getVehicle = id => data.vehicles.find(v => v.id === id);
    const getDriver = id => data.drivers.find(d => d.id === id);

    const totals = {
      total: operationVehicles.length,
      principales: operationVehicles.filter(v => v.tipo_participacion === 'Principal').length,
      apoyo: operationVehicles.filter(v => v.tipo_participacion === 'Apoyo').length,
      ejecutivas: operationVehicles.filter(v => v.tipo_participacion === 'Ejecutivo').length,
    };

    return {
      title: 'Unidades en operación',
      subtitle: 'v6.1. Asigna autobús, chofer y tipo de participación dentro de cada operación.',
      topActions: `<button class="btn" data-nav="operaciones">Ver operaciones</button>`,
      content: `
        <section class="panel">
          <div class="panel-header"><div><h3>Asignar unidad a operación</h3><div class="muted tiny">Conecta unidad catálogo + chofer + rol operativo</div></div></div>
          <form id="operation-vehicle-form" class="form-grid">
            <div class="field-inline-3">
              <div><label class="label">Operación</label><select class="select" name="operation_id" required>${operationOptions}</select></div>
              <div><label class="label">Unidad</label><select class="select" name="vehicle_id" required>${vehicleOptions}</select></div>
              <div><label class="label">Chofer</label><select class="select" name="driver_id" required>${driverOptions}</select></div>
            </div>
            <div class="field-inline-3">
              <div><label class="label">Tipo participación</label><select class="select" name="tipo_participacion"><option>Principal</option><option>Apoyo</option><option>Ejecutivo</option><option>Respaldo</option></select></div>
              <div><label class="label">Alias operativo</label><input class="input" name="alias_operativo" placeholder="Autobús 2 / Camioneta apoyo" /></div>
              <div><label class="label">Estado operativo</label><select class="select" name="estado_operativo"><option>Programada</option><option>Activa</option><option>En ruta</option><option>Finalizada</option><option>Fuera operación</option></select></div>
            </div>
            <div>
              <label class="label">Observaciones</label>
              <textarea class="textarea" name="observaciones" placeholder="Unidad principal grupo A, cobertura VIP, apoyo por imprevistos..."></textarea>
            </div>
            <div class="actions-wrap"><button class="btn" type="submit">Guardar unidad en operación</button></div>
          </form>
        </section>

        <section class="layout-2">
          <article class="panel">
            <div class="panel-header">
              <div><h3>Resumen operativo</h3><div class="muted tiny">Vista general por operación seleccionada</div></div>
              <div class="actions-wrap">
                <select class="select" id="ov-operation-filter">${operationOptions}</select>
              </div>
            </div>
            ${selectedOperation ? `
              <div class="stack">
                <div class="row-between"><strong>${selectedOperation.folio} · ${selectedOperation.nombre_operacion}</strong><span class="badge ${appUtils.badgeClass(selectedOperation.estado_general)}">${selectedOperation.estado_general}</span></div>
                <div class="tiny muted">Fecha: ${appUtils.formatDate(selectedOperation.fecha_operacion)} · Tipo: ${selectedOperation.tipo_operacion}</div>
                <div class="tiny muted">Pasajeros estimados: ${selectedOperation.total_pasajeros_estimados || 0}</div>
                <div class="hr"></div>
                <div class="kpi-grid-2">
                  <div class="list-card"><strong>${totals.total}</strong><span class="tiny muted">Unidades asignadas</span></div>
                  <div class="list-card"><strong>${totals.principales}</strong><span class="tiny muted">Principales</span></div>
                  <div class="list-card"><strong>${totals.apoyo}</strong><span class="tiny muted">Apoyo</span></div>
                  <div class="list-card"><strong>${totals.ejecutivas}</strong><span class="tiny muted">Ejecutivo</span></div>
                </div>
                <div class="hr"></div>
                <div class="tiny muted">Tramos ligados: ${data.segments.filter(s => s.operation_id === selectedOperation.id).length}</div>
              </div>
            ` : '<div class="empty">No hay operación seleccionada.</div>'}
          </article>

          <article class="panel">
            <div class="panel-header">
              <div><h3>Listado de unidades operativas</h3><div class="muted tiny">Filtra por nombre, chofer o rol</div></div>
              <div class="actions-wrap"><input id="search-operation-vehicles" class="input" placeholder="Buscar unidad operativa" value="${appUtils.escapeHtml(q)}" /></div>
            </div>
            <div class="list">
              ${operationVehicles.map(item => {
                const vehicle = getVehicle(item.vehicle_id);
                const driver = getDriver(item.driver_id);
                return `
                  <div class="list-card">
                    <div class="row-between"><strong>${item.alias_operativo || vehicle?.nombre_unidad || 'Unidad'}</strong><span class="badge ${appUtils.badgeClass(item.tipo_participacion)}">${item.tipo_participacion}</span></div>
                    <div class="tiny muted">Unidad base: ${vehicle?.nombre_unidad || '—'} · ${vehicle?.tipo_unidad || '—'} · Cap ${vehicle?.capacidad || 0}</div>
                    <div class="tiny muted">Chofer: ${driver?.nombre || '—'} · ${driver?.telefono || '—'}</div>
                    <div class="tiny muted">Estado operativo: ${item.estado_operativo || '—'}</div>
                    <div class="tiny muted">Observaciones: ${appUtils.escapeHtml(item.observaciones || '—')}</div>
                  </div>
                `;
              }).join('') || '<div class="empty">Aún no hay unidades asignadas en esta operación.</div>'}
            </div>
          </article>
        </section>
      `
    };
  },
  bind({ data, saveData, render, state, appUtils }) {
    document.getElementById('operation-vehicle-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const next = {
        id: appUtils.uid('opveh'),
        operation_id: String(fd.get('operation_id') || ''),
        vehicle_id: String(fd.get('vehicle_id') || ''),
        driver_id: String(fd.get('driver_id') || ''),
        tipo_participacion: String(fd.get('tipo_participacion') || 'Principal'),
        alias_operativo: String(fd.get('alias_operativo') || ''),
        estado_operativo: String(fd.get('estado_operativo') || 'Programada'),
        observaciones: String(fd.get('observaciones') || ''),
        created_at: appUtils.nowISO(),
        updated_at: appUtils.nowISO()
      };
      saveData({ operationVehicles: [next, ...data.operationVehicles] });
      state.ui.selectedOperationVehicleOperationId = next.operation_id;
      state.ui.selectedOperationId = next.operation_id;
      e.currentTarget.reset();
      render();
    });

    document.getElementById('ov-operation-filter')?.addEventListener('change', (e) => {
      state.ui.selectedOperationVehicleOperationId = e.target.value;
      state.ui.selectedOperationId = e.target.value;
      render();
    });

    document.getElementById('search-operation-vehicles')?.addEventListener('input', (e) => {
      state.ui.searchOperationVehicles = e.target.value;
      render();
    });
  }
};
