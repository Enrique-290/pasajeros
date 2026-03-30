export const clientesModule = {
  render({ data, state, appUtils }) {
    const q = state.ui.searchClients || '';
    const filtered = data.clients.filter(c => [c.nombre,c.contacto,c.telefono,c.email,c.rfc].some(v => appUtils.textIncludes(v,q)));
    return {
      title: 'Clientes',
      subtitle: 'Catálogo base reutilizado en operaciones.',
      content: `
        <section class="panel">
          <div class="panel-header"><div><h3>Nuevo cliente</h3></div></div>
          <form id="client-form" class="form-grid">
            <div class="field-inline-3">
              <div><label class="label">Tipo</label><select class="select" name="tipo_cliente"><option>Directo</option><option>Empresa</option><option>Agencia</option></select></div>
              <div><label class="label">Nombre</label><input class="input" name="nombre" required /></div>
              <div><label class="label">Contacto</label><input class="input" name="contacto" /></div>
            </div>
            <div class="field-inline-3">
              <div><label class="label">Teléfono</label><input class="input" name="telefono" /></div>
              <div><label class="label">Correo</label><input class="input" type="email" name="email" /></div>
              <div><label class="label">RFC</label><input class="input" name="rfc" /></div>
            </div>
            <div><label class="label">Notas</label><textarea class="textarea" name="notas"></textarea></div>
            <button class="btn" type="submit">Guardar cliente</button>
          </form>
        </section>
        <section class="panel">
          <div class="panel-header"><div><h3>Listado de clientes</h3></div><input id="search-clients" class="input" placeholder="Buscar cliente" value="${q}" /></div>
          <div class="list">${filtered.map(c=>`<div class="list-card"><div class="row-between"><strong>${c.nombre}</strong><span class="badge ${appUtils.badgeClass(c.tipo_cliente)}">${c.tipo_cliente}</span></div><div class="tiny muted">${c.contacto || '—'} · ${c.telefono || '—'}</div><div class="tiny muted">${c.email || '—'} · ${c.rfc || 'Sin RFC'}</div></div>`).join('') || '<div class="empty">No hay clientes.</div>'}</div>
        </section>
      `
    };
  },
  bind({ data, saveData, render, state, appUtils }) {
    document.getElementById('client-form')?.addEventListener('submit', (e)=>{
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const next = { id: appUtils.uid('cli'), tipo_cliente: String(fd.get('tipo_cliente')), nombre: String(fd.get('nombre')), razon_social: '', contacto: String(fd.get('contacto')||''), telefono: String(fd.get('telefono')||''), email: String(fd.get('email')||''), rfc: String(fd.get('rfc')||''), direccion_fiscal: '', notas: String(fd.get('notas')||''), activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() };
      saveData({ clients: [next, ...data.clients] });
      e.currentTarget.reset(); render();
    });
    document.getElementById('search-clients')?.addEventListener('input', (e)=>{ state.ui.searchClients = e.target.value; render(); });
  }
};
