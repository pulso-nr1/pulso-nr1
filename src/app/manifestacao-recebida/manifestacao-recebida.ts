import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-manifestacao-recebida',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './manifestacao-recebida.html',
  styleUrl: './manifestacao-recebida.css',
})
export class ManifestacaoRecebida {
  protocolo = 'PUL-7K4M-Q9XR';
  dataEnvio = '07 dez 2026';
  copiado = false;

  copiarCodigo() {
    navigator.clipboard.writeText(this.protocolo);
    this.copiado = true;
    setTimeout(() => {
      this.copiado = false;
    }, 2500);
  }
}