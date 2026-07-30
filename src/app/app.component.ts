import { Component } from '@angular/core';
import { ReservasComponent } from './components/reservas.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReservasComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ReservasFrontend';
}
