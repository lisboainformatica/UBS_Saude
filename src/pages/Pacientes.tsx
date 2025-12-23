import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Eye, Edit, UserX } from 'lucide-react';
import { STORAGE_KEYS } from '@/lib/mock-data';
import { Paciente } from '@/types/database.types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function Pacientes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPaciente, setSelectedPaciente] = useState<Paciente | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  
  const pacientes: Paciente[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PACIENTES) || '[]');
  
  const filteredPacientes = pacientes.filter(p => 
    p.nome_completo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.cpf.includes(searchTerm) ||
    p.cns?.includes(searchTerm)
  );

  const handleViewDetails = (paciente: Paciente) => {
    setSelectedPaciente(paciente);
    setShowDetails(true);
  };

  const calcularIdade = (dataNascimento: string) => {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--;
    }
    return idade;
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Pacientes</h1>
            <p className="text-slate-600">Gerenciamento de cadastro de pacientes</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Novo Paciente
          </Button>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Buscar Pacientes</CardTitle>
            <CardDescription>
              Pesquise por nome, CPF ou CNS
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                type="search"
                placeholder="Digite o nome, CPF ou CNS do paciente..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Patients Table */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Pacientes</CardTitle>
            <CardDescription>
              {filteredPacientes.length} paciente(s) encontrado(s)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>CPF</TableHead>
                    <TableHead>CNS</TableHead>
                    <TableHead>Idade</TableHead>
                    <TableHead>Telefone</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPacientes.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-slate-500">
                        Nenhum paciente encontrado
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredPacientes.map((paciente) => (
                      <TableRow key={paciente.id}>
                        <TableCell className="font-medium">{paciente.nome_completo}</TableCell>
                        <TableCell>{paciente.cpf}</TableCell>
                        <TableCell>{paciente.cns || '-'}</TableCell>
                        <TableCell>{calcularIdade(paciente.data_nascimento)} anos</TableCell>
                        <TableCell>{paciente.telefone}</TableCell>
                        <TableCell>
                          <Badge variant={paciente.ativo ? 'default' : 'secondary'}>
                            {paciente.ativo ? 'Ativo' : 'Inativo'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleViewDetails(paciente)}
                              title="Ver detalhes"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" title="Editar">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" title="Desativar">
                              <UserX className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Patient Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detalhes do Paciente</DialogTitle>
            <DialogDescription>
              Informações completas do cadastro
            </DialogDescription>
          </DialogHeader>
          
          {selectedPaciente && (
            <div className="space-y-6">
              {/* Dados Pessoais */}
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Dados Pessoais</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-slate-600">Nome Completo</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.nome_completo}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Data de Nascimento</p>
                    <p className="font-medium text-slate-900">
                      {format(new Date(selectedPaciente.data_nascimento), "dd/MM/yyyy", { locale: ptBR })}
                      {' '}({calcularIdade(selectedPaciente.data_nascimento)} anos)
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">CPF</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.cpf}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">RG</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.rg || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">CNS</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.cns || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Sexo</p>
                    <p className="font-medium text-slate-900 capitalize">{selectedPaciente.sexo}</p>
                  </div>
                </div>
              </div>

              {/* Contato */}
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Contato</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-slate-600">Telefone</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.telefone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">E-mail</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.email || '-'}</p>
                  </div>
                </div>
              </div>

              {/* Endereço */}
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Endereço</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-slate-600">CEP</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.endereco.cep}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Logradouro</p>
                    <p className="font-medium text-slate-900">
                      {selectedPaciente.endereco.logradouro}, {selectedPaciente.endereco.numero}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Bairro</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.endereco.bairro}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Cidade/Estado</p>
                    <p className="font-medium text-slate-900">
                      {selectedPaciente.endereco.cidade}/{selectedPaciente.endereco.estado}
                    </p>
                  </div>
                </div>
              </div>

              {/* Responsável */}
              {selectedPaciente.responsavel && (
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Responsável</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="text-sm text-slate-600">Nome</p>
                      <p className="font-medium text-slate-900">{selectedPaciente.responsavel.nome}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Parentesco</p>
                      <p className="font-medium text-slate-900">{selectedPaciente.responsavel.parentesco}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">CPF</p>
                      <p className="font-medium text-slate-900">{selectedPaciente.responsavel.cpf}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Telefone</p>
                      <p className="font-medium text-slate-900">{selectedPaciente.responsavel.telefone}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Condições de Saúde */}
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Informações de Saúde</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-slate-600">Condições de Saúde</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.condicoes_saude || 'Nenhuma informada'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Alergias</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.alergias || 'Nenhuma informada'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Medicamentos Contínuos</p>
                    <p className="font-medium text-slate-900">{selectedPaciente.medicamentos_continuos || 'Nenhum informado'}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}