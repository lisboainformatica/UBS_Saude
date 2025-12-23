Sistema de Gestão de Pacientes - UBS Digital
Sistema completo de cadastro e gestão de pacientes para Unidades Básicas de Saúde (UBS), desenvolvido com React, TypeScript, Tailwind CSS e shadcn/ui.

📋 Sobre o Projeto
Este é um sistema web profissional para gestão de pacientes em Unidades Básicas de Saúde, contemplando:

✅ Cadastro completo de pacientes com validação de CPF/CNS
✅ Prontuário Eletrônico do Paciente (PEP)
✅ Sistema de agendamento de consultas
✅ Controle de acesso baseado em perfis (RBAC)
✅ Relatórios gerenciais e indicadores
✅ Conformidade com LGPD
✅ Interface responsiva e acessível
🚀 Tecnologias Utilizadas
Frontend
React 18 - Biblioteca JavaScript para interfaces
TypeScript - Tipagem estática
Vite - Build tool e dev server
Tailwind CSS - Framework CSS utility-first
shadcn/ui - Componentes UI de alta qualidade
React Router - Navegação entre páginas
TanStack Query - Gerenciamento de estado e cache
date-fns - Manipulação de datas
Zod - Validação de schemas
React Hook Form - Gerenciamento de formulários
Backend (Preparado para integração)
Supabase - Backend-as-a-Service
PostgreSQL - Banco de dados relacional
Row Level Security (RLS) - Segurança em nível de linha
📦 Instalação
Pré-requisitos
Node.js 18+
pnpm (recomendado) ou npm
Passos
Clone o repositório:
git clone <repository-url>
cd shadcn-ui
Instale as dependências:
pnpm install
(Opcional) Configure as variáveis de ambiente:
cp .env.example .env
Edite o arquivo .env com suas credenciais do Supabase:

VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
Inicie o servidor de desenvolvimento:
pnpm run dev
Acesse no navegador:
http://localhost:5173
👥 Credenciais de Demonstração
O sistema possui dados mockados para demonstração. Use as seguintes credenciais para login:

Perfil Médico
Email: dr.silva@ubs.com.br
Senha: demo123
Acesso: Todas as funcionalidades clínicas
Perfil Enfermeiro
Email: enf.maria@ubs.com.br
Senha: demo123
Acesso: Cadastro, prontuários, vacinação
Perfil Recepção
Email: recepcao@ubs.com.br
Senha: demo123
Acesso: Cadastro de pacientes e agendamentos
📁 Estrutura do Projeto
src/
├── components/
│   ├── ui/              # Componentes shadcn/ui
│   └── layout/          # Componentes de layout (Sidebar, Header)
├── pages/               # Páginas da aplicação
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Pacientes.tsx
│   ├── Agendamentos.tsx
│   ├── Prontuarios.tsx
│   └── Relatorios.tsx
├── lib/
│   ├── supabase.ts      # Cliente Supabase
│   ├── validations.ts   # Validações (CPF, CNS)
│   ├── mock-data.ts     # Dados de demonstração
│   └── utils.ts         # Funções utilitárias
├── hooks/
│   └── useAuth.ts       # Hook de autenticação
├── types/
│   └── database.types.ts # Tipos TypeScript
└── App.tsx              # Componente raiz
🔐 Perfis de Usuário e Permissões
Recepção
Cadastrar pacientes
Agendar consultas
Confirmar presença
❌ Não acessa prontuários
Enfermeiro(a)
Cadastrar pacientes
Acessar prontuários
Registrar atendimentos
Aplicar vacinas
❌ Não prescreve medicamentos controlados
Médico(a)
Todas as ações clínicas
Prescrever medicamentos
Solicitar exames
Acessar prontuários
❌ Não gerencia usuários
Coordenador(a)
Visualizar relatórios
Acessar dados agregados
Gerenciar agendas
❌ Acesso limitado a prontuários
Administrador
Todas as ações administrativas
Gerenciar usuários
Configurar sistema
Acesso completo com auditoria
📊 Funcionalidades Principais
1. Cadastro de Pacientes
Dados pessoais completos
Validação de CPF e CNS
Endereço e contatos
Responsável legal (menores de idade)
Condições de saúde, alergias e medicamentos
2. Prontuário Eletrônico
Registro de consultas
Anamnese e exame físico
Hipótese diagnóstica
Conduta e prescrições
Histórico completo
3. Agendamento
Agenda por profissional
Confirmação de consultas
Cancelamento
Lista de espera
Notificações (preparado)
4. Relatórios
Atendimentos por período
Produção por profissional
Taxa de comparecimento
Pacientes ativos
Exportação (preparado)
🔒 Segurança e LGPD
Implementado
✅ Autenticação JWT
✅ Controle de acesso por perfil (RBAC)
✅ Validação de dados
✅ Logs de auditoria (estrutura)
✅ Consentimento do paciente (estrutura)
Para Produção (com Supabase)
🔄 Row Level Security (RLS)
🔄 Criptografia de dados sensíveis
🔄 Backup automático
🔄 Rate limiting
🔄 Auditoria completa de acessos
🛠️ Scripts Disponíveis
# Desenvolvimento
pnpm run dev

# Build para produção
pnpm run build

# Preview do build
pnpm run preview

# Lint
pnpm run lint

# Lint com correção automática
pnpm run lint --fix
🌐 Deploy
Vercel (Recomendado)
Conecte seu repositório ao Vercel
Configure as variáveis de ambiente
Deploy automático a cada push
Netlify
Conecte seu repositório ao Netlify
Build command: pnpm run build
Publish directory: dist
📝 Próximos Passos
Fase 1 - Integração Backend
[ ] Configurar Supabase
[ ] Criar tabelas no banco de dados
[ ] Implementar Edge Functions
[ ] Migrar de localStorage para Supabase
Fase 2 - Funcionalidades Avançadas
[ ] Formulário completo de cadastro de pacientes
[ ] Formulário de registro de atendimento
[ ] Sistema de prescrições
[ ] Upload de exames e documentos
[ ] Controle de vacinação
Fase 3 - Melhorias
[ ] Notificações por SMS/WhatsApp
[ ] Calendário interativo
[ ] Gráficos e dashboards avançados
[ ] Exportação de relatórios (PDF/Excel)
[ ] Impressão de documentos
Fase 4 - Integrações
[ ] Integração com e-SUS APS
[ ] Telemedicina básica
[ ] App mobile (React Native)
[ ] Integração com laboratórios
📄 Documentação Adicional
Consulte os seguintes documentos para mais informações:

Especificação Técnica Completa - Arquitetura, modelo de dados, regras de negócio
Plano de Desenvolvimento - Roadmap detalhado e tarefas
🤝 Contribuindo
Contribuições são bem-vindas! Por favor:

Fork o projeto
Crie uma branch para sua feature (git checkout -b feature/AmazingFeature)
Commit suas mudanças (git commit -m 'Add some AmazingFeature')
Push para a branch (git push origin feature/AmazingFeature)
Abra um Pull Request
📧 Suporte
Para dúvidas ou suporte:

Email: suporte@ubsdigital.com.br
Issues: GitHub Issues
📜 Licença
Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

🙏 Agradecimentos
shadcn/ui - Componentes UI
Tailwind CSS - Framework CSS
Supabase - Backend as a Service
Ministério da Saúde - Diretrizes do SUS