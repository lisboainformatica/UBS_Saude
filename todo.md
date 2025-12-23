Sistema de Gestão de Pacientes UBS - Plano de Desenvolvimento
Design Guidelines
Design References
Inspiração Principal: Sistemas de saúde modernos (Epic MyChart, Cerner)
Estilo: Clean Medical Interface + Professional Dashboard
Foco: Usabilidade, clareza de informação, acessibilidade
Color Palette
Primary: #0EA5E9 (Sky Blue - confiança, saúde)
Secondary: #1E293B (Slate Dark - profissional)
Success: #10B981 (Green - confirmações, saúde)
Warning: #F59E0B (Amber - alertas)
Danger: #EF4444 (Red - urgências, erros)
Background: #F8FAFC (Light Gray - clean)
Text: #0F172A (Slate 900), #64748B (Slate 500 - secondary)
Typography
Heading1: Inter font-weight 700 (32px)
Heading2: Inter font-weight 600 (24px)
Heading3: Inter font-weight 600 (18px)
Body/Normal: Inter font-weight 400 (14px)
Body/Emphasis: Inter font-weight 600 (14px)
Caption: Inter font-weight 400 (12px)
Key Component Styles
Cards: White background, subtle shadow, 8px rounded, border slate-200
Buttons: Primary (sky-500), Secondary (slate-200), rounded-md, hover effects
Forms: Clean inputs, clear labels, inline validation, focus: sky-500 ring
Tables: Striped rows, hover highlight, sticky headers
Badges: Status indicators (ativo/inativo, agendada/concluída)
Layout & Spacing
Sidebar: 256px fixed, collapsible em mobile
Content area: max-width 1400px, padding 24px
Card spacing: 16px gaps
Form spacing: 16px between fields
Images to Generate
medical-dashboard-hero.jpg - Dashboard médico moderno, clean interface (Style: photorealistic, professional medical setting)
patient-care-icon.png - Ícone representando cuidado ao paciente (Style: minimalist, medical icon)
health-records-illustration.svg - Ilustração de prontuário eletrônico (Style: flat illustration, healthcare theme)
appointment-calendar-icon.png - Ícone de calendário médico (Style: minimalist icon, healthcare)
medical-team-photo.jpg - Equipe médica colaborando (Style: photorealistic, diverse healthcare team)
ubs-logo.png - Logo para UBS (Style: professional medical logo, clean design)
Estrutura do Banco de Dados
Tabelas a Criar (Supabase)
app_15637_usuarios - Usuários do sistema (médicos, enfermeiros, recepção)
app_15637_pacientes - Cadastro de pacientes
app_15637_prontuarios - Registros de atendimento
app_15637_consultas - Consultas realizadas
app_15637_agendamentos - Agendamentos de consultas
app_15637_prescricoes - Prescrições médicas
app_15637_exames - Solicitações e resultados de exames
app_15637_vacinas - Registro de vacinação
app_15637_consentimentos - Consentimentos LGPD
app_15637_logs_acesso - Logs de auditoria
Edge Functions a Criar
app_15637_validate_cpf - Validação de CPF
app_15637_validate_cns - Validação de CNS (Cartão Nacional de Saúde)
app_15637_audit_log - Registro de logs de auditoria
app_15637_generate_report - Geração de relatórios
Tarefas de Desenvolvimento
1. Setup Inicial e Configuração ✅
Inicializar template shadcn-ui
Instalar dependências
Configurar Supabase client
2. Gerar Imagens
Criar todas as 6 imagens usando ImageCreator.generate_image
3. Configuração do Banco de Dados
Criar todas as tabelas com RLS
Criar índices para performance
Configurar políticas de segurança
4. Edge Functions
Implementar funções de validação (CPF, CNS)
Implementar função de auditoria
Implementar função de relatórios
5. Sistema de Autenticação
Tela de login
Integração com Supabase Auth
Controle de sessão
Redirecionamento por perfil
6. Layout Base
Sidebar com navegação
Header com informações do usuário
Footer
Layout responsivo
7. Dashboard por Perfil
Dashboard Recepção (agendamentos do dia, pacientes)
Dashboard Clínico (agenda, atendimentos pendentes)
Dashboard Gerencial (indicadores, relatórios)
Dashboard Admin (gestão de usuários)
8. Módulo de Pacientes
Lista de pacientes (busca, filtros, paginação)
Formulário de cadastro (multi-step)
Validação de CPF/CNS
Visualização de dados do paciente
Edição de cadastro
Histórico de atendimentos
9. Módulo de Prontuário Eletrônico
Visualização de prontuário
Registro de atendimento (anamnese, exame físico, diagnóstico)
Histórico de evoluções
Anexos e documentos
Impressão de prontuário
10. Módulo de Prescrições
Formulário de prescrição
Lista de medicamentos
Posologia e orientações
Impressão de receita
Histórico de prescrições
11. Módulo de Exames
Solicitação de exames
Upload de resultados
Visualização de resultados
Histórico de exames
12. Módulo de Vacinação
Registro de vacina aplicada
Cartão de vacinação
Histórico de vacinas
Alertas de vacinas pendentes
13. Módulo de Agendamento
Calendário por profissional
Criação de agendamento
Confirmação de consulta
Cancelamento
Lista de espera
Notificações
14. Módulo de Relatórios
Relatório de atendimentos
Relatório de produção por profissional
Relatório de faltas
Relatório de pacientes ativos
Exportação (PDF, Excel)
15. Módulo de Gestão de Usuários
Lista de usuários
Cadastro de usuário
Edição de perfil
Ativação/desativação
Controle de permissões
16. Módulo LGPD
Termos de consentimento
Registro de consentimentos
Logs de acesso
Relatório de auditoria
Portal do titular (acesso aos próprios dados)
17. Componentes Compartilhados
Formulário de busca de paciente
Seletor de data/hora
Tabela de dados com paginação
Modal de confirmação
Toast notifications
Loading states
18. Testes e Validações
Validação de formulários (Zod)
Testes de integração
Testes de permissões
Validação de LGPD
19. Otimização
Lazy loading de componentes
Cache de dados
Otimização de queries
Compressão de imagens
20. Documentação
README com instruções
Documentação de API
Manual do usuário
Guia de deployment
Priorização (MVP)
Fase 1 - Essencial (Implementar primeiro)
Autenticação e controle de acesso
Cadastro de pacientes
Prontuário eletrônico básico
Agendamento simples
Dashboard básico
Fase 2 - Importante
Prescrições
Relatórios básicos
Gestão de usuários
Logs LGPD
Fase 3 - Complementar
Exames
Vacinação
Lista de espera
Notificações
Relatórios avançados
Dependências Adicionais Necessárias
pnpm add @supabase/supabase-js
pnpm add @tanstack/react-query
pnpm add react-hook-form
pnpm add zod
pnpm add date-fns
pnpm add recharts
pnpm add jspdf
pnpm add xlsx
Estrutura de Arquivos Planejada
src/
├── components/
│   ├── ui/ (shadcn components)
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── pacientes/
│   │   ├── PacienteForm.tsx
│   │   ├── PacienteList.tsx
│   │   └── PacienteCard.tsx
│   ├── prontuario/
│   │   ├── ProntuarioView.tsx
│   │   ├── AtendimentoForm.tsx
│   │   └── HistoricoList.tsx
│   ├── agendamento/
│   │   ├── Calendar.tsx
│   │   ├── AgendamentoForm.tsx
│   │   └── AgendamentoList.tsx
│   └── shared/
│       ├── SearchPatient.tsx
│       ├── DataTable.tsx
│       └── ConfirmDialog.tsx
├── pages/
│   ├── Index.tsx (Login)
│   ├── Dashboard.tsx
│   ├── Pacientes.tsx
│   ├── Prontuario.tsx
│   ├── Agendamentos.tsx
│   ├── Relatorios.tsx
│   └── Usuarios.tsx
├── lib/
│   ├── supabase.ts
│   ├── validations.ts
│   └── utils.ts
├── hooks/
│   ├── useAuth.ts
│   ├── usePacientes.ts
│   └── useAgendamentos.ts
├── types/
│   ├── database.types.ts
│   ├── paciente.types.ts
│   └── usuario.types.ts
└── constants/
    ├── perfis.ts
    └── status.ts
Notas Importantes
LGPD: Todos os acessos a dados de pacientes devem ser logados
Validação: CPF e CNS devem ser validados antes de salvar
Segurança: RLS deve estar habilitado em todas as tabelas
Performance: Usar paginação em todas as listas
Acessibilidade: Seguir WCAG 2.1 AA
Responsividade: Suportar desktop (1920x1080) e tablet (768x1024)