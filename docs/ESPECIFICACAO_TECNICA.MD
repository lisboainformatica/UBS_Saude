Sistema de Cadastro e Gestão de Pacientes - UBS
Especificação Técnica Completa
Versão: 1.0
Data: 22/12/2025
Autor: Vinicius Silva de Andrade

1. VISÃO GERAL DO SISTEMA
1.1 Objetivo
Sistema web de gestão integrada para Unidades Básicas de Saúde (UBS), contemplando cadastro de pacientes, prontuário eletrônico, agendamento de consultas, e gestão administrativa, em conformidade com as diretrizes do SUS e LGPD.

1.2 Escopo
Público-alvo: Profissionais de saúde (médicos, enfermeiros), recepcionistas, coordenadores e administradores de UBS
Ambiente: Web-based, multiusuário, responsivo
Conformidade: LGPD (Lei 13.709/2018), Cartão Nacional de Saúde (CNS), e-SUS APS
1.3 Características Principais
✅ Cadastro completo de pacientes com validação CNS/CPF
✅ Prontuário Eletrônico do Paciente (PEP)
✅ Agendamento e gestão de consultas
✅ Controle de acesso baseado em perfis (RBAC)
✅ Auditoria e logs de acesso (LGPD)
✅ Relatórios gerenciais e indicadores de saúde
✅ Backup automático e alta disponibilidade
2. ARQUITETURA DO SISTEMA
2.1 Arquitetura Geral
┌─────────────────────────────────────────────────────────────┐
│                     CAMADA DE APRESENTAÇÃO                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Next.js    │  │  React UI    │  │  Tailwind    │       │
│  │  (Frontend)  │  │  Components  │  │     CSS      │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                            ↓ HTTPS/JWT
┌─────────────────────────────────────────────────────────────┐
│                    CAMADA DE APLICAÇÃO                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  Supabase    │  │ Edge         │  │  Business    │       │
│  │  Auth        │  │ Functions    │  │  Logic       │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                            ↓ PostgreSQL Protocol
┌─────────────────────────────────────────────────────────────┐
│                      CAMADA DE DADOS                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  PostgreSQL  │  │  Row Level   │  │   Backup     │       │
│  │  (Supabase)  │  │  Security    │  │  Automático  │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
2.2 Stack Tecnológico
Frontend:

Next.js 14+ (React 18+)
TypeScript
Tailwind CSS + shadcn/ui
React Hook Form + Zod (validação)
TanStack Query (cache e estado)
Backend:

Supabase (BaaS)
PostgreSQL 15+
Row Level Security (RLS)
Edge Functions (Deno)
Realtime subscriptions
Storage para documentos
Autenticação e Segurança:

Supabase Auth (JWT)
Bcrypt para senhas
HTTPS obrigatório
Rate limiting
CORS configurado
Infraestrutura:

Hospedagem: Vercel (frontend) + Supabase (backend)
CDN: Vercel Edge Network
Backup: Supabase automated backups (PITR)
Monitoramento: Supabase Dashboard + Vercel Analytics
3. MODELO DE DADOS
3.1 Diagrama Entidade-Relacionamento

USUARIOS

LOGS_ACESSO

CONSULTAS

PACIENTES

PRONTUARIOS

AGENDAMENTOS

CONSENTIMENTOS

PRESCRICOES

EXAMES

VACINAS

3.2 Enumerações (ENUMs)
-- Perfis de usuário
CREATE TYPE perfil_usuario AS ENUM (
    'recepcao',
    'enfermeiro',
    'medico',
    'coordenador',
    'administrador'
);

-- Sexo
CREATE TYPE sexo_paciente AS ENUM (
    'masculino',
    'feminino',
    'outro',
    'nao_informado'
);

-- Tipo de atendimento
CREATE TYPE tipo_atendimento AS ENUM (
    'consulta_medica',
    'consulta_enfermagem',
    'procedimento',
    'vacinacao',
    'curativo',
    'acolhimento'
);

