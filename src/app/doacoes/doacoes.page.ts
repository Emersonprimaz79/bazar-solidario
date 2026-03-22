import { Component, OnInit } from '@angular/core';
import { DadosService } from '../services/dados.service';
import { Doacao, TipoDoacao } from '../models/doacao.model';

@Component({
  selector: 'app-doacoes',
  templateUrl: 'doacoes.page.html',
  styleUrls: ['doacoes.page.scss']
})
export class DoacoesPage implements OnInit {
  doacoes: Doacao[] = [];
  filtro: TipoDoacao | 'todos' = 'todos';

  constructor(private dadosService: DadosService) {}

  ngOnInit() {
    this.dadosService.doacoes$.subscribe(d => {
      this.doacoes = d;
    });
  }

  get doacoesFiltradas(): Doacao[] {
    if (this.filtro === 'todos') return this.doacoes;
    return this.doacoes.filter(d => d.tipo === this.filtro);
  }

  labelTipo(tipo: string): string {
    return this.dadosService.labelTipo(tipo);
  }

  corTipo(tipo: string): string {
    return this.dadosService.corTipo(tipo);
  }

  formatarData(data: Date): string {
    return new Date(data).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
}
