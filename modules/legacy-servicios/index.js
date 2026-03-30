export const legacyServiciosModule = {
  render({ data }) {
    return {
      title: 'Servicios (legado)',
      subtitle: 'Se deja esta vista para recordar que el centro ya cambió a Operaciones.',
      content: `
        <section class="panel">
          <h3>Nota técnica</h3>
          <div class="empty">
            La app ya migró a estructura modular.<br><br>
            El siguiente corazón del sistema será:<br>
            <strong>Operación → Tramos → Unidades en operación → Pasajeros → Movimientos</strong><br><br>
            En esta versión v6.0 se construyó la base nueva con:
            <ul>
              <li>Operaciones</li>
              <li>Puntos</li>
              <li>Tramos</li>
              <li>Catálogos reutilizables</li>
            </ul>
          </div>
        </section>
      `
    };
  }
};
