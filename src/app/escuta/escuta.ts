import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-escuta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './escuta.html',
  styleUrl: './escuta.css',
})
export class Escuta {
  opcoesPausa = [
    'Mais de uma',
    'Uma',
    'Só de passagem',
    'Não deu',
  ];

  niveisEnergia = [1, 2, 3, 4, 5];

  pausaSelecionada: string | null = 'Só de passagem';
  energiaSelecionada: number | null = 2;

  selecionarPausa(opcao: string) {
    this.pausaSelecionada = opcao;
  }

  selecionarEnergia(nivel: number) {
    this.energiaSelecionada = nivel;
  }
}