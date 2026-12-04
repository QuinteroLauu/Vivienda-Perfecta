import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Building2, LayoutDashboard, Home, LogOut, ShieldCheck } from 'lucide-react';
import Swal from 'sweetalert2';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const res = await Swal.fire({
      title: '¿Cerrar sesión?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#dc2626',
    });
    if (res.isConfirmed) {
      logout();
      navigate('/login');
    }
  };

  const linkClass = (path) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
      location.pathname === path ? 'bg-blue-700 text-white' : 'text-blue-100 hover:bg-blue-800/60'
    }`;

  return (
    <nav className="bg-blue-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="flex items-center gap-2 font-bold text-lg">
            <Building2 className="w-6 h-6 text-amber-400" />
            <span>Vivienda Perfecta</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/dashboard" className={linkClass('/dashboard')}>
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </Link>
            <Link to="/inmuebles" className={linkClass('/inmuebles')}>
              <Home className="w-4 h-4" /> Inmuebles
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-blue-800/70 px-3 py-1.5 rounded-full">
            {user?.imagen ? (
              <img src={user.imagen} alt="Perfil" className="w-7 h-7 rounded-full object-cover" />
            ) : (
              <div className="w-7 h-7 rounded-full bg-amber-400 text-blue-950 font-bold flex items-center justify-center text-xs uppercase">
                {user?.usuario?.charAt(0)}
              </div>
            )}
            <span className="text-sm font-medium">{user?.usuario}</span>
            <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-blue-950 text-amber-300 uppercase font-semibold">
              <ShieldCheck className="w-3 h-3" /> {user?.rol}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-lg text-sm font-medium"
          >
            <LogOut className="w-4 h-4" /> Salir
          </button>
        </div>
      </div>
    </nav>
  );
}