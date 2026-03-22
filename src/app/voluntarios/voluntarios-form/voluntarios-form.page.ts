import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController, LoadingController } from '@ionic/angular';
import { DadosService } from '../../services/dados.service';

@Component({
  selector: 'app-voluntarios-form',
  templateUrl: 'voluntarios-form.page.html',
  styleUrls: ['voluntarios-form.page.scss']
})
export class VoluntariosFormPage {
  form: FormGroup;

  bairrosNH = [
    'Centro', 'Hamburgo Velho', 'Primavera', 'Santo Afonso',
    'Canudos', 'Rio Branco', 'Rondônia', 'São Jorge',
    'Ideal', 'Boa Saúde', 'Kephas', 'Outro'
  ];

  habilidadesSugeridas = [
    'Organização', 'Atendimento ao público', 'Transporte',
    'Divulgação / redes sociais', 'Triagem de roupas',
    'Fotografia / vídeo', 'Caixa / finanças'
  ];

  habilidadesSelecionadas: string[] = [];

  constructor(
    private fb: FormBuilder,
    private dadosService: DadosService,
    private router: Router,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {
    this.form = this.fb.group({
      nome:            ['', [Validators.required, Validators.minLength(3)]],
      telefone:        ['', [Validators.required, Validators.pattern(/^\(\d{2}\)\s9?\d{4}-\d{4}$/)]],
      bairro:          ['', Validators.required],
      cidade:          ['Novo Hamburgo'],
      disponibilidade: ['', Validators.required],
      habilidades:     ['']
    });
  }

  toggleHabilidade(h: string) {
    const idx = this.habilidadesSelecionadas.indexOf(h);
    if (idx >= 0) {
      this.habilidadesSelecionadas.splice(idx, 1);
    } else {
      this.habilidadesSelecionadas.push(h);
    }
    this.form.patchValue({ habilidades: this.habilidadesSelecionadas.join(', ') });
  }

  selecionado(h: string): boolean {
    return this.habilidadesSelecionadas.includes(h);
  }

  campoInvalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!(c && c.invalid && (c.dirty || c.touched));
  }

  async enviar() {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      const toast = await this.toastCtrl.create({
        message: 'Preencha todos os campos obrigatórios.',
        duration: 2500,
        color: 'danger',
        position: 'top'
      });
      await toast.present();
      return;
    }

    const loading = await this.loadingCtrl.create({ message: 'Cadastrando voluntário...' });
    await loading.present();

    setTimeout(async () => {
      this.dadosService.adicionarVoluntario({
        ...this.form.value,
        habilidades: this.form.value.habilidades || 'Não informado'
      });
      await loading.dismiss();
      const toast = await this.toastCtrl.create({
        message: 'Cadastro realizado! Obrigado por ser voluntário.',
        duration: 3000,
        color: 'success',
        position: 'top',
        icon: 'heart-outline'
      });
      await toast.present();
      this.router.navigate(['/tabs/voluntarios']);
    }, 800);
  }

  voltar() {
    this.router.navigate(['/tabs/voluntarios']);
  }
}
