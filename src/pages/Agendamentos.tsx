import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, Plus, Clock } from 'lucide-react';
import { STORAGE_KEYS } from '@/lib/mock-data';
import { Agendamento, Paciente } from '@/types/database.types';
import { Badge } from '@/components/ui/badge';

export default function Agendamentos() {
  const agendamentos: Agendamento[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.AGENDAMENTOS) || '[]');
  const pacientes: Paciente[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PACIENTES) || '[]');
  
  const hoje = new Date().toISOString().split('T')[0];
  const agendamentosHoje = agendamentos.filter(a => a.data_agendamento === hoje);

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      agendada: 'bg-blue-100 text-blue-700',
      confirmada: 'bg-green-100 text-green-700',
      em_atendimento: 'bg-yellow-100 text-yellow-700',
      concluida: 'bg-gray-100 text-gray-700',
      cancelada: 'bg-red-100 text-red-700',
      faltou: 'bg-orange-100 text-orange-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Agendamentos</h1>
            <p className="text-slate-600">Gestão de consultas e procedimentos</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Novo Agendamento
          </Button>
        </div>

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5" />
                  Agenda de Hoje
                </CardTitle>
                <CardDescription>
                  {agendamentosHoje.length} consulta(s) agendada(s)
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                Ver Calendário Completo
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {agendamentosHoje.length === 0 ? (
              <div className="text-center py-12">
                <CalendarIcon className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">Nenhum agendamento para hoje</p>
              </div>
            ) : (
              <div className="space-y-4">
                {agendamentosHoje.map((agendamento) => {
                  const paciente = pacientes.find(p => p.id === agendamento.paciente_id);
                  return (
                    <div
                      key={agendamento.id}
                      className="flex items-center justify-between rounded-lg border border-slate-200 p-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sky-700 font-medium">
                          {paciente?.nome_completo.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{paciente?.nome_completo}</p>
                          <p className="text-sm text-slate-600">{agendamento.observacoes}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="flex items-center gap-2 text-slate-900 font-medium">
                            <Clock className="h-4 w-4" />
                            {agendamento.hora_inicio} - {agendamento.hora_fim}
                          </div>
                          <Badge className={getStatusColor(agendamento.status)}>
                            {agendamento.status}
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Confirmar</Button>
                          <Button variant="outline" size="sm">Cancelar</Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Calendar View Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Calendário Mensal</CardTitle>
            <CardDescription>
              Visualização completa dos agendamentos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-12 border-2 border-dashed border-slate-200 rounded-lg">
              <div className="text-center">
                <CalendarIcon className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">Calendário interativo será implementado aqui</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}