-- Status de consulta/agendamento
CREATE TYPE status_consulta AS ENUM (
    'agendada',
    'confirmada',
    'em_atendimento',
    'concluida',
    'cancelada',
    'faltou'
);

-- Tipo de consentimento LGPD
CREATE TYPE tipo_consentimento AS ENUM (
    'uso_dados_pessoais',
    'compartilhamento_dados',
    'pesquisa_cientifica',
    'comunicacao_eletronica'
);
4. REGRAS DE NEGÓCIO
4.1 Cadastro de Pacientes
RN001 - Validação de CPF

CPF deve ser válido (algoritmo de validação)
CPF deve ser único no sistema
Formato: apenas números, 11 dígitos
RN002 - Validação de CNS (Cartão Nacional de Saúde)

CNS deve seguir algoritmo de validação do Ministério da Saúde
CNS deve ser único no sistema
Formato: 15 dígitos numéricos
RN003 - Dados Obrigatórios

Nome completo (mínimo 3 palavras)
Data de nascimento
CPF ou CNS (pelo menos um)
Telefone de contato
Endereço completo
RN004 - Responsável Legal

Obrigatório para pacientes menores de 18 anos
Deve incluir: nome, CPF, parentesco, telefone
RN005 - Atualização Cadastral

Sistema deve alertar quando cadastro tiver mais de 12 meses sem atualização
Recepção deve confirmar dados a cada atendimento
4.2 Prontuário Eletrônico
RN006 - Registro de Atendimento

Apenas profissionais de saúde (médico, enfermeiro) podem criar prontuários
Data e hora do atendimento são obrigatórias
Profissional responsável é registrado automaticamente
RN007 - Imutabilidade de Registros

Prontuários não podem ser excluídos
Alterações geram novo registro versionado
Histórico completo deve ser mantido
RN008 - Assinatura Digital

Todo registro deve conter identificação do profissional
Registro profissional (CRM, COREN) deve ser validado
RN009 - Prescrições

Apenas médicos podem prescrever medicamentos controlados
Prescrição deve conter: medicamento, posologia, duração, orientações
Data de validade: 30 dias para receitas simples
4.3 Agendamento
RN010 - Disponibilidade de Agenda

Cada profissional tem agenda própria configurável
Horários: intervalos de 15, 20 ou 30 minutos
Limite de agendamentos simultâneos: 1 por horário
RN011 - Confirmação de Consulta

Sistema deve enviar lembrete 24h antes (se telefone cadastrado)
Paciente pode confirmar até 2h antes do horário
Após 3 faltas consecutivas, paciente entra em lista de atenção
RN012 - Cancelamento

Paciente pode cancelar até 4h antes
Cancelamento pelo profissional: notificar paciente imediatamente
Vaga liberada automaticamente para lista de espera
RN013 - Lista de Espera

Pacientes em lista de espera são notificados automaticamente
Prioridade: urgência > ordem cronológica
Prazo máximo na lista: 30 dias (após isso, reagendar)
4.4 Controle de Acesso (RBAC)
RN014 - Perfil: Recepção

Pode: cadastrar pacientes, agendar consultas, confirmar presença
Não pode: acessar prontuários, prescrever, visualizar dados clínicos
RN015 - Perfil: Enfermeiro

Pode: cadastrar pacientes, acessar prontuários, registrar atendimentos, aplicar vacinas
Não pode: prescrever medicamentos controlados
RN016 - Perfil: Médico

Pode: todas as ações clínicas, prescrever, solicitar exames, acessar prontuários
Não pode: gerenciar usuários do sistema
RN017 - Perfil: Coordenador

Pode: visualizar relatórios, acessar dados agregados, gerenciar agendas
Não pode: acessar prontuários individuais sem justificativa
RN018 - Perfil: Administrador

Pode: todas as ações administrativas, gerenciar usuários, configurar sistema
Acesso a prontuários requer justificativa registrada em log
4.5 LGPD e Segurança
RN019 - Consentimento do Paciente

