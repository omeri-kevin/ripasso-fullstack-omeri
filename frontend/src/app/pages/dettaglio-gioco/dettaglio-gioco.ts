import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GiocoService } from '../../services/gioco-service';
import { Gioco } from '../../gioco';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-dettaglio-gioco',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './dettaglio-gioco.html',
  styleUrl: './dettaglio-gioco.css',
})
export class DettaglioGioco implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(GiocoService);
  cart = inject(CartService);
  gioco = signal<Gioco | null>(null);
  errore = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getGioco(id).subscribe({
      next: p => this.gioco.set(p),
      error: e => this.errore.set(
        e.status === 404 ? 'Gioco inesistente' : 'Errore server'
      ),
    });
  }
}
