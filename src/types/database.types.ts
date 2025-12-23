export type PerfilUsuario = 'recepcao' | 'enfermeiro' | 'medico' | 'coordenador' | 'administrador';
export type SexoPaciente = 'masculino' | 'feminino' | 'outro' | 'nao_informado';
export type TipoAtendimento = 'consulta_medica' | 'consulta_enfermagem' | 'procedimento' | 'vacinacao' | 'curativo' | 'acolhimento';
export type StatusConsulta = 'agendada' | 'confirmada' | 'em_atendimento' | 'concluida' | 'cancelada' | 'faltou';

export interface Usuario {
  id: string;
  email: string;
  nome_completo: string;
  cpf: string;
  perfil: PerfilUsuario;
  registro_profissional?: string;
  ativo: boolean;
  created_at: string;
  updated_at: string;
}

export interface Paciente {
  id: string;
  nome_completo: string;
  cpf: string;
  rg?: string;
  cns?: string;
  data_nascimento: string;
  sexo: SexoPaciente;
  telefone: string;
  email?: string;
  endereco: {
    cep: string;
    logradouro: string;
    numero: string;
    complemento?: string;
    bairro: string;
    cidade: string;
    estado: string;
  };
  responsavel?: {
    nome: string;
    cpf: string;
    parentesco: string;
    telefone: string;
  };
  condicoes_saude?: string;
  alergias?: string;
  medicamentos_continuos?: string;
  ativo: boolean;
  created_at: string;
  updated_at: string;
}

export interface Prontuario {
  id: string;
  paciente_id: string;
  profissional_id: string;
  data_atendimento: string;
  tipo_atendimento: TipoAtendimento;
  anamnese?: string;
  exame_fisico?: string;
  hipotese_diagnostica?: string;
  conduta?: string;
  observacoes?: string;
  created_at: string;
}

export interface Consulta {
  id: string;
  paciente_id: string;
  profissional_id: string;
  data_hora: string;
  tipo_consulta: TipoAtendimento;
  status: StatusConsulta;
  motivo?: string;
  evolucao?: string;
  created_at: string;
  updated_at: string;
}

export interface Agendamento {
  id: string;
  paciente_id: string;
  profissional_id: string;
  data_agendamento: string;
  hora_inicio: string;
  hora_fim: string;
  status: StatusConsulta;
  observacoes?: string;
  criado_por: string;
  created_at: string;
  updated_at: string;
}

export interface Prescricao {
  id: string;
  prontuario_id: string;
  medicamento: string;
  posologia: string;
  duracao: string;
  orientacoes?: string;
  created_at: string;
}

export interface Exame {
  id: string;
  prontuario_id: string;
  tipo_exame: string;
  solicitacao: string;
  resultado?: string;
  data_solicitacao: string;
  data_resultado?: string;
  arquivo_url?: string;
  created_at: string;
}

export interface Vacina {
  id: string;
  paciente_id: string;
  nome_vacina: string;
  lote: string;
  data_aplicacao: string;
  aplicado_por: string;
  observacoes?: string;
  created_at: string;
}