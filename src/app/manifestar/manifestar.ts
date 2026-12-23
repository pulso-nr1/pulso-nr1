import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-manifestar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './manifestar.html',
  styleUrl: './manifestar.css',
})
export class Manifestar {
  tiposManifestacao = [
    'Relatar uma situação',
    'Registrar uma ocorrência',
  ];

  tipoSelecionado = 'Relatar uma situação';
  relato = '';

  constructor(private router: Router) {}

  selecionarTipo(tipo: string) {
    this.tipoSelecionado = tipo;
  }

  atualizarTexto(event: Event) {
    const textarea = event.target as HTMLTextAreaElement;
    this.relato = textarea.value;
  }

  enviarManifestacao() {
    if (this.relato.trim().length > 0) {
      this.router.navigate(['/manifestacao-recebida']);
    }
  }
}