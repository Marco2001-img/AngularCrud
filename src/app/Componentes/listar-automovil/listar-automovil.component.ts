import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceWSService } from '../../Service/service-ws.service';
import { Automovil } from '../../Entidad/Automovil';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-automovil',
  imports: [],
  templateUrl: './listar-automovil.component.html',
  styleUrl: './listar-automovil.component.css',
})
export class ListarAutomovilComponent implements OnInit {
  constructor(private router: Router, private service: ServiceWSService) {}

  automovil: Automovil = new Automovil();

  autos!: Automovil[];

  ngOnInit(): void {
    this.ListarAutomovil();
  }

  ListarAutomovil() {
    this.service.listarAutomovil().subscribe((data) => {
      this.autos = data;
      console.log(JSON.stringify(data));
    });
  }

  editarButton(auomovil: Automovil) {
    localStorage.setItem('automovil', JSON.stringify(auomovil));
    console.log(localStorage);
    this.router.navigate(['editarAuto']);
  }

  eliminarButton(automovil: Automovil) {
    Swal.fire({
      title: 'Seguro que quiere eliminar el registro??',
      text: "Este movimiento no se puede revertir",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, eliminalo!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.EliminarAutomovil(automovil).subscribe(data => {
          Swal.fire({
            title: 'Eliminado!',
            text: 'El registro fue eliminado',
            icon: 'success',
          });
          this.ListarAutomovil();
        })
      }else if(result.isConfirmed){
        Swal.fire("la eliminacion fue cancelada"," ","info")
      }
    })
  }
}
