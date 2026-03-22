import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Doacao, Evento, Voluntario } from '../models/doacao.model';

@Injectable({ providedIn: 'root' })
export class DadosService {

  private eventosPreCadastrados: Evento[] = [
    {
      id: 'ev001',
      titulo: 'Bazar Solidário de Abril',
      descricao: 'Grande bazar com roupas, calçados, brinquedos e artigos para o lar. Toda a renda reverte para as famílias carentes do bairro.',
      data: new Date('2025-04-05'),
      horaInicio: '09:00',
      horaFim: '17:00',
      local: 'Paróquia Nossa Senhora da Conceição',
      endereco: 'Rua General Osório, 380',
      bairro: 'Centro',
      cidade: 'Novo Hamburgo - RS',
      latitude: -29.6783,
      longitude: -51.1307,
      ativo: true
    },
    {
      id: 'ev002',
      titulo: 'Bazar do Dia das Mães',
      descricao: 'Edição especial em homenagem às mães. Itens selecionados, artesanato e brechó infantil.',
      data: new Date('2025-05-10'),
      horaInicio: '09:00',
      horaFim: '17:00',
      local: 'Igreja Evangélica Luterana do Brasil',
      endereco: 'Av. Dom Pedro II, 1420',
      bairro: 'Hamburgo Velho',
      cidade: 'Novo Hamburgo - RS',
      latitude: -29.6912,
      longitude: -51.1198,
      ativo: true
    },
    {
      id: 'ev003',
      titulo: 'Bazar Junino Solidário',
      descricao: 'Bazar temático junino! Venha com traje típico e ganhe desconto. Comidas típicas e muita solidariedade.',
      data: new Date('2025-06-14'),
      horaInicio: '10:00',
      horaFim: '18:00',
      local: 'Igreja Assembleia de Deus',
      endereco: 'Rua Frederico Mentz, 210',
      bairro: 'Primavera',
      cidade: 'Novo Hamburgo - RS',
      latitude: -29.6655,
      longitude: -51.1425,
      ativo: true
    },
    {
      id: 'ev004',
      titulo: 'Bazar das Crianças',
      descricao: 'Foco em itens infantis: roupas, brinquedos, livros e material escolar. Especial para o mês das crianças.',
      data: new Date('2025-10-11'),
      horaInicio: '09:00',
      horaFim: '16:00',
      local: 'Comunidade Católica São José',
      endereco: 'Rua Cairu, 90',
      bairro: 'Santo Afonso',
      cidade: 'Novo Hamburgo - RS',
      latitude: -29.6840,
      longitude: -51.1089,
      ativo: true
    }
  ];

  private doacoesPreCadastradas: Doacao[] = [
    {
      id: 'dc001',
      tipo: 'roupa',
      descricao: '2 caixas com roupas infantis tamanhos 4 a 8 anos, em bom estado',
      nomeDoador: 'Ana Paula Schneider',
      telefone: '(51) 99123-4567',
      endereco: 'Rua Frederico Mentz, 150',
      bairro: 'Primavera',
      latitude: -29.6660,
      longitude: -51.1430,
      dataCadastro: new Date('2025-03-10'),
      status: 'pendente'
    },
    {
      id: 'dc002',
      tipo: 'alimento',
      descricao: 'Arroz (5kg), feijão (2kg), macarrão (3 pacotes) e óleo de soja (2 litros)',
      nomeDoador: 'Roberto Krause',
      telefone: '(51) 98765-3210',
      endereco: 'Av. Dom Pedro II, 880',
      bairro: 'Hamburgo Velho',
      latitude: -29.6920,
      longitude: -51.1205,
      dataCadastro: new Date('2025-03-12'),
      status: 'pendente'
    },
    {
      id: 'dc003',
      tipo: 'brinquedo',
      descricao: 'Caixa com brinquedos variados: bonecas, carrinhos, jogos de tabuleiro',
      nomeDoador: 'Marcia Oliveira',
      telefone: '(51) 99876-5432',
      endereco: 'Rua Cairu, 45',
      bairro: 'Santo Afonso',
      latitude: -29.6845,
      longitude: -51.1095,
      dataCadastro: new Date('2025-03-14'),
      status: 'pendente'
    },
    {
      id: 'dc004',
      tipo: 'movel',
      descricao: 'Estante de madeira 5 prateleiras, em bom estado, cor amadeirado',
      nomeDoador: 'Carlos Henrique Bauer',
      telefone: '(51) 98234-5678',
      endereco: 'Rua Visconde de Pelotas, 320',
      bairro: 'Centro',
      latitude: -29.6792,
      longitude: -51.1315,
      dataCadastro: new Date('2025-03-15'),
      status: 'pendente'
    },
    {
      id: 'dc005',
      tipo: 'roupa',
      descricao: 'Roupas adulto masculino, tamanhos M e G, calças e camisas',
      nomeDoador: 'Fernanda Weiss',
      telefone: '(51) 99345-6789',
      endereco: 'Av. Lincoln Zang, 500',
      bairro: 'Canudos',
      latitude: -29.6710,
      longitude: -51.1350,
      dataCadastro: new Date('2025-03-18'),
      status: 'pendente'
    }
  ];

