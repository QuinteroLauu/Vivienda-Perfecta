import { useEffect, useState } from 'react';
import { Building, Users, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import Navbar from '../components/Navbar';
import { getMetricasDashboard } from '../services/inmuebleService';

const COLORES = ['#1e3a8a', '#d97706', '#059669'];

export default function DashboardPage() {
  const [metricas, setMetricas] = useState(null);

  useEffect(() => {
    getMetricasDashboard()
      .then((res) => setMetricas(res.data.data))
      .catch((err) => console.error('Error cargando métricas:', err));
  }, []);

  const disponibles = metricas?.porEstado?.find((e) => e.estado === 'disponible')?.total || 0;

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">Panel Principal</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Inmuebles</p>
              <p className="text-3xl font-bold text-slate-800">{metricas?.totalInmuebles ?? 0}</p>
            </div>
            <Building className="w-10 h-10 text-blue-700 bg-blue-50 p-2 rounded-lg" />
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Disponibles</p>
              <p className="text-3xl font-bold text-emerald-600">{disponibles}</p>
            </div>
            <CheckCircle2 className="w-10 h-10 text-emerald-600 bg-emerald-50 p-2 rounded-lg" />
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Clientes</p>
              <p className="text-3xl font-bold text-slate-800">{metricas?.totalClientes ?? 0}</p>
            </div>
            <Users className="w-10 h-10 text-indigo-600 bg-indigo-50 p-2 rounded-lg" />
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Visitas</p>
              <p className="text-3xl font-bold text-amber-600">{metricas?.totalVisitas ?? 0}</p>
            </div>
            <CalendarCheck className="w-10 h-10 text-amber-600 bg-amber-50 p-2 rounded-lg" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Inmuebles por Ciudad</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metricas?.porCiudad || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="ciudad" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="total" fill="#1e3a8a" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Distribución por Tipo</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={metricas?.porTipo || []} dataKey="total" nameKey="tipo" cx="50%" cy="50%" outerRadius={85} label>
                    {(metricas?.porTipo || []).map((_, idx) => (
                      <Cell key={idx} fill={COLORES[idx % COLORES.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}