Consentimento explícito para uso de dados pessoais
Consentimento específico para compartilhamento com outras unidades
Paciente pode revogar consentimento a qualquer momento
RN020 - Logs de Auditoria

Todo acesso a dados de paciente deve ser registrado
Log deve conter: usuário, data/hora, ação, IP, dados acessados
Logs são imutáveis e mantidos por 5 anos
RN021 - Anonimização para Relatórios

Relatórios gerenciais não devem expor dados pessoais
Dados agregados apenas (totais, médias, percentuais)
RN022 - Direitos do Titular

Paciente pode solicitar cópia de seus dados (portabilidade)
Paciente pode solicitar correção de dados incorretos
Exclusão de dados apenas após período legal (20 anos para prontuários)
RN023 - Segurança de Senha

Senha mínima: 8 caracteres, letra maiúscula, minúscula, número
Expiração: 90 dias
Bloqueio após 5 tentativas incorretas
RN024 - Sessão de Usuário

Timeout de inatividade: 15 minutos
Logout automático ao fechar navegador
Sessão única por usuário (não permite login simultâneo)
5. FLUXOS DE TELA
5.1 Fluxo de Login e Autenticação
[Tela de Login]
    ↓
[Validação de Credenciais]
    ↓
[Verificação de Perfil] → [Dashboard Específico]
    ↓
┌─────────────────────────────────────┐
│ Recepção → Dashboard Recepção       │
│ Enfermeiro → Dashboard Clínico      │
│ Médico → Dashboard Clínico          │
│ Coordenador → Dashboard Gerencial   │
│ Administrador → Dashboard Admin     │
└─────────────────────────────────────┘
5.2 Fluxo de Cadastro de Paciente
[Dashboard] → [Novo Paciente]
    ↓
[Formulário Dados Pessoais]
    ↓ (validação CPF/CNS)
[Formulário Endereço]
    ↓
[Formulário Contato]
    ↓
[Formulário Responsável] (se menor)
    ↓
[Formulário Condições de Saúde]
    ↓
[Termo de Consentimento LGPD]
    ↓
[Confirmação e Salvamento]
    ↓
[Impressão de Cartão de Identificação]
5.3 Fluxo de Atendimento Clínico
[Agenda do Dia] → [Selecionar Paciente]
    ↓
[Visualizar Histórico]
    ↓
[Iniciar Atendimento]
    ↓
[Registrar Anamnese]
    ↓
[Registrar Exame Físico]
    ↓
[Hipótese Diagnóstica]
    ↓
[Conduta] → [Prescrever] / [Solicitar Exames] / [Encaminhar]
    ↓
[Finalizar Atendimento]
    ↓
[Agendar Retorno] (opcional)
5.4 Fluxo de Agendamento
[Agenda] → [Selecionar Profissional]
    ↓
[Visualizar Disponibilidade]
    ↓
[Buscar Paciente]
    ↓
[Selecionar Data/Hora]
    ↓
[Informar Motivo]
    ↓
[Confirmar Agendamento]
    ↓
[Enviar Confirmação] (SMS/WhatsApp)
6. CASOS DE USO PRINCIPAIS
UC001 - Realizar Login
Ator: Todos os usuários
Pré-condição: Usuário possui credenciais válidas
Fluxo Principal:

Usuário acessa a tela de login
Usuário informa e-mail e senha
Sistema valida credenciais
Sistema verifica perfil do usuário
Sistema redireciona para dashboard apropriado
Sistema registra log de acesso
Fluxo Alternativo:

3a. Credenciais inválidas: exibir mensagem de erro
3b. Conta bloqueada: exibir mensagem e contato do administrador
UC002 - Cadastrar Novo Paciente
Ator: Recepcionista, Enfermeiro, Médico
Pré-condição: Usuário autenticado com permissão
Fluxo Principal:

