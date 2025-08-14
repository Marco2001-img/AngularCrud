import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Automovil } from '../../Entidad/Automovil';
import { Router } from '@angular/router';
import { ServiceWSService } from '../../Service/service-ws.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-automovil',
  imports: [FormsModule],
  templateUrl: './editar-automovil.component.html',
  styleUrl: './editar-automovil.component.css'
})
export class EditarAutomovilComponent implements OnInit{

  constructor(private router:Router, private service: ServiceWSService){}

  automovil  : Automovil = new Automovil();

  ngOnInit(): void {
    this.buscarAutomovil();
  }

  buscarAutomovil(){
    const automovilString = localStorage.getItem('automovil');
    if(automovilString){
      console.log(JSON.parse(automovilString));
      this.automovil = JSON.parse(automovilString)
    }
    this.service.buscarAutomovil(this.automovil).subscribe(data => {
      this.automovil = data;
      Swal.fire({
        title: "Editar",
        icon: 'success',
        text: 'Informacion Cargada',
        showConfirmButton: false,
        timer: 2000
      });
    },error =>{
      Swal.fire({
        icon: 'error',
        title: 'editar',
        text: 'ocurrio un errror',
        confirmButtonText: "ok"
      })
    })
  }

  EditarAutomovil(){
    this.service.EditarAutomovil(this.automovil).subscribe(data => {
      Swal.fire({
        title: 'EDITAR',
        icon: 'success',
        text: 'edicion exitosa',
        showConfirmButton: false,
        timer:2000,
      });
      this.router.navigate(['listarAuto']);
    })
  }
}
