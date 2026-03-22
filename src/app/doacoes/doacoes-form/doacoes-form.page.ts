import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController, LoadingController } from '@ionic/angular';
import { DadosService } from '../../services/dados.service';
import { TipoDoacao } from '../../models/doacao.model';

@Component({
  selector: 'app-doacoes-form',
  templateUrl: 'doacoes-form.page.html',
  styleUrls: ['doacoes-form.page.scss']
})
export class DoacoesFormPage {
  form: FormGroup;
  tipoSelecionado: TipoDoacao = 'roupa';

  tipos: { valor: TipoDoacao; label: string; icone: string; cor: string }[] = [
    { valor: 'roupa',     label: 'Roupa',     icone: 'shirt-outline',     cor: 'primary'  },
    { valor: 'alimento',  label: 'Alimento',  icone: 'fast-food-outline', cor: 'success'  },
    { valor: 'brinquedo', label: 'Brinquedo', icone: 'happy-outline',     cor: 'warning'  },
    { valor: 'movel',     label: 'Móvel',     icone: 'cube-outline',      cor: 'tertiary' },
    { valor: 'outro',     label: 'Outro',     icone: 'gift-outline',      cor: 'medium'   }
  ];

  constructor(
    private fb: FormBuilder,
    private dadosService: DadosService,
    private router: Router,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {
    this.form = this.fb.group({
      descricao:  ['', [Validators.required, Validators.minLength(10)]],
      nomeDoador: ['', [Validators.required, Validators.minLength(3)]],
      telefone:   ['', [Validators.required, Validators.pattern(/^\(\d{2}\)\s9?\d{4}-\d{4}$/)]],
      endereco:   ['', Validators.required],
      bairro:     ['', Validators.required]
    });
  }

  selecionarTipo(tipo: TipoDoacao) {
    this.tipoSelecionado = tipo;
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

    const loading = await this.loadingCtrl.create({ message: 'Enviando doação...' });
    await loading.present();

    setTimeout(async () => {
      this.dadosService.adicionarDoacao({
        tipo: this.tipoSelecionado,
        ...this.form.value
      });
      await loading.dismiss();
      const toast = await this.toastCtrl.create({
        message: 'Doação cadastrada com sucesso! Obrigado.',
        duration: 3000,
        color: 'success',
        position: 'top'
      });
      await toast.present();
      this.router.navigate(['/tabs/doacoes']);
    }, 800);
  }

  voltar() {
    this.router.navigate(['/tabs/doacoes']);
  }
}
