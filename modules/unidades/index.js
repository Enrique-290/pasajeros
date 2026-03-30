export const unidadesModule = {
  render({ data, state, appUtils }) {
    const q = state.ui.searchVehicles || '';
    const filtered = data.vehicles.filter(v => [v.nombre_unidad,v.tipo_unidad,v.placas,v.estatus].some(val => appUtils.textIncludes(val,q)));
    const getDriver = id => data.drivers.find(d=>d.id===id)?.nombre || '—';
    return {
      title: 'Unidades',
      subtitle: 'Catálogo maestro. Después se asignan dentro de cada operación.',
      content: `
        <section class="panel">
          <div class="panel-header"><div><h3>Nueva unidad</h3></div></div>
          <form id="vehicle-form" class="form-grid">
            <div class="field-inline-3">
              <div><label class="label">Nombre unidad</label><input class="input" name="nombre_unidad" required /></div>
              <div><label class="label">Tipo</label><select class="select" name="tipo_unidad"><option>Auto</option><option>Van</option><option>Sprinter</option><option>Autobús</option><option>Camioneta</option></select></div>
              <div><label class="label">Placas</label><input class="input" name="placas" /></div>
            </div>
            <div class="field-inline-3">
              <div><label class="label">Capacidad</label><input class="input" type="number" min="1" name="capacidad" value="4" /></div>
              <div><label class="label">Modelo</label><input class="input" name="modelo" /></div>
              <div><label class="label">Estatus</label><select class="select" name="estatus"><option>Disponible</option><option>En servicio</option><option>Mantenimiento</option><option>Inactiva</option></select></div>
            </div>
            <button class="btn" type="submit">Guardar unidad</button>
          </form>
        </section>
        <section class="layout-2">
          <article class="panel">
            <div class="panel-header"><div><h3>Listado de unidades</h3></div><input id="search-vehicles" class="input" placeholder="Buscar unidad" value="${q}" /></div>
            <div class="list">${filtered.map(v=>`<div class="list-card"><div class="row-between"><strong>${v.nombre_unidad}</strong><span class="badge ${appUtils.badgeClass(v.estatus)}">${v.estatus}</span></div><div class="tiny muted">${v.tipo_unidad} · ${v.placas || '—'} · Capacidad ${v.capacidad || 0}</div><div class="tiny muted">Modelo: ${v.modelo || '—'} · Póliza: ${appUtils.formatDate(v.vigencia_poliza)}</div></div>`).join('') || '<div class="empty">No hay unidades.</div>'}</div>
          </article>
          <article class="panel">
            <div class="panel-header"><div><h3>Unidades en operación</h3><div class="muted tiny">Vista previa del siguiente módulo</div></div></div>
            <div class="list">${data.operationVehicles.map(item=>`<div class="list-card"><div class="row-between"><strong>${item.alias_operativo}</strong><span class="badge ${appUtils.badgeClass(item.tipo_participacion)}">${item.tipo_participacion}</span></div><div class="tiny muted">Chofer: ${getDriver(item.driver_id)}</div><div class="tiny muted">Estado operativo: ${item.estado_operativo}</div></div>`).join('') || '<div class="empty">Sin unidades asignadas a operaciones.</div>'}</div>
          </article>
        </section>
      `
    };
  },
  bind({ data, saveData, render, state, appUtils }) {
    document.getElementById('vehicle-form')?.addEventListener('submit', (e)=>{
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const next = { id: appUtils.uid('veh'), nombre_unidad: String(fd.get('nombre_unidad')), tipo_unidad: String(fd.get('tipo_unidad')||'Auto'), placas: String(fd.get('placas')||''), capacidad: Number(fd.get('capacidad')||0), marca:'', modelo:String(fd.get('modelo')||''), color:'', poliza:'', vigencia_poliza:'', estatus: String(fd.get('estatus')||'Disponible'), notas:'', activo:true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() };
      saveData({ vehicles: [next, ...data.vehicles] });
      e.currentTarget.reset(); render();
    });
    document.getElementById('search-vehicles')?.addEventListener('input', (e)=>{ state.ui.searchVehicles = e.target.value; render(); });
  }
};
