export const puntosModule = {
  render({ data, state, appUtils }) {
    const q = state.ui.searchPoints || '';
    const filtered = data.points.filter(p => [p.nombre,p.tipo_punto,p.ciudad,p.estado].some(v => appUtils.textIncludes(v,q)));
    return {
      title: 'Puntos',
      subtitle: 'Catálogo maestro de aeropuerto, hotel, restaurante, ciudad y más.',
      content: `
        <section class="panel">
          <div class="panel-header"><div><h3>Nuevo punto</h3><div class="muted tiny">Base del sistema: punto origen → punto destino</div></div></div>
          <form id="point-form" class="form-grid">
            <div class="field-inline-3">
              <div><label class="label">Nombre</label><input class="input" name="nombre" placeholder="AICM Terminal 1" required /></div>
              <div><label class="label">Tipo</label><select class="select" name="tipo_punto"><option>Aeropuerto</option><option>Hotel</option><option>Restaurante</option><option>Actividad</option><option>Terminal</option><option>Ciudad</option><option>Reunión</option><option>Otro</option></select></div>
              <div><label class="label">Ciudad</label><input class="input" name="ciudad" placeholder="CDMX" /></div>
            </div>
            <div class="field-inline-3">
              <div><label class="label">Estado</label><input class="input" name="estado" placeholder="CDMX" /></div>
              <div><label class="label">País</label><input class="input" name="pais" value="México" /></div>
              <div><label class="label">Dirección</label><input class="input" name="direccion" placeholder="Dirección" /></div>
            </div>
            <div><label class="label">Referencias</label><textarea class="textarea" name="referencias" placeholder="Lobby, bahía, puerta, etc."></textarea></div>
            <button class="btn" type="submit">Guardar punto</button>
          </form>
        </section>
        <section class="panel">
          <div class="panel-header"><div><h3>Listado de puntos</h3></div><input id="search-points" class="input" placeholder="Buscar punto" value="${q}" /></div>
          <div class="list">
            ${filtered.map(p => `<div class="list-card"><div class="row-between"><strong>${p.nombre}</strong><span class="badge ${appUtils.badgeClass(p.tipo_punto)}">${p.tipo_punto}</span></div><div class="tiny muted">${p.ciudad || '—'}, ${p.estado || '—'} · ${p.pais || '—'}</div><div class="tiny muted">${p.referencias || 'Sin referencias'}</div></div>`).join('') || '<div class="empty">No hay puntos cargados.</div>'}
          </div>
        </section>
      `
    };
  },
  bind({ data, saveData, render, state, appUtils }) {
    document.getElementById('point-form')?.addEventListener('submit', (e)=>{
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const next = {
        id: appUtils.uid('point'),
        nombre: String(fd.get('nombre')||'').trim(),
        tipo_punto: String(fd.get('tipo_punto')||'Otro'),
        direccion: String(fd.get('direccion')||''),
        ciudad: String(fd.get('ciudad')||''),
        estado: String(fd.get('estado')||''),
        pais: String(fd.get('pais')||'México'),
        referencias: String(fd.get('referencias')||''),
        latitud: '', longitud: '', activo: true,
        created_at: appUtils.nowISO(), updated_at: appUtils.nowISO()
      };
      saveData({ points: [next, ...data.points] });
      e.currentTarget.reset();
      render();
    });
    document.getElementById('search-points')?.addEventListener('input', (e)=>{ state.ui.searchPoints = e.target.value; render(); });
  }
};
