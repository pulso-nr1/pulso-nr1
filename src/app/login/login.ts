import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  @ViewChild('containerRef') containerRef?: ElementRef<HTMLDivElement>;

  etapaAtual: 'welcome' | 'login' = 'welcome';
  matricula = '';
  senha = '';

  private touchStartY = 0;

  irParaLogin(): void {
    this.etapaAtual = 'login';
  }

  voltarParaBemVindo(): void {
    this.etapaAtual = 'welcome';
  }

  entrar(): void {
    console.log('Login:', { matricula: this.matricula, senha: this.senha });
  }

  @HostListener('wheel', ['$event'])
  onWheel(event: WheelEvent): void {
    if (event.deltaY > 25 && this.etapaAtual === 'welcome') {
      this.irParaLogin();
    } else if (event.deltaY < -25 && this.etapaAtual === 'login') {
      this.voltarParaBemVindo();
    }
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartY = event.touches[0].clientY;
  }

  onTouchEnd(event: TouchEvent): void {
    const touchEndY = event.changedTouches[0].clientY;
    const deltaY = touchEndY - this.touchStartY;

    if (deltaY < -50 && this.etapaAtual === 'welcome') {
      this.irParaLogin();
    } else if (deltaY > 50 && this.etapaAtual === 'login') {
      this.voltarParaBemVindo();
    }
  }
}