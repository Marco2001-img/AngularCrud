import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Automovil } from '../Entidad/Automovil';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServiceWSService {

  constructor(private http: HttpClient) { }

  url = 'http://localhost:8080/api/Autos';

  listarAutomovil(){
    return this.http.get<Automovil[]>(this.url + "/listar");
  }

  GuardarAutomovil(automvil : Automovil){
    return  this.http.post<String>(this.url + "/guardar", automvil);
  }

  EditarAutomovil(automovil : Automovil){
    return this.http.put<String>(this.url + "/editar", automovil);
  }

  EliminarAutomovil(automovil : Automovil): Observable<any>{
    return this.http.delete(`${this.url}`+"/eliminar", {body: automovil});
  }

  buscarAutomovil(automovil: Automovil){
    return this.http.post<Automovil>(this.url + "/buscar", automovil);
  }
}
