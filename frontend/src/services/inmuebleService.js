import api from './api';

export const getInmuebles = (params = {}) => api.get('/inmuebles', { params });
export const getInmuebleById = (id) => api.get(`/inmuebles/${id}`);
export const createInmueble = (data) => api.post('/inmuebles', data);
export const updateInmueble = (id, data) => api.put(`/inmuebles/${id}`, data);
export const deleteInmueble = (id) => api.delete(`/inmuebles/${id}`);

export const getMunicipios = () => api.get('/catalogos/municipios');
export const getBarrios = (ciudadId) => api.get('/catalogos/barrios', { params: { ciudad_id: ciudadId } });
export const getCatalogosGenerales = () => api.get('/catalogos/generales');
export const getMetricasDashboard = () => api.get('/dashboard/metricas');