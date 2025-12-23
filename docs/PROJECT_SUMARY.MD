Project Summary
The project is a comprehensive Patient Management System for Basic Health Units (UBS) in Brazil, developed using React, TypeScript, Tailwind CSS, and shadcn/ui. It aims to streamline patient registration, appointment scheduling, and management of medical records while ensuring compliance with data protection regulations (LGPD).

Project Module Description
The system includes the following functional modules:

Authentication System: User login with role-based access control (RBAC).
Interactive Dashboard: Displays real-time indicators and patient appointments.
Patient Module: Comprehensive patient list with search and detail views.
Appointment Module: Manages daily schedules and appointment statuses.
Medical Records Module: Records patient visits and maintains clinical history.
Reports Module: Generates management reports and statistics.
Directory Tree
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   └── layout/          # Layout components (Sidebar, Header)
├── pages/               # Application pages
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Pacientes.tsx
│   ├── Agendamentos.tsx
│   ├── Prontuarios.tsx
│   └── Relatorios.tsx
├── lib/
│   ├── supabase.ts      # Supabase client
│   ├── validations.ts    # Validations (CPF, CNS)
│   ├── mock-data.ts     # Mock demonstration data
│   └── utils.ts         # Utility functions
├── hooks/
│   └── useAuth.ts       # Authentication hook
└── types/
    └── database.types.ts # TypeScript types
File Description Inventory
src/components/: Contains UI and layout components.
src/pages/: Contains the main application pages.
src/lib/: Contains utility files, including the Supabase client and data validation.
src/hooks/: Contains custom hooks for authentication.
src/types/: Contains TypeScript type definitions.
Technology Stack
Frontend: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, TanStack Query, date-fns, Zod, React Hook Form.
Backend: Supabase, PostgreSQL, Row Level Security (RLS).
Usage
Prerequisites
Node.js 18+
pnpm (recommended) or npm
Steps
Clone the repository:
git clone
cd shadcn-ui
Install dependencies:
pnpm install
(Optional) Configure environment variables:
cp .env.example .env
Edit the .env file with your Supabase credentials:
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
Start the development server:
pnpm run dev
Demonstration Credentials
Medical Profile: Email: dr.silva@ubs.com.br, Password: demo123
Nurse Profile: Email: enf.maria@ubs.com.br, Password: demo123
Reception Profile: Email: recepcao@ubs.com.br, Password: demo123