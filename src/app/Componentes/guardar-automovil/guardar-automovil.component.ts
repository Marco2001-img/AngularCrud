import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceWSService } from '../../Service/service-ws.service';
import { Automovil } from '../../Entidad/Automovil';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-automovil',
  imports: [FormsModule],
  templateUrl: './guardar-automovil.component.html',
  styleUrl: './guardar-automovil.component.css'
})
export class GuardarAutomovilComponent {
  constructor(private router:Router, private service: ServiceWSService){}

  automovil  : Automovil = new Automovil();

  GuardarAutomovil(){
    this.service.GuardarAutomovil(this.automovil).subscribe(data =>{
      Swal.fire({
        icon: "success",
        title: "Guardar",
        text: "El resistro se guardo con exito",
        confirmButtonText:"OK"
      });
      console.log(JSON.stringify(data))
      this.router.navigate(['listarAuto']);
    },error =>{
      Swal.fire({
        'icon':error,
        title:'Guardar',
        text:'ups!! ocurrio un error',
        confirmButtonText: "ok"
      });
      console.log(JSON.stringify(error));
    })
  }
}
