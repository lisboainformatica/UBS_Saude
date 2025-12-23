import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { initializeMockData } from '@/lib/mock-data';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  // Initialize mock data on component mount
  useState(() => {
    initializeMockData();
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const result = await login(email, senha);
    
    if (result.success) {
      toast.success('Login realizado com sucesso!');
      navigate('/dashboard');
    } else {
      toast.error(result.error || 'Erro ao fazer login');
    }
    
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-50 to-blue-50 p-4">
      <div className="w-full max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left side - Branding */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-3">
              <img src="/assets/ubs-logo_variant_1.png" alt="UBS Logo" className="h-16 w-16" />
              <div>
                <h1 className="text-4xl font-bold text-slate-900">UBS Digital</h1>
                <p className="text-lg text-slate-600">Sistema de Gestão de Pacientes</p>
              </div>
            </div>
            
            <img 
              src="/assets/medical-dashboard-hero.jpg" 
              alt="Medical Dashboard" 
              className="rounded-2xl shadow-2xl"
            />
            
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-slate-900">
                Gestão Completa para Unidades Básicas de Saúde
              </h2>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-700">✓</span>
                  Cadastro completo de pacientes
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-700">✓</span>
                  Prontuário eletrônico seguro
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-700">✓</span>
                  Agendamento inteligente
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-700">✓</span>
                  Conformidade com LGPD
                </li>
              </ul>
            </div>
          </div>

          {/* Right side - Login form */}
          <div className="flex items-center justify-center">
            <Card className="w-full max-w-md">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold">Bem-vindo</CardTitle>
                <CardDescription>
                  Entre com suas credenciais para acessar o sistema
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu.email@ubs.com.br"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="senha">Senha</Label>
                    <Input
                      id="senha"
                      type="password"
                      placeholder="••••••••"
                      value={senha}
                      onChange={(e) => setSenha(e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Entrando...' : 'Entrar'}
                  </Button>
                </form>

                <div className="mt-6 rounded-lg bg-sky-50 p-4">
                  <p className="text-sm font-medium text-sky-900 mb-2">Credenciais de demonstração:</p>
                  <div className="space-y-1 text-xs text-sky-700">
                    <p><strong>Médico:</strong> dr.silva@ubs.com.br / demo123</p>
                    <p><strong>Enfermeiro:</strong> enf.maria@ubs.com.br / demo123</p>
                    <p><strong>Recepção:</strong> recepcao@ubs.com.br / demo123</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}