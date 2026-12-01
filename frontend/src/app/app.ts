import { Component, signal } from '@angular/core';
import { ListaGiochi } from './pages/lista-giochi/lista-giochi';

@Component({
  imports: [ListaGiochi],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}