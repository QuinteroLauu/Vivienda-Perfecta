import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import Swal from 'sweetalert2';
import { createInmueble, updateInmueble, getBarrios } from '../services/inmuebleService';

export default function InmuebleFormModal({ onClose, inmuebleEditar, municipios, generales, onSuccess }) {
  const [zonas, setZonas] = useState([]);
  const [ciudadId, setCiudadId] = useState(
    inmuebleEditar ? inmuebleEditar.ciudad_id : (municipios[0]?.id || '')
  );
  const [form, setForm] = useState(() => {
    if (inmuebleEditar) {
      return {
        codigo: inmuebleEditar.codigo,
        direccion: inmuebleEditar.direccion,
        precio_venta: inmuebleEditar.precio_venta,
        tipo: inmuebleEditar.tipo,
        estado: inmuebleEditar.estado,
        zona_id: inmuebleEditar.zona_id,
        agencia_id: inmuebleEditar.agencia_id,
        propietario_tipo: inmuebleEditar.propietario_tipo || 'agencia',
        propietario_cliente_id: inmuebleEditar.propietario_cliente_id || '',
        superficie: inmuebleEditar.superficie_total || '',
        habitaciones: inmuebleEditar.habitaciones || 1,
        banos: inmuebleEditar.banos || 1,
        incluye_garaje: Boolean(inmuebleEditar.incluye_garaje),
        descripcion: inmuebleEditar.descripcion || '',
        area: inmuebleEditar.superficie_total || '',
        uso_anterior: inmuebleEditar.uso_anterior || '',
        urbanizada: Boolean(inmuebleEditar.urbanizada),
      };
    }
    return {
      codigo: '', direccion: '', precio_venta: '', tipo: 'vivienda', estado: 'disponible',
      zona_id: '', agencia_id: generales.agencias?.[0]?.id || '', propietario_tipo: 'agencia',
      propietario_cliente_id: '', superficie: '', habitaciones: 2, banos: 1,
      incluye_garaje: false, descripcion: '', area: '', uso_anterior: '', urbanizada: false,
    };
  });

  useEffect(() => {
    if (!ciudadId) return;
    getBarrios(ciudadId).then((res) => {
      const lista = res.data.data;
      setZonas(lista);
      if (!inmuebleEditar && lista.length) {
        setForm((p) => (p.zona_id ? p : { ...p, zona_id: lista[0].id }));
      }
    });
  }, [ciudadId, inmuebleEditar]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (inmuebleEditar) {
        await updateInmueble(inmuebleEditar.id, form);
        Swal.fire('Actualizado', 'Inmueble actualizado correctamente.', 'success');
      } else {
        await createInmueble(form);
        Swal.fire('Registrado', 'Inmueble creado correctamente.', 'success');
      }
      onSuccess();
      onClose();
    } catch (error) {
      Swal.fire('Error', error.response?.data?.message || 'No se pudo guardar', 'error');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-800">
            {inmuebleEditar ? 'Editar Inmueble' : 'Nuevo Inmueble'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X className="w-6 h-6" /></button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block font-medium mb-1">Código</label>
            <input required value={form.codigo} onChange={(e) => setForm({ ...form, codigo: e.target.value })} placeholder="Ej. INM004" className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block font-medium mb-1">Precio Venta</label>
            <input type="number" required value={form.precio_venta} onChange={(e) => setForm({ ...form, precio_venta: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div className="md:col-span-2">
            <label className="block font-medium mb-1">Dirección</label>
            <input required value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block font-medium mb-1">Ciudad</label>
            <select value={ciudadId} onChange={(e) => { setCiudadId(e.target.value); setForm({ ...form, zona_id: '' }); }} className="w-full border rounded-lg px-3 py-2">
              {municipios.map((m) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-medium mb-1">Zona</label>
            <select required value={form.zona_id} onChange={(e) => setForm({ ...form, zona_id: e.target.value })} className="w-full border rounded-lg px-3 py-2">
              {zonas.map((z) => <option key={z.id} value={z.id}>{z.nombre}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-medium mb-1">Agencia</label>
            <select required value={form.agencia_id} onChange={(e) => setForm({ ...form, agencia_id: e.target.value })} className="w-full border rounded-lg px-3 py-2">
              {generales.agencias?.map((a) => <option key={a.id} value={a.id}>{a.codigo} - {a.direccion}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-medium mb-1">Propietario</label>
            <select value={form.propietario_tipo} onChange={(e) => setForm({ ...form, propietario_tipo: e.target.value })} className="w-full border rounded-lg px-3 py-2">
              <option value="agencia">Propia Agencia</option>
              <option value="cliente">Cliente</option>
            </select>
          </div>
          {form.propietario_tipo === 'cliente' && (
            <div className="md:col-span-2">
              <label className="block font-medium mb-1">Seleccionar Cliente Propietario</label>
              <select required value={form.propietario_cliente_id} onChange={(e) => setForm({ ...form, propietario_cliente_id: e.target.value })} className="w-full border rounded-lg px-3 py-2">
                <option value="">-- Seleccione --</option>
                {generales.clientes?.map((c) => <option key={c.id} value={c.id}>{c.nombre} ({c.nif})</option>)}
              </select>
            </div>
          )}
          <div>
            <label className="block font-medium mb-1">Tipo</label>
            <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className="w-full border rounded-lg px-3 py-2">
              <option value="vivienda">Vivienda</option>
              <option value="local">Local Comercial</option>
              <option value="finca">Finca</option>
            </select>
          </div>
          <div>
            <label className="block font-medium mb-1">Estado</label>
            <select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value })} className="w-full border rounded-lg px-3 py-2">
              <option value="disponible">Disponible</option>
              <option value="reservado">Reservado</option>
            </select>
          </div>

          {form.tipo === 'vivienda' && (
            <>
              <div>
                <label className="block font-medium mb-1">Superficie (m²)</label>
                <input type="number" required value={form.superficie} onChange={(e) => setForm({ ...form, superficie: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Habitaciones</label>
                <input type="number" required value={form.habitaciones} onChange={(e) => setForm({ ...form, habitaciones: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Baños</label>
                <input type="number" required value={form.banos} onChange={(e) => setForm({ ...form, banos: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div className="flex items-center gap-2 pt-6">
                <input type="checkbox" checked={form.incluye_garaje} onChange={(e) => setForm({ ...form, incluye_garaje: e.target.checked })} />
                <label className="font-medium">Incluye garaje</label>
              </div>
              <div className="md:col-span-2">
                <label className="block font-medium mb-1">Descripción</label>
                <textarea rows={2} value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
            </>
          )}

          {form.tipo === 'local' && (
            <>
              <div>
                <label className="block font-medium mb-1">Área (m²)</label>
                <input type="number" required value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Uso anterior</label>
                <input value={form.uso_anterior} onChange={(e) => setForm({ ...form, uso_anterior: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
            </>
          )}

          {form.tipo === 'finca' && (
            <>
              <div>
                <label className="block font-medium mb-1">Superficie (m²)</label>
                <input type="number" required value={form.superficie} onChange={(e) => setForm({ ...form, superficie: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div className="flex items-center gap-2 pt-6">
                <input type="checkbox" checked={form.urbanizada} onChange={(e) => setForm({ ...form, urbanizada: e.target.checked })} />
                <label className="font-medium">¿Está urbanizada?</label>
              </div>
            </>
          )}

          <div className="md:col-span-2 flex justify-end gap-3 mt-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg hover:bg-slate-50">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  );
}