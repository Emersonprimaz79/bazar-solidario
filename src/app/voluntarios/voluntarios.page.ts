import { Component, OnInit } from '@angular/core';
import { DadosService } from '../services/dados.service';
import { Voluntario } from '../models/doacao.model';

@Component({
  selector: 'app-voluntarios',
  templateUrl: 'voluntarios.page.html',
  styleUrls: ['voluntarios.page.scss']
})
export class VoluntariosPage implements OnInit {
  voluntarios: Voluntario[] = [];
  filtro: 'todos' | 'manha' | 'tarde' | 'integral' = 'todos';

  constructor(private dadosService: DadosService) {}

  ngOnInit() {
    this.dadosService.voluntarios$.subscribe(v => { this.voluntarios = v; });
  }

  get voluntariosFiltrados(): Voluntario[] {
    if (this.filtro === 'todos') return this.voluntarios;
    return this.voluntarios.filter(v => v.disponibilidade === this.filtro);
  }

  iniciais(nome: string): string {
    return nome.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  }

  labelDisponibilidade(d: string): string {
    const m: Record<string, string> = { manha: 'Manhã', tarde: 'Tarde', integral: 'Integral' };
    return m[d] || d;
  }

  corDisponibilidade(d: string): string {
    const m: Record<string, string> = { manha: 'warning', tarde: 'tertiary', integral: 'success' };
    return m[d] || 'medium';
  }

  abrirWhatsapp(telefone: string) {
    const num = telefone.replace(/\D/g, '');
    window.open(`https://wa.me/55${num}`, '_blank');
  }

  urlMapaVoluntarios(): string {
    const base = 'https://www.google.com/maps?q=';
    return `${base}-29.6783,-51.1307&output=embed`;
  }
}