  private voluntariosPreCadastrados: Voluntario[] = [
    {
      id: 'vl001',
      nome: 'João Paulo Santos',
      telefone: '(51) 99111-2233',
      bairro: 'Centro',
      cidade: 'Novo Hamburgo',
      latitude: -29.6783,
      longitude: -51.1307,
      disponibilidade: 'integral',
      habilidades: 'Organização, transporte com carro',
      dataCadastro: new Date('2025-02-01')
    },
    {
      id: 'vl002',
      nome: 'Maria Luísa Hoffmann',
      telefone: '(51) 98222-3344',
      bairro: 'Hamburgo Velho',
      cidade: 'Novo Hamburgo',
      latitude: -29.6912,
      longitude: -51.1198,
      disponibilidade: 'manha',
      habilidades: 'Atendimento ao público, caixa',
      dataCadastro: new Date('2025-02-05')
    },
    {
      id: 'vl003',
      nome: 'Pedro Augusto Ritter',
      telefone: '(51) 99333-4455',
      bairro: 'Primavera',
      cidade: 'Novo Hamburgo',
      latitude: -29.6655,
      longitude: -51.1425,
      disponibilidade: 'tarde',
      habilidades: 'Divulgação nas redes sociais, fotografias',
      dataCadastro: new Date('2025-02-10')
    },
    {
      id: 'vl004',
      nome: 'Cristiane Müller',
      telefone: '(51) 98444-5566',
      bairro: 'Santo Afonso',
      cidade: 'Novo Hamburgo',
      latitude: -29.6840,
      longitude: -51.1089,
      disponibilidade: 'manha',
      habilidades: 'Triagem e separação de roupas',
      dataCadastro: new Date('2025-03-01')
    }
  ];

  private _eventos = new BehaviorSubject<Evento[]>(this.eventosPreCadastrados);
  private _doacoes = new BehaviorSubject<Doacao[]>(this.doacoesPreCadastradas);
  private _voluntarios = new BehaviorSubject<Voluntario[]>(this.voluntariosPreCadastrados);

  eventos$ = this._eventos.asObservable();
  doacoes$ = this._doacoes.asObservable();
  voluntarios$ = this._voluntarios.asObservable();

  getEventos(): Evento[] { return this._eventos.getValue(); }
  getDoacoes(): Doacao[] { return this._doacoes.getValue(); }
  getVoluntarios(): Voluntario[] { return this._voluntarios.getValue(); }

  getProximoEvento(): Evento | null {
    const hoje = new Date();
    return this.getEventos()
      .filter(e => e.ativo && new Date(e.data) >= hoje)
      .sort((a, b) => new Date(a.data).getTime() - new Date(b.data).getTime())[0] || null;
  }

  adicionarDoacao(doacao: Omit<Doacao, 'id' | 'dataCadastro' | 'status'>): void {
    const nova: Doacao = {
      ...doacao,
      id: 'dc' + Date.now(),
      dataCadastro: new Date(),
      status: 'pendente'
    };
    this._doacoes.next([nova, ...this._doacoes.getValue()]);
  }

  adicionarVoluntario(voluntario: Omit<Voluntario, 'id' | 'dataCadastro'>): void {
    const novo: Voluntario = {
      ...voluntario,
      id: 'vl' + Date.now(),
      dataCadastro: new Date()
    };
    this._voluntarios.next([...this._voluntarios.getValue(), novo]);
  }

  formatarData(data: Date): string {
    return new Date(data).toLocaleDateString('pt-BR', {
      weekday: 'short', day: '2-digit', month: 'short', year: 'numeric'
    });
  }

  labelTipo(tipo: string): string {
    const labels: Record<string, string> = {
      roupa: 'Roupa', alimento: 'Alimento',
      brinquedo: 'Brinquedo', movel: 'Móvel', outro: 'Outro'
    };
    return labels[tipo] || tipo;
  }

  corTipo(tipo: string): string {
    const cores: Record<string, string> = {
      roupa: 'primary', alimento: 'success',
      brinquedo: 'warning', movel: 'tertiary', outro: 'medium'
    };
    return cores[tipo] || 'medium';
  }
}
