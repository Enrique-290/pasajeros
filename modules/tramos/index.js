export const tramosModule = {
  render({ data, state, appUtils }) {
    const selectedOpId = state.ui.selectedSegmentOperationId === 'all' ? (data.operations[0]?.id || 'all') : state.ui.selectedSegmentOperationId;
    const operationOptions = data.operations.map(op => `<option value="${op.id}" ${selectedOpId===op.id?'selected':''}>${op.folio} · ${op.nombre_operacion}</option>`).join('');
    const points = data.points.map(p => `<option value="${p.id}">${p.nombre}</option>`).join('');
    const visibleSegments = selectedOpId === 'all' ? data.segments : data.segments.filter(seg => seg.operation_id === selectedOpId);
    const pointName = id => data.points.find(p=>p.id===id)?.nombre || '—';
    const operationName = id => data.operations.find(op=>op.id===id)?.nombre_operacion || '—';
    return {
      title: 'Tramos',
      subtitle: 'Cada tramo se registra como punto origen → punto destino.',
      content: `
        <section class="panel">
          <div class="panel-header"><div><h3>Nuevo tramo</h3><div class="muted tiny">Se agrega dentro de una operación</div></div></div>
          <form id="segment-form" class="form-grid">
            <div class="field-inline-3">
              <div><label class="label">Operación</label><select class="select" name="operation_id" required>${operationOptions}</select></div>
              <div><label class="label">Orden</label><input class="input" type="number" min="1" name="orden" value="1" required /></div>
              <div><label class="label">Nombre tramo</label><input class="input" name="nombre_tramo" placeholder="Hotel → Restaurante" /></div>
            </div>
            <div class="field-inline">
              <div><label class="label">Punto origen</label><select class="select" name="point_origin_id" required>${points}</select></div>
              <div><label class="label">Punto destino</label><select class="select" name="point_destination_id" required>${points}</select></div>
            </div>
            <div class="field-inline-3">
              <div><label class="label">Salida programada</label><input class="input" type="time" name="hora_salida_programada" /></div>
              <div><label class="label">Llegada estimada</label><input class="input" type="time" name="hora_llegada_estimada" /></div>
              <div><label class="label">Estado</label><select class="select" name="estado_tramo"><option>Programado</option><option>En abordaje</option><option>En ruta</option><option>Finalizado</option><option>Cancelado</option></select></div>
            </div>
            <div><label class="label">Observaciones</label><textarea class="textarea" name="observaciones"></textarea></div>
            <button class="btn" type="submit">Guardar tramo</button>
          </form>
        </section>
        <section class="panel">
          <div class="panel-header"><div><h3>Listado de tramos</h3></div><select id="segment-operation-filter" class="select"><option value="all">Ver primera operación</option>${operationOptions}</select></div>
          <div class="list">
            ${visibleSegments.sort((a,b)=>a.orden-b.orden).map(seg => `<div class="list-card"><div class="row-between"><strong>#${seg.orden} ${seg.nombre_tramo || 'Tramo'}</strong><span class="badge ${appUtils.badgeClass(seg.estado_tramo)}">${seg.estado_tramo}</span></div><div class="tiny muted">Operación: ${operationName(seg.operation_id)}</div><div class="tiny muted">${pointName(seg.point_origin_id)} → ${pointName(seg.point_destination_id)}</div><div class="tiny muted">${seg.hora_salida_programada || '—'} → ${seg.hora_llegada_estimada || '—'}</div></div>`).join('') || '<div class="empty">No hay tramos registrados.</div>'}
          </div>
        </section>
      `
    };
  },
  bind({ data, saveData, render, state, appUtils }) {
    document.getElementById('segment-form')?.addEventListener('submit', (e)=>{
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const next = {
        id: appUtils.uid('seg'),
        operation_id: String(fd.get('operation_id')||''),
        orden: Number(fd.get('orden')||1),
        nombre_tramo: String(fd.get('nombre_tramo')||''),
        point_origin_id: String(fd.get('point_origin_id')||''),
        point_destination_id: String(fd.get('point_destination_id')||''),
        hora_salida_programada: String(fd.get('hora_salida_programada')||''),
        hora_llegada_estimada: String(fd.get('hora_llegada_estimada')||''),
        hora_salida_real: '',
        hora_llegada_real: '',
        estado_tramo: String(fd.get('estado_tramo')||'Programado'),
        observaciones: String(fd.get('observaciones')||''),
        created_at: appUtils.nowISO(), updated_at: appUtils.nowISO()
      };
      saveData({ segments: [...data.segments, next] });
      state.ui.selectedSegmentOperationId = next.operation_id;
      render();
    });
    document.getElementById('segment-operation-filter')?.addEventListener('change', (e)=>{ state.ui.selectedSegmentOperationId = e.target.value; render(); });
  }
};