Usuário acessa menu “Novo Paciente”
Sistema exibe formulário de cadastro
Usuário preenche dados pessoais
Sistema valida CPF/CNS
Usuário preenche endereço e contato
Usuário preenche dados de saúde
Sistema apresenta termo de consentimento LGPD
Paciente assina termo (digitalmente ou presencialmente)
Sistema salva cadastro
Sistema gera número de prontuário
Sistema registra log de criação
Fluxo Alternativo:

4a. CPF/CNS já cadastrado: exibir dados do paciente existente
8a. Paciente recusa consentimento: registrar recusa e limitações de uso
UC003 - Registrar Atendimento
Ator: Médico, Enfermeiro
Pré-condição: Paciente cadastrado, consulta agendada
Fluxo Principal:

Profissional acessa agenda do dia
Profissional seleciona paciente
Sistema exibe histórico de atendimentos
Profissional inicia novo atendimento
Profissional registra anamnese
Profissional registra exame físico
Profissional registra hipótese diagnóstica
Profissional registra conduta
Profissional prescreve medicamentos (se aplicável)
Profissional solicita exames (se aplicável)
Sistema salva prontuário
Sistema registra log de acesso aos dados do paciente
UC004 - Agendar Consulta
Ator: Recepcionista
Pré-condição: Paciente cadastrado, profissional com agenda disponível
Fluxo Principal:

Recepcionista acessa módulo de agendamento
Recepcionista busca paciente por CPF/nome
Sistema exibe dados do paciente
Recepcionista seleciona profissional
Sistema exibe agenda com horários disponíveis
Recepcionista seleciona data e hora
Recepcionista informa motivo da consulta
Sistema confirma agendamento
Sistema envia confirmação para paciente (SMS/WhatsApp)
Sistema registra log
Fluxo Alternativo:

5a. Nenhum horário disponível: adicionar paciente à lista de espera
UC005 - Gerar Relatório Gerencial
Ator: Coordenador, Administrador
Pré-condição: Usuário autenticado com permissão

Fluxo Principal:

Usuário acessa módulo de relatórios
Usuário seleciona tipo de relatório
Usuário define período (data início/fim)
Usuário define filtros (profissional, tipo de atendimento, etc.)
Sistema processa dados
Sistema exibe relatório com dados anonimizados
Usuário pode exportar em PDF/Excel
Sistema registra log de geração de relatório

7. REQUISITOS DE SEGURANÇA E LGPD

7.1 Segurança da Informação
SEG001 - Criptografia

Dados em trânsito: TLS 1.3
Dados em repouso: AES-256
Senhas: bcrypt (cost factor 12)
SEG002 - Autenticação

JWT com expiração de 1 hora
Refresh token com expiração de 7 dias
MFA opcional para administradores
SEG003 - Autorização

Row Level Security (RLS) no PostgreSQL
Políticas por perfil de usuário
Validação de permissões em todas as requisições
SEG004 - Proteção contra Ataques

Rate limiting: 100 requisições/minuto por IP
CSRF protection
SQL injection prevention (prepared statements)
XSS protection (sanitização de inputs)
SEG005 - Backup e Recuperação

Backup automático diário
Point-in-time recovery (PITR)
Retenção: 30 dias
Teste de restauração mensal

7.2 Conformidade LGPD
LGPD001 - Base Legal

Consentimento explícito do titular
Execução de contrato (atendimento de saúde)
Exercício regular de direitos
Proteção da vida
LGPD002 - Princípios

Finalidade: uso apenas para atendimento de saúde
Adequação: compatível com finalidades informadas
Necessidade: coleta limitada ao mínimo necessário
Transparência: informações claras e acessíveis
Segurança: medidas técnicas e administrativas
Prevenção: ações para evitar danos
Não discriminação: vedação de finalidades discriminatórias
LGPD003 - Direitos do Titular

Confirmação de tratamento de dados
Acesso aos dados
Correção de dados incompletos/incorretos
Anonimização, bloqueio ou eliminação
Portabilidade dos dados
Informação sobre compartilhamento
Revogação do consentimento
LGPD004 - Registro de Atividades

