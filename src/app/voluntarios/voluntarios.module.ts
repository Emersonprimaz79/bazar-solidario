import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VoluntariosPage } from './voluntarios.page';
import { VoluntariosFormPage } from './voluntarios-form/voluntarios-form.page';
import { FiltroDispPipe } from './filtro-disp.pipe';

const routes: Routes = [
  { path: '', component: VoluntariosPage },
  { path: 'cadastro', component: VoluntariosFormPage }
];

@NgModule({
  imports: [
    CommonModule, IonicModule, FormsModule,
    ReactiveFormsModule, RouterModule.forChild(routes)
  ],
  declarations: [VoluntariosPage, VoluntariosFormPage, FiltroDispPipe]
})
export class VoluntariosPageModule {}
