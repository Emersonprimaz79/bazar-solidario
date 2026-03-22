import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DoacoesPage } from './doacoes.page';
import { DoacoesFormPage } from './doacoes-form/doacoes-form.page';

const routes: Routes = [
  { path: '', component: DoacoesPage },
  { path: 'nova', component: DoacoesFormPage }
];

@NgModule({
  imports: [CommonModule, IonicModule, FormsModule, ReactiveFormsModule, RouterModule.forChild(routes)],
  declarations: [DoacoesPage, DoacoesFormPage]
})
export class DoacoesPageModule {}