Logs de acesso a dados pessoais
Logs de alterações em dados
Logs de compartilhamento de dados
Retenção de logs: 5 anos
LGPD005 - Incidentes de Segurança

Detecção e resposta em até 24h
Notificação à ANPD em até 72h
Comunicação aos titulares afetados
Relatório de incidente e medidas corretivas
LGPD006 - Encarregado de Dados (DPO)

Designação de responsável
Canal de comunicação com titulares
Ponto de contato com ANPD
Treinamento periódico da equipe

8. REQUISITOS NÃO FUNCIONAIS

8.1 Performance
RNF001 - Tempo de Resposta

Telas de consulta: < 2 segundos
Salvamento de dados: < 3 segundos
Geração de relatórios: < 10 segundos
Login: < 1 segundo
RNF002 - Escalabilidade

Suportar 100 usuários simultâneos
Suportar 10.000 pacientes cadastrados
Suportar 1.000 atendimentos/dia
RNF003 - Disponibilidade

Uptime: 99.5% (exceto manutenções programadas)
Manutenção programada: janela de 2h, madrugada
Recuperação de falhas: < 1 hora
8.2 Usabilidade
RNF004 - Interface

Design responsivo (desktop, tablet)
Compatibilidade: Chrome, Firefox, Edge (últimas 2 versões)
Acessibilidade: WCAG 2.1 nível AA
Idioma: Português (Brasil)
RNF005 - Facilidade de Uso

Treinamento: máximo 4 horas para usuários básicos
Ajuda contextual em todas as telas
Mensagens de erro claras e orientativas
8.3 Manutenibilidade
RNF006 - Código

Cobertura de testes: > 80%
Documentação de código (JSDoc/TSDoc)
Padrões de código (ESLint, Prettier)
Versionamento: Git (conventional commits)
RNF007 - Monitoramento

Logs centralizados
Alertas de erro em tempo real
Métricas de uso e performance
Dashboard de saúde do sistema

9. ROADMAP DE DESENVOLVIMENTO
Fase 1 - MVP (8 semanas)
Semana 1-2: Fundação

Configuração de ambiente (Supabase, Vercel)
Estrutura do projeto Next.js
Sistema de autenticação básico
Modelo de dados inicial
Semana 3-4: Cadastro e Gestão

Módulo de cadastro de pacientes
Validação de CPF/CNS
CRUD de usuários
Controle de perfis (RBAC)
Semana 5-6: Prontuário e Atendimento

Módulo de prontuário eletrônico
Registro de consultas
Prescrições básicas
Histórico de atendimentos
Semana 7-8: Agendamento e Finalização

Módulo de agendamento
Agenda por profissional
Confirmação de consultas
Testes e ajustes finais
Fase 2 - Expansão (6 semanas)
Semana 9-10: Relatórios

Dashboard gerencial
Relatórios de atendimento
Indicadores de saúde
Exportação de dados
Semana 11-12: LGPD e Auditoria

Sistema de logs completo
Consentimentos LGPD
Auditoria de acessos
Relatórios de conformidade
Semana 13-14: Funcionalidades Avançadas

Lista de espera
Solicitação e resultado de exames
Controle de vacinação
Notificações (SMS/e-mail)
Fase 3 - Otimização (4 semanas)
Semana 15-16: Performance e Segurança

Otimização de queries
Cache e CDN
Testes de carga
Auditoria de segurança
Semana 17-18: Treinamento e Deploy

Documentação de usuário
Vídeos de treinamento
Deploy em produção
Suporte pós-lançamento
Fase 4 - Evolução Contínua (ongoing)
Integração com e-SUS APS
Telemedicina básica
App mobile (React Native)
BI e analytics avançado
Integração com laboratórios
10. ESTIMATIVA DE CUSTOS

10.1 Infraestrutura (mensal)
Item	Descrição	Custo Estimado
Supabase Pro	Banco de dados, auth, storage	$25/mês
Vercel Pro	Hospedagem frontend	$20/mês
Domínio	.com.br	$40/ano
SSL	Incluído (Let’s Encrypt)	$0
Total Mensal		~$45/mês

