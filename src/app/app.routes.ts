import { Routes } from '@angular/router';
import { ListarAutomovilComponent } from './Componentes/listar-automovil/listar-automovil.component';
import { GuardarAutomovilComponent } from './Componentes/guardar-automovil/guardar-automovil.component';
import { EditarAutomovilComponent } from './Componentes/editar-automovil/editar-automovil.component';

export const routes: Routes = [
  {path: 'listarAuto', component : ListarAutomovilComponent},
  {path: 'guardarAuto', component : GuardarAutomovilComponent },
  {path: 'editarAuto', component: EditarAutomovilComponent }
];
