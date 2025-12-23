// Validações de CPF e CNS

export function validarCPF(cpf: string): boolean {
  cpf = cpf.replace(/[^\d]/g, '');
  
  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;
  
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf.charAt(i)) * (10 - i);
  }
  let resto = 11 - (soma % 11);
  const digito1 = resto >= 10 ? 0 : resto;
  
  if (digito1 !== parseInt(cpf.charAt(9))) return false;
  
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf.charAt(i)) * (11 - i);
  }
  resto = 11 - (soma % 11);
  const digito2 = resto >= 10 ? 0 : resto;
  
  return digito2 === parseInt(cpf.charAt(10));
}

export function validarCNS(cns: string): boolean {
  cns = cns.replace(/[^\d]/g, '');
  
  if (cns.length !== 15) return false;
  
  const primeiroDigito = parseInt(cns.charAt(0));
  
  if (primeiroDigito === 1 || primeiroDigito === 2) {
    let soma = 0;
    for (let i = 0; i < 15; i++) {
      soma += parseInt(cns.charAt(i)) * (15 - i);
    }
    return soma % 11 === 0;
  }
  
  if (primeiroDigito === 7 || primeiroDigito === 8 || primeiroDigito === 9) {
    let soma = 0;
    for (let i = 0; i < 15; i++) {
      soma += parseInt(cns.charAt(i)) * (15 - i);
    }
    return soma % 11 === 0;
  }
  
  return false;
}

export function formatarCPF(cpf: string): string {
  cpf = cpf.replace(/[^\d]/g, '');
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

export function formatarCNS(cns: string): string {
  cns = cns.replace(/[^\d]/g, '');
  return cns.replace(/(\d{3})(\d{4})(\d{4})(\d{4})/, '$1 $2 $3 $4');
}

export function formatarTelefone(telefone: string): string {
  telefone = telefone.replace(/[^\d]/g, '');
  if (telefone.length === 11) {
    return telefone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  }
  return telefone.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
}

export function formatarCEP(cep: string): string {
  cep = cep.replace(/[^\d]/g, '');
  return cep.replace(/(\d{5})(\d{3})/, '$1-$2');
}