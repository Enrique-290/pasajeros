import { appUtils } from '../services/utils.js';

export const USERS = [
  { email: 'admin@controltransporte.com', password: '123456', name: 'Administrador', role: 'Admin' },
  { email: 'operador@controltransporte.com', password: '123456', name: 'Operador Central', role: 'Operador' },
  { email: 'chofer@controltransporte.com', password: '123456', name: 'Chofer Demo', role: 'Chofer' }
];

const pointIds = {
  aicm: appUtils.uid('point'),
  emporio: appUtils.uid('point'),
  realMinas: appUtils.uid('point'),
  vista: appUtils.uid('point'),
  acapulco: appUtils.uid('point')
};

const clientIds = {
  agencia: appUtils.uid('cli'),
  empresa: appUtils.uid('cli')
};

const driverIds = { luis: appUtils.uid('drv'), pedro: appUtils.uid('drv'), arturo: appUtils.uid('drv') };
const vehicleIds = { bus2: appUtils.uid('veh'), bus3: appUtils.uid('veh'), apoyo: appUtils.uid('veh') };
const operationId = appUtils.uid('op');

export const mockClients = [
  { id: clientIds.agencia, tipo_cliente: 'Agencia', nombre: 'Viajes Horizonte', razon_social: 'Viajes Horizonte SA de CV', contacto: 'Luis Torres', telefono: '55 8899 1122', email: 'ventas@viajeshorizonte.com', rfc: 'VHO130202BBB', direccion_fiscal: 'CDMX', notas: 'Agencia con grupos grandes.', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: clientIds.empresa, tipo_cliente: 'Empresa', nombre: 'Grupo Empresarial Nova', razon_social: 'Grupo Empresarial Nova SA de CV', contacto: 'Carla Méndez', telefono: '55 4567 9001', email: 'contacto@nova.com', rfc: 'GEN120101AAA', direccion_fiscal: 'Reforma 222, CDMX', notas: 'Cliente corporativo.', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() }
];

export const mockDrivers = [
  { id: driverIds.luis, nombre: 'Luis Martínez', telefono: '55 1111 2222', licencia: 'LIC-CDMX-001', vigencia_licencia: '2027-08-15', estatus: 'Disponible', notas: 'Servicios aeropuerto.', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: driverIds.pedro, nombre: 'Pedro Gómez', telefono: '55 3333 4444', licencia: 'LIC-CDMX-002', vigencia_licencia: '2026-11-30', estatus: 'Disponible', notas: 'Grupos largos.', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: driverIds.arturo, nombre: 'Arturo Díaz', telefono: '55 7777 1212', licencia: 'LIC-VER-003', vigencia_licencia: '2026-09-12', estatus: 'Ocupado', notas: 'Apoyo ejecutivo.', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() }
];

export const mockVehicles = [
  { id: vehicleIds.bus2, nombre_unidad: 'Autobús 2', tipo_unidad: 'Autobús', placas: 'TRN-120-A', capacidad: 40, marca: 'Mercedes-Benz', modelo: '2023', color: 'Blanco', poliza: 'POL-2026-001', vigencia_poliza: '2026-12-15', estatus: 'Disponible', notas: 'Operación grupos.', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: vehicleIds.bus3, nombre_unidad: 'Autobús 3', tipo_unidad: 'Autobús', placas: 'SPR-505-B', capacidad: 40, marca: 'Irizar', modelo: '2022', color: 'Azul', poliza: 'POL-2026-002', vigencia_poliza: '2026-10-01', estatus: 'En servicio', notas: 'Rutas largas.', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: vehicleIds.apoyo, nombre_unidad: 'Camioneta de apoyo', tipo_unidad: 'Camioneta', placas: 'EJE-303-C', capacidad: 10, marca: 'Toyota', modelo: '2024', color: 'Gris', poliza: 'POL-2026-003', vigencia_poliza: '2026-08-20', estatus: 'Disponible', notas: 'Apoyo y urgencias.', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() }
];

