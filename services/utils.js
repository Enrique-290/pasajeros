export const appUtils = {
  uid(prefix='id') {
    return `${prefix}_${Math.random().toString(36).slice(2,10)}_${Date.now().toString(36)}`;
  },
  todayISO() {
    return new Date().toISOString().slice(0,10);
  },
  nowISO() {
    return new Date().toISOString();
  },
  badgeClass(value='') {
    return String(value).toLowerCase().replaceAll(' ','').replaceAll('á','a').replaceAll('é','e').replaceAll('í','i').replaceAll('ó','o').replaceAll('ú','u');
  },
  escapeHtml(text='') {
    return String(text)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  },
  formatDate(dateStr='') {
    if (!dateStr) return '—';
    const d = new Date(`${dateStr}T00:00:00`);
    return d.toLocaleDateString('es-MX', { day:'2-digit', month:'2-digit', year:'numeric' });
  },
  byId(list,id){ return list.find(item=>item.id===id); },
  textIncludes(value, search){ return String(value||'').toLowerCase().includes(String(search||'').toLowerCase()); }
};
