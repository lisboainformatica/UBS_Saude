import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  Home,
  Users,
  Calendar,
  FileText,
  BarChart3,
  Settings,
  UserCog,
  Syringe,
  ClipboardList,
} from 'lucide-react';
import { Usuario } from '@/types/database.types';

interface SidebarProps {
  user: Usuario | null;
}

export function Sidebar({ user }: SidebarProps) {
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard', roles: ['recepcao', 'enfermeiro', 'medico', 'coordenador', 'administrador'] },
    { icon: Users, label: 'Pacientes', path: '/pacientes', roles: ['recepcao', 'enfermeiro', 'medico', 'coordenador', 'administrador'] },
    { icon: Calendar, label: 'Agendamentos', path: '/agendamentos', roles: ['recepcao', 'enfermeiro', 'medico'] },
    { icon: FileText, label: 'Prontuários', path: '/prontuarios', roles: ['enfermeiro', 'medico'] },
    { icon: ClipboardList, label: 'Prescrições', path: '/prescricoes', roles: ['medico'] },
    { icon: Syringe, label: 'Vacinação', path: '/vacinacao', roles: ['enfermeiro'] },
    { icon: BarChart3, label: 'Relatórios', path: '/relatorios', roles: ['coordenador', 'administrador'] },
    { icon: UserCog, label: 'Usuários', path: '/usuarios', roles: ['administrador'] },
    { icon: Settings, label: 'Configurações', path: '/configuracoes', roles: ['administrador'] },
  ];

  const filteredMenuItems = menuItems.filter(item => 
    user && item.roles.includes(user.perfil)
  );

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-200 bg-white">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-6">
          <img src="/assets/ubs-logo.png" alt="UBS Logo" className="h-10 w-10" />
          <div>
            <h1 className="text-lg font-bold text-slate-900">UBS Digital</h1>
            <p className="text-xs text-slate-500">Sistema de Gestão</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-sky-50 text-sky-700'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User Info */}
        {user && (
          <div className="border-t border-slate-200 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                {user.nome_completo.charAt(0)}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-sm font-medium text-slate-900">{user.nome_completo}</p>
                <p className="truncate text-xs text-slate-500 capitalize">{user.perfil.replace('_', ' ')}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}