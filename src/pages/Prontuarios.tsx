import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Plus, Search } from 'lucide-react';
import { STORAGE_KEYS } from '@/lib/mock-data';
import { Prontuario, Paciente } from '@/types/database.types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export default function Prontuarios() {
  const [searchTerm, setSearchTerm] = useState('');
  const prontuarios: Prontuario[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRONTUARIOS) || '[]');
  const pacientes: Paciente[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PACIENTES) || '[]');

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Prontuários</h1>
            <p className="text-slate-600">Registro de atendimentos e evoluções clínicas</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Novo Atendimento
          </Button>
        </div>

        {/* Search */}
        <Card>
          <CardHeader>
            <CardTitle>Buscar Prontuário</CardTitle>
            <CardDescription>
              Pesquise por nome do paciente ou data de atendimento
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                type="search"
                placeholder="Digite o nome do paciente..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Recent Records */}
        <Card>
          <CardHeader>
            <CardTitle>Atendimentos Recentes</CardTitle>
            <CardDescription>
              {prontuarios.length} registro(s) de atendimento
            </CardDescription>
          </CardHeader>
          <CardContent>
            {prontuarios.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">Nenhum prontuário registrado</p>
              </div>
            ) : (
              <div className="space-y-4">
                {prontuarios.map((prontuario) => {
                  const paciente = pacientes.find(p => p.id === prontuario.paciente_id);
                  return (
                    <div
                      key={prontuario.id}
                      className="rounded-lg border border-slate-200 p-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-medium text-slate-900">{paciente?.nome_completo}</p>
                          <p className="text-sm text-slate-600">
                            {format(new Date(prontuario.data_atendimento), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                          </p>
                        </div>
                        <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-700">
                          {prontuario.tipo_atendimento.replace('_', ' ')}
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        {prontuario.anamnese && (
                          <div>
                            <p className="font-medium text-slate-700">Anamnese:</p>
                            <p className="text-slate-600">{prontuario.anamnese}</p>
                          </div>
                        )}
                        {prontuario.hipotese_diagnostica && (
                          <div>
                            <p className="font-medium text-slate-700">Hipótese Diagnóstica:</p>
                            <p className="text-slate-600">{prontuario.hipotese_diagnostica}</p>
                          </div>
                        )}
                        {prontuario.conduta && (
                          <div>
                            <p className="font-medium text-slate-700">Conduta:</p>
                            <p className="text-slate-600">{prontuario.conduta}</p>
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex gap-2">
                        <Button variant="outline" size="sm">Ver Completo</Button>
                        <Button variant="outline" size="sm">Imprimir</Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}