10.2 Desenvolvimento (one-time)
Fase	Duração	Custo Estimado*
Fase 1 - MVP	8 semanas	$24.000
Fase 2 - Expansão	6 semanas	$18.000
Fase 3 - Otimização	4 semanas	$12.000
Total	18 semanas	$54.000
*Baseado em 1 desenvolvedor full-stack sênior ($3.000/semana)

10.3 Manutenção (mensal)
Item	Descrição	Custo Estimado
Suporte técnico	20h/mês	$2.000
Atualizações	Correções e melhorias	$1.500
Monitoramento	Infraestrutura	Incluído
Total Mensal		$3.500/mês

11. RISCOS E MITIGAÇÕES
R001 - Perda de Dados
Impacto: Crítico
Probabilidade: Baixa
Mitigação:

Backup automático diário
Replicação de dados
Testes de restauração mensais
PITR habilitado
R002 - Vazamento de Dados (LGPD)
Impacto: Crítico
Probabilidade: Média
Mitigação:

Criptografia end-to-end
RLS no banco de dados
Auditoria de acessos
Treinamento de equipe
Plano de resposta a incidentes
R003 - Indisponibilidade do Sistema
Impacto: Alto
Probabilidade: Baixa
Mitigação:

Infraestrutura redundante
Monitoramento 24/7
Plano de contingência
SLA com fornecedores
R004 - Resistência dos Usuários
Impacto: Médio
Probabilidade: Média
Mitigação:

Treinamento adequado
Interface intuitiva
Suporte dedicado
Feedback contínuo
R005 - Integração com Sistemas Legados
Impacto: Médio
Probabilidade: Alta
Mitigação:

APIs bem documentadas
Importação de dados assistida
Período de transição
Suporte especializado
12. CRITÉRIOS DE ACEITAÇÃO
12.1 Funcionalidades
✅ Cadastro completo de pacientes com validação
✅ Prontuário eletrônico funcional
✅ Agendamento de consultas operacional
✅ Controle de acesso por perfil
✅ Relatórios gerenciais básicos
✅ Logs de auditoria LGPD

12.2 Performance
✅ Tempo de resposta < 2s para 95% das requisições
✅ Suporta 50 usuários simultâneos sem degradação
✅ Uptime > 99% no primeiro mês

12.3 Segurança
✅ Autenticação JWT implementada
✅ RLS configurado em todas as tabelas
✅ Criptografia TLS 1.3
✅ Backup automático funcionando

12.4 Usabilidade
✅ Interface responsiva (desktop e tablet)
✅ Compatível com navegadores principais
✅ Acessibilidade WCAG 2.1 AA
✅ Documentação de usuário completa

13. GLOSSÁRIO
CNS - Cartão Nacional de Saúde: identificador único do cidadão no SUS
e-SUS APS - Sistema de informação da Atenção Primária à Saúde
LGPD - Lei Geral de Proteção de Dados (Lei 13.709/2018)
PEP - Prontuário Eletrônico do Paciente
PITR - Point-in-Time Recovery: recuperação de dados em momento específico
RBAC - Role-Based Access Control: controle de acesso baseado em perfis
RLS - Row Level Security: segurança em nível de linha no banco de dados
SUS - Sistema Único de Saúde
UBS - Unidade Básica de Saúde
WCAG - Web Content Accessibility Guidelines: diretrizes de acessibilidade web

14. REFERÊNCIAS
Lei nº 13.709/2018 (LGPD)
Portaria nº 2.073/2011 (Regulamenta o uso de padrões de interoperabilidade)
Resolução CFM nº 1.821/2007 (Prontuário Eletrônico)
Manual e-SUS APS (Ministério da Saúde)
Cartilha de Segurança para Internet (CERT.br)
OWASP Top 10 (Segurança em Aplicações Web)
Documento elaborado por: VINICIUS SILVA DE ANDRADE
Última atualização: 22/12/2025
Versão: 1.0