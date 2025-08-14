import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceWSService } from '../../Service/service-ws.service';
import { Automovil } from '../../Entidad/Automovil';

@Component({
  selector: 'app-listar-automovil',
  imports: [],
  templateUrl: './listar-automovil.component.html',
  styleUrl: './listar-automovil.component.css'
})
export class ListarAutomovilComponent implements OnInit{

  constructor(private router : Router, private service: ServiceWSService){}

  automovil : Automovil = new Automovil;

  autos !: Automovil[];

  ngOnInit(): void {
    this.ListarAutomovil();
  }

  ListarAutomovil(){
    this.service.listarAutomovil().subscribe(data => {
      this.autos = data
      console.log(JSON.stringify(data));
    })
  }

}
