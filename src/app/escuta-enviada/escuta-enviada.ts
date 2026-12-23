import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-escuta-enviada',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './escuta-enviada.html',
  styleUrl: './escuta-enviada.css',
})
export class EscutaEnviada {
  pontosTotais = 78;
  pontosGanhos = 10;
  diasSeguidos = 5;
  diasFaltantes = 2;
}