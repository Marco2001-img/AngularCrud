import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AutomovilApp';

  constructor(private router : Router){}

  listarA()
  {
    this.router.navigate(['listarAuto']);
  }

  guardarA()
  {
    this.router.navigate(['guardarAuto']);
  }


}
