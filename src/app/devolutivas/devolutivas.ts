import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-devolutivas',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './devolutivas.html',
  styleUrl: './devolutivas.css',
})
export class Devolutivas {
  listaDevolutivas = [
    {
      data: '04 dez',
      titulo: 'Pausa extra na passagem de turno',
      descricao: 'Manutenção · a partir da semana 51, 15 minutos para repassar pendências.',
    },
    {
      data: '27 nov',
      titulo: 'Escala de apoio no carregamento',
      descricao: 'Operação · um técnico volante nos turnos B e C.',
    },
    {
      data: '13 nov',
      titulo: 'Prioridades da semana no quadro',
      descricao: 'Todos os setores · lista publicada às segundas.',
    },
  ];
}