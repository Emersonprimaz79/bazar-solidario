import { Component, OnInit } from '@angular/core';
import { DadosService } from '../services/dados.service';
import { Evento } from '../models/doacao.model';

@Component({
  selector: 'app-eventos',
  templateUrl: 'eventos.page.html',
  styleUrls: ['eventos.page.scss']
})
export class EventosPage implements OnInit {
  eventos: Evento[] = [];
  eventoExpandido: string | null = null;

  constructor(private dadosService: DadosService) {}

  ngOnInit() {
    this.dadosService.eventos$.subscribe(ev => {
      this.eventos = ev.filter(e => e.ativo)
        .sort((a, b) => new Date(a.data).getTime() - new Date(b.data).getTime());
    });
  }

  toggleEvento(id: string) {
    this.eventoExpandido = this.eventoExpandido === id ? null : id;
  }

  formatarData(data: Date): string {
    return new Date(data).toLocaleDateString('pt-BR', {
      weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
    });
  }

  formatarDataCurta(data: Date): string {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit', month: 'short'
    });
  }

  getDiaSemana(data: Date): string {
    return new Date(data).toLocaleDateString('pt-BR', { weekday: 'short' }).toUpperCase();
  }

  getDia(data: Date): string {
    return new Date(data).getDate().toString().padStart(2, '0');
  }

  getMes(data: Date): string {
    return new Date(data).toLocaleDateString('pt-BR', { month: 'short' }).toUpperCase();
  }

  eProximo(data: Date): boolean {
    const hoje = new Date();
    const diff = new Date(data).getTime() - hoje.getTime();
    return diff >= 0 && diff <= 30 * 24 * 60 * 60 * 1000;
  }

  abrirMaps(evento: Evento) {
    const query = encodeURIComponent(`${evento.endereco}, ${evento.bairro}, Novo Hamburgo RS`);
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(url, '_blank');
  }

  urlMapaEmbed(evento: Evento): string {
    const q = encodeURIComponent(`${evento.local}, ${evento.endereco}, Novo Hamburgo RS`);
    return `https://www.google.com/maps?q=${q}&output=embed`;
  }

  isPast(data: Date): boolean {
    return new Date(data) < new Date();
  }
}
