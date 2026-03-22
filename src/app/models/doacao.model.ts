export type TipoDoacao = 'roupa' | 'alimento' | 'brinquedo' | 'movel' | 'outro';

export interface Doacao {
  id: string;
  tipo: TipoDoacao;
  descricao: string;
  nomeDoador: string;
  telefone: string;
  endereco: string;
  bairro: string;
  latitude?: number;
  longitude?: number;
  dataCadastro: Date;
  status: 'pendente' | 'coletado';
}

export interface Evento {
  id: string;
  titulo: string;
  descricao: string;
  data: Date;
  horaInicio: string;
  horaFim: string;
  local: string;
  endereco: string;
  bairro: string;
  cidade: string;
  latitude: number;
  longitude: number;
  ativo: boolean;
}

export interface Voluntario {
  id: string;
  nome: string;
  telefone: string;
  bairro: string;
  cidade: string;
  latitude?: number;
  longitude?: number;
  disponibilidade: 'manha' | 'tarde' | 'integral';
  habilidades: string;
  dataCadastro: Date;
}
