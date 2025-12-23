import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Calendar, FileText, Activity } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { STORAGE_KEYS } from '@/lib/mock-data';
import { Paciente, Agendamento } from '@/types/database.types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function Dashboard() {
  const { user } = useAuth();
  
  const pacientes: Paciente[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PACIENTES) || '[]');
  const agendamentos: Agendamento[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.AGENDAMENTOS) || '[]');
  
  const hoje = new Date().toISOString().split('T')[0];
  const agendamentosHoje = agendamentos.filter(a => a.data_agendamento === hoje);
  const pacientesAtivos = pacientes.filter(p => p.ativo).length;

  const stats = [
    {
      title: 'Pacientes Cadastrados',
      value: pacientesAtivos,
      icon: Users,
      description: 'Total de pacientes ativos',
      color: 'text-sky-600',
      bgColor: 'bg-sky-50',
    },
    {
      title: 'Agendamentos Hoje',
      value: agendamentosHoje.length,
      icon: Calendar,
      description: 'Consultas agendadas para hoje',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Prontuários',
      value: 0,
      icon: FileText,
      description: 'Registros de atendimento',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Taxa de Comparecimento',
      value: '92%',
      icon: Activity,
      description: 'Últimos 30 dias',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Bem-vindo, {user?.nome_completo?.split(' ')[0]}!
          </h1>
          <p className="text-slate-600">
            {format(new Date(), "EEEE, d 'de' MMMM 'de' yyyy", { locale: ptBR })}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">
                    {stat.title}
                  </CardTitle>
                  <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                  <p className="text-xs text-slate-500 mt-1">{stat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Agendamentos de Hoje */}
          <Card>
            <CardHeader>
              <CardTitle>Agendamentos de Hoje</CardTitle>
              <CardDescription>
                {agendamentosHoje.length} consultas agendadas
              </CardDescription>
            </CardHeader>
            <CardContent>
              {agendamentosHoje.length === 0 ? (
                <p className="text-center text-slate-500 py-8">
                  Nenhum agendamento para hoje
                </p>
              ) : (
                <div className="space-y-4">
                  {agendamentosHoje.map((agendamento) => {
                    const paciente = pacientes.find(p => p.id === agendamento.paciente_id);
                    return (
                      <div key={agendamento.id} className="flex items-center justify-between border-l-4 border-sky-500 bg-slate-50 p-4 rounded">
                        <div>
                          <p className="font-medium text-slate-900">{paciente?.nome_completo}</p>
                          <p className="text-sm text-slate-600">{agendamento.observacoes}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-slate-900">{agendamento.hora_inicio}</p>
                          <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                            {agendamento.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Pacientes Recentes */}
          <Card>
            <CardHeader>
              <CardTitle>Pacientes Recentes</CardTitle>
              <CardDescription>
                Últimos cadastros realizados
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pacientes.slice(0, 5).map((paciente) => (
                  <div key={paciente.id} className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-700 font-medium">
                      {paciente.nome_completo.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{paciente.nome_completo}</p>
                      <p className="text-sm text-slate-600">CPF: {paciente.cpf}</p>
                    </div>
                    <span className="text-xs text-slate-500">
                      {format(new Date(paciente.created_at), 'dd/MM/yyyy')}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>
              Acesso rápido às funcionalidades mais utilizadas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <button className="flex flex-col items-center gap-2 rounded-lg border-2 border-dashed border-slate-200 p-6 transition-colors hover:border-sky-500 hover:bg-sky-50">
                <Users className="h-8 w-8 text-sky-600" />
                <span className="font-medium text-slate-900">Novo Paciente</span>
              </button>
              <button className="flex flex-col items-center gap-2 rounded-lg border-2 border-dashed border-slate-200 p-6 transition-colors hover:border-sky-500 hover:bg-sky-50">
                <Calendar className="h-8 w-8 text-sky-600" />
                <span className="font-medium text-slate-900">Agendar Consulta</span>
              </button>
              <button className="flex flex-col items-center gap-2 rounded-lg border-2 border-dashed border-slate-200 p-6 transition-colors hover:border-sky-500 hover:bg-sky-50">
                <FileText className="h-8 w-8 text-sky-600" />
                <span className="font-medium text-slate-900">Novo Atendimento</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}