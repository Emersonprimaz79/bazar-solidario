import { Component, OnInit } from '@angular/core';
import { DadosService } from '../services/dados.service';
import { Evento } from '../models/doacao.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss']
})
export class HomePage implements OnInit {
  proximoEvento: Evento | null = null;
  totalDoacoes: number = 0;
  totalVoluntarios: number = 0;

  constructor(private dadosService: DadosService) {}

  ngOnInit() {
    this.proximoEvento = this.dadosService.getProximoEvento();
    this.totalDoacoes = this.dadosService.getDoacoes().length;
    this.totalVoluntarios = this.dadosService.getVoluntarios().length;
  }

  formatarData(data: Date): string {
    return this.dadosService.formatarData(data);
  }
}
