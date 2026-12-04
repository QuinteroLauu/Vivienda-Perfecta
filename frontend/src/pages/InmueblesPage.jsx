import { useEffect, useState } from 'react';
import { Plus, Search, Eye, Pencil, Trash2 } from 'lucide-react';
import Swal from 'sweetalert2';
import Navbar from '../components/Navbar';
import InmuebleFormModal from '../components/InmuebleFormModal';
import { useAuth } from '../context/AuthContext';
import { getInmuebles, getInmuebleById, getMunicipios, getCatalogosGenerales, deleteInmueble } from '../services/inmuebleService';

export default function InmueblesPage() {
  const { user } = useAuth();
  const esAdmin = user?.rol === 'admin';
  const puedeEditar = user?.rol === 'admin' || user?.rol === 'moderador';

  const [inmuebles, setInmuebles] = useState([]);
  const [municipios, setMunicipios] = useState([]);
  const [generales, setGenerales] = useState({ agencias: [], clientes: [] });
  const [filtros, setFiltros] = useState({ search: '', tipo: '', estado: '', ciudad_id: '', precio_max: '' });
  const [modalOpen, setModalOpen] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);
  const [detalle, setDetalle] = useState(null);

  const cargarInmuebles = async () => {
    try {
      const res = await getInmuebles(filtros);
      setInmuebles(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    Promise.all([getMunicipios(), getCatalogosGenerales()]).then(([mRes, gRes]) => {
      setMunicipios(mRes.data.data);
      setGenerales(gRes.data.data);
    });
  }, []);

  useEffect(() => {
    getInmuebles(filtros)
      .then((res) => setInmuebles(res.data.data))
      .catch((err) => console.error(err));
  }, [filtros]);

  const verDetalle = async (id) => {
    try {
      const res = await getInmuebleById(id);
      setDetalle(res.data.data);
    } catch {
      Swal.fire('Error', 'No se pudo cargar el detalle', 'error');
    }
  };

  const handleEliminar = async (inm) => {
    const res = await Swal.fire({
      title: '¿Eliminar inmueble?',
      text: `¿Seguro que deseas eliminar ${inm.codigo} (${inm.direccion})?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    });
    if (res.isConfirmed) {
      try {
        await deleteInmueble(inm.id);
        Swal.fire('Eliminado', 'El inmueble fue eliminado correctamente.', 'success');
        cargarInmuebles();
      } catch (error) {
        Swal.fire('Error', error.response?.data?.message || 'No se pudo eliminar', 'error');
      }
    }
  };

  const formatCOP = (v) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(v);

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <h1 className="text-2xl font-bold text-slate-800">Catálogo de Inmuebles</h1>
          {puedeEditar && (
            <button
              onClick={() => { setSeleccionado(null); setModalOpen(true); }}
              className="flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-lg font-medium"
            >
              <Plus className="w-4 h-4" /> Nuevo Inmueble
            </button>
          )}
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              placeholder="Buscar código o dirección..."
              value={filtros.search}
              onChange={(e) => setFiltros({ ...filtros, search: e.target.value })}
              className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <select value={filtros.tipo} onChange={(e) => setFiltros({ ...filtros, tipo: e.target.value })} className="border rounded-lg px-3 py-2 text-sm">
            <option value="">Todos los tipos</option>
            <option value="vivienda">Vivienda</option>
            <option value="local">Local</option>
            <option value="finca">Finca</option>
          </select>
          <select value={filtros.estado} onChange={(e) => setFiltros({ ...filtros, estado: e.target.value })} className="border rounded-lg px-3 py-2 text-sm">
            <option value="">Todos los estados</option>
            <option value="disponible">Disponible</option>
            <option value="reservado">Reservado</option>
          </select>
          <select value={filtros.ciudad_id} onChange={(e) => setFiltros({ ...filtros, ciudad_id: e.target.value })} className="border rounded-lg px-3 py-2 text-sm">
            <option value="">Todas las ciudades</option>
            {municipios.map((m) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
          </select>
          <input
            type="number"
            placeholder="Precio máximo"
            value={filtros.precio_max}
            onChange={(e) => setFiltros({ ...filtros, precio_max: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b text-slate-600 uppercase text-xs">
              <tr>
                <th className="p-4">Código</th>
                <th className="p-4">Dirección</th>
                <th className="p-4">Ciudad / Zona</th>
                <th className="p-4">Tipo</th>
                <th className="p-4">Precio</th>
                <th className="p-4">Estado</th>
                <th className="p-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {inmuebles.map((inm) => (
                <tr key={inm.id} className="hover:bg-slate-50">
                  <td className="p-4 font-semibold">{inm.codigo}</td>
                  <td className="p-4">{inm.direccion}</td>
                  <td className="p-4">{inm.ciudad} - {inm.zona}</td>
                  <td className="p-4 capitalize">{inm.tipo}</td>
                  <td className="p-4 font-medium">{formatCOP(inm.precio_venta)}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      inm.estado === 'disponible' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {inm.estado}
                    </span>
                  </td>
                  <td className="p-4 flex justify-end gap-2">
                    <button onClick={() => verDetalle(inm.id)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Ver detalle">
                      <Eye className="w-4 h-4" />
                    </button>
                    {puedeEditar && (
                      <button onClick={() => { setSeleccionado(inm); setModalOpen(true); }} className="p-1.5 text-amber-600 hover:bg-amber-50 rounded" title="Editar">
                        <Pencil className="w-4 h-4" />
                      </button>
                    )}
                    {esAdmin && (
                      <button onClick={() => handleEliminar(inm)} className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Eliminar">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {inmuebles.length === 0 && (
                <tr><td colSpan="7" className="p-8 text-center text-slate-500">No hay inmuebles con esos filtros.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {detalle && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-2 text-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-2">Detalle: {detalle.codigo}</h2>
            <p><strong>Dirección:</strong> {detalle.direccion}</p>
            <p><strong>Ubicación:</strong> {detalle.ciudad} ({detalle.zona})</p>
            <p><strong>Agencia:</strong> {detalle.agencia_codigo}</p>
            <p><strong>Propietario:</strong> {detalle.propietario_tipo === 'cliente' ? detalle.propietario_cliente_nombre : 'Agencia'}</p>
            <p><strong>Precio:</strong> {formatCOP(detalle.precio_venta)}</p>
            <p><strong>Estado:</strong> {detalle.estado}</p>
            {detalle.tipo === 'vivienda' && (
              <p><strong>Vivienda:</strong> {detalle.superficie_total} m², {detalle.habitaciones} hab., {detalle.banos} baños, Garaje: {detalle.incluye_garaje ? 'Sí' : 'No'}</p>
            )}
            {detalle.tipo === 'local' && (
              <p><strong>Local:</strong> {detalle.superficie_total} m², Uso anterior: {detalle.uso_anterior || 'N/A'}</p>
            )}
            {detalle.tipo === 'finca' && (
              <p><strong>Finca:</strong> {detalle.superficie_total} m², Urbanizada: {detalle.urbanizada ? 'Sí' : 'No'}</p>
            )}
            <button onClick={() => setDetalle(null)} className="w-full mt-4 bg-blue-900 text-white py-2 rounded-lg">Cerrar</button>
          </div>
        </div>
      )}

      {modalOpen && (
        <InmuebleFormModal
          key={seleccionado ? seleccionado.id : 'nuevo'}
          onClose={() => setModalOpen(false)}
          inmuebleEditar={seleccionado}
          municipios={municipios}
          generales={generales}
          onSuccess={cargarInmuebles}
        />
      )}
    </div>
  );
}