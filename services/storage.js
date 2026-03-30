export const STORAGE_KEYS = {
  session: 'ct_v6_session',
  clients: 'ct_v6_clients',
  drivers: 'ct_v6_drivers',
  vehicles: 'ct_v6_vehicles',
  operations: 'ct_v6_operations',
  points: 'ct_v6_points',
  segments: 'ct_v6_segments',
  operationVehicles: 'ct_v6_operation_vehicles'
};

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
