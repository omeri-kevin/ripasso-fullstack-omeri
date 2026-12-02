import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GiocoService } from '../../services/gioco-service';
import { Gioco } from '../../gioco';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-lista-giochi',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './lista-giochi.html',
  styleUrl: './lista-giochi.css',
})
export class ListaGiochi implements OnInit {
  private service = inject(GiocoService);
  cart = inject(CartService);
  giochi = signal<Gioco[]>([]);
  loading = signal(true);
  errore = signal('');

  ngOnInit() {
    this.service.getGiochi().subscribe({
      next: dati => {
        this.giochi.set(dati);
        this.loading.set(false);
      },
      error: err => {
        this.errore.set('Errore ' + err.status);
        this.loading.set(false);
      },
    });
  }
}