export const mockPoints = [
  { id: pointIds.aicm, nombre: 'AICM Terminal 1', tipo_punto: 'Aeropuerto', direccion: 'Av. Capitán Carlos León s/n', ciudad: 'CDMX', estado: 'CDMX', pais: 'México', referencias: 'Llegadas internacionales', latitud: '', longitud: '', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: pointIds.emporio, nombre: 'Hotel Emporio Veracruz', tipo_punto: 'Hotel', direccion: 'Paseo del Malecón', ciudad: 'Veracruz', estado: 'Veracruz', pais: 'México', referencias: 'Lobby principal', latitud: '', longitud: '', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: pointIds.realMinas, nombre: 'Hotel Real de Minas', tipo_punto: 'Hotel', direccion: 'Blvd. Manuel Ávila Camacho', ciudad: 'Veracruz', estado: 'Veracruz', pais: 'México', referencias: 'Bahía de ascenso', latitud: '', longitud: '', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: pointIds.vista, nombre: 'Restaurante La Vista', tipo_punto: 'Restaurante', direccion: 'Centro histórico', ciudad: 'Veracruz', estado: 'Veracruz', pais: 'México', referencias: 'Acceso lateral', latitud: '', longitud: '', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: pointIds.acapulco, nombre: 'Acapulco Diamante', tipo_punto: 'Ciudad', direccion: 'Zona Diamante', ciudad: 'Acapulco', estado: 'Guerrero', pais: 'México', referencias: 'Destino largo', latitud: '', longitud: '', activo: true, created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() }
];

export const mockOperations = [
  { id: operationId, folio: 'OP-1001', nombre_operacion: 'Congreso Veracruz 2026', client_id: clientIds.agencia, fecha_operacion: appUtils.todayISO(), tipo_operacion: 'Mixto', estado_general: 'Activa', observaciones: 'Recepción aeropuerto, hotel y cena.', total_pasajeros_estimados: 126, created_by: 'admin@controltransporte.com', created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() }
];

export const mockSegments = [
  { id: appUtils.uid('seg'), operation_id: operationId, orden: 1, nombre_tramo: 'Llegada principal', point_origin_id: pointIds.aicm, point_destination_id: pointIds.emporio, hora_salida_programada: '09:00', hora_llegada_estimada: '10:30', hora_salida_real: '', hora_llegada_real: '', estado_tramo: 'Programado', observaciones: 'Grupo principal aeropuerto → hotel', created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: appUtils.uid('seg'), operation_id: operationId, orden: 2, nombre_tramo: 'Traslado cena', point_origin_id: pointIds.emporio, point_destination_id: pointIds.vista, hora_salida_programada: '13:00', hora_llegada_estimada: '13:40', hora_salida_real: '', hora_llegada_real: '', estado_tramo: 'Programado', observaciones: 'Hotel → restaurante', created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: appUtils.uid('seg'), operation_id: operationId, orden: 3, nombre_tramo: 'Regreso hotel', point_origin_id: pointIds.vista, point_destination_id: pointIds.emporio, hora_salida_programada: '17:00', hora_llegada_estimada: '17:40', hora_salida_real: '', hora_llegada_real: '', estado_tramo: 'Programado', observaciones: 'Restaurante → hotel', created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() }
];

export const mockOperationVehicles = [
  { id: appUtils.uid('opveh'), operation_id: operationId, vehicle_id: vehicleIds.bus2, driver_id: driverIds.luis, tipo_participacion: 'Principal', alias_operativo: 'Autobús 2', estado_operativo: 'Activa', observaciones: 'Unidad principal grupo A', created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: appUtils.uid('opveh'), operation_id: operationId, vehicle_id: vehicleIds.bus3, driver_id: driverIds.pedro, tipo_participacion: 'Principal', alias_operativo: 'Autobús 3', estado_operativo: 'Activa', observaciones: 'Unidad principal grupo B', created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() },
  { id: appUtils.uid('opveh'), operation_id: operationId, vehicle_id: vehicleIds.apoyo, driver_id: driverIds.arturo, tipo_participacion: 'Apoyo', alias_operativo: 'Camioneta de apoyo', estado_operativo: 'Activa', observaciones: 'Cobertura de imprevistos', created_at: appUtils.nowISO(), updated_at: appUtils.nowISO() }
];
