export const choferesModule = {
  render({ data, state, appUtils }) {
    const q = state.ui.searchDrivers || '';
    const filtered = data.drivers.filter(d => [d.nombre,d.telefono,d.licencia,d.estatus].some(v => appUtils.textIncludes(v,q)));
    return {
      title: 'Choferes',
      subtitle: 'Catálogo maestro para asignación dentro de unidades en operación.',
      content: `
        <section class="panel">
          <div class="panel-header"><div><h3>Nuevo chofer</h3></div></div>
          <form id="driver-form" class="form-grid">
            <div class="field-inline-3">
              <div><label class="label">Nombre</label><input class="input" name="nombre" required /></div>
              <div><label class="label">Teléfono</label><input class="input" name="telefono" /></div>
              <div><label class="label">Licencia</label><input class="input" name="licencia" /></div>
            </div>
            <div class="field-inline-3">
              <div><label class="label">Vigencia</label><input class="input" type="date" name="vigencia_licencia" /></div>
              <div><label class="label">Estatus</label><select class="select" name="estatus"><option>Disponible</option><option>Ocupado</option><option>Descanso</option><option>Inactivo</option></select></div>
              <div><label class="label">Notas</label><input class="input" name="notas" /></div>
            </div>
            <button class="btn" type="submit">Guardar chofer</button>
          </form>
        </section>
        <section class="panel">
          <div class="panel-header"><div><h3>Listado de choferes</h3></div><input id="search-drivers" class="input" placeholder="Buscar chofer" value="${q}" /></div>
          <div class="list">${filtered.map(d=>`<div class="list-card"><div class="row-between"><strong>${d.nombre}</strong><span class="badge ${appUtils.badgeClass(d.estatus)}">${d.estatus}</span></div><div class="tiny muted">${d.telefono || '—'} · ${d.licencia || '—'}</div><div class="tiny muted">Vigencia: ${appUtils.formatDate(d.vigencia_licencia)}</div></div>`).join('') || '<div class="empty">No hay choferes.</div>'}</div>
        </section>
      `
    };
  },
  bind({ data, saveData, render, state, appUtils }) {
    document.getElementById('driver-form')?.addEventListener('submit', (e)=>{
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const next = { id: appUtils.uid('drv'), nombre: String(fd.get('nombre')), telefono: String(fd.get('telefono')||''), licencia: String(fd.get('licencia')||''), vigencia_licencia: String(fd.get('vigencia_licencia')||''), estatus: String(fd.get('estatus')||'Disponible'), notas: String(fd.get('notas')||''), activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() };
      saveData({ drivers: [next, ...data.drivers] });
      e.currentTarget.reset(); render();
    });
    document.getElementById('search-drivers')?.addEventListener('input', (e)=>{ state.ui.searchDrivers = e.target.value; render(); });
  }
};
