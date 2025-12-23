import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3, Download, FileText, TrendingUp, Users, Calendar } from 'lucide-react';
import { STORAGE_KEYS } from '@/lib/mock-data';
import { Agendamento, Paciente, Prontuario } from '@/types/database.types';

export default function Relatorios() {
  const pacientes: Paciente[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PACIENTES) || '[]');
  const agendamentos: Agendamento[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.AGENDAMENTOS) || '[]');
  const prontuarios: Prontuario[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRONTUARIOS) || '[]');

  const stats = [
    {
      title: 'Total de Pacientes',
      value: pacientes.length,
      icon: Users,
      color: 'text-sky-600',
      bgColor: 'bg-sky-50',
    },
    {
      title: 'Atendimentos Realizados',
      value: prontuarios.length,
      icon: FileText,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Consultas Agendadas',
      value: agendamentos.length,
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Taxa de Comparecimento',
      value: '92%',
      icon: TrendingUp,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
  ];

  const reportTypes = [
    {
      title: 'Relatório de Atendimentos',
      description: 'Atendimentos realizados por período',
      icon: FileText,
    },
    {
      title: 'Produção por Profissional',
      description: 'Quantidade de atendimentos por profissional',
      icon: BarChart3,
    },
    {
      title: 'Relatório de Faltas',
      description: 'Pacientes que faltaram às consultas',
      icon: Calendar,
    },
    {
      title: 'Pacientes Ativos',
      description: 'Lista de pacientes cadastrados e ativos',
      icon: Users,
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Relatórios</h1>
          <p className="text-slate-600">Indicadores e análises gerenciais</p>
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
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Report Types */}
        <Card>
          <CardHeader>
            <CardTitle>Tipos de Relatórios</CardTitle>
            <CardDescription>
              Selecione o relatório que deseja gerar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {reportTypes.map((report) => {
                const Icon = report.icon;
                return (
                  <div
                    key={report.title}
                    className="flex items-start gap-4 rounded-lg border border-slate-200 p-4 hover:bg-slate-50 transition-colors"
                  >
                    <div className="rounded-lg bg-sky-50 p-3">
                      <Icon className="h-6 w-6 text-sky-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-slate-900">{report.title}</h3>
                      <p className="text-sm text-slate-600 mt-1">{report.description}</p>
                      <Button variant="outline" size="sm" className="mt-3 gap-2">
                        <Download className="h-4 w-4" />
                        Gerar Relatório
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Atendimentos por Mês</CardTitle>
            <CardDescription>
              Visualização gráfica dos atendimentos realizados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-12 border-2 border-dashed border-slate-200 rounded-lg">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">Gráfico de atendimentos será implementado aqui</p>
                <p className="text-sm text-slate-400 mt-2">Usando Recharts para visualização de dados</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}