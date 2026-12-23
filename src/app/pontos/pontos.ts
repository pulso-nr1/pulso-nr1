import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-pontos',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './pontos.html',
  styleUrl: './pontos.css',
})
export class Pontos {
  pontosDisponiveis = 78;
  diasSequencia = 5;

  regrasGanho = [
    { titulo: 'Escuta do dia respondida', pontos: '+10' },
    { titulo: '7 dias seguidos', pontos: '+30' },
    { titulo: '30 dias seguidos', pontos: '+150' },
  ];

  recompensas = [
    { titulo: 'Lanche na cantina', detalhe: '120 pontos · faltam 42' },
    { titulo: 'Meia folga (4 horas)', detalhe: '600 pontos' },
  ];
}