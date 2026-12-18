import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import gsap from 'gsap';
import { Observer } from 'gsap/Observer';

gsap.registerPlugin(Observer);

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements AfterViewInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly ngZone = inject(NgZone);

  @ViewChild('containerRef') containerRef!: ElementRef<HTMLElement>;
  @ViewChild('welcomeLayer') welcomeLayer!: ElementRef<HTMLElement>;
  @ViewChild('loginLayer') loginLayer!: ElementRef<HTMLElement>;

  matricula = '';
  senha = '';
  lembrar = true;
  mostrandoLogin = false;

  private observer?: Observer;
  private animando = false;

  ngAfterViewInit(): void {
    gsap.set(this.loginLayer.nativeElement, {
      y: 90,
      opacity: 0,
      display: 'none',
      pointerEvents: 'none',
    });

    gsap.set(this.welcomeLayer.nativeElement, {
      y: 0,
      opacity: 1,
      display: 'flex',
      pointerEvents: 'auto',
    });

    this.ngZone.runOutsideAngular(() => {
      this.observer = Observer.create({
        target: window,
        type: 'wheel,touch,pointer',
        wheelSpeed: 1,
        tolerance: 25,
        preventDefault: false,
        onUp: () => {
          // Arrastar para cima ou rolar para baixo -> vai para o Login
          if (!this.mostrandoLogin && !this.animando) {
            this.ngZone.run(() => this.irParaLogin());
          }
        },
        onDown: () => {
          // Arrastar para baixo ou rolar para cima -> volta para Bem-vindo
          if (this.mostrandoLogin && !this.animando) {
            this.ngZone.run(() => this.voltarParaBemVindo());
          }
        },
      });
    });
  }

  irParaLogin(): void {
    if (this.mostrandoLogin || this.animando) return;
    this.mostrandoLogin = true;
    this.animando = true;

    gsap.set(this.loginLayer.nativeElement, { display: 'flex' });

    const tl = gsap.timeline({
      defaults: { duration: 0.6, ease: 'power3.out' },
      onComplete: () => {
        gsap.set(this.welcomeLayer.nativeElement, { display: 'none' });
        this.animando = false;
      },
    });

    tl.to(
      this.welcomeLayer.nativeElement,
      { y: -70, opacity: 0, pointerEvents: 'none' },
      0
    ).to(
      this.loginLayer.nativeElement,
      { y: 0, opacity: 1, pointerEvents: 'auto' },
      0.1
    );
  }

  voltarParaBemVindo(): void {
    if (!this.mostrandoLogin || this.animando) return;
    this.mostrandoLogin = false;
    this.animando = true;

    gsap.set(this.welcomeLayer.nativeElement, { display: 'flex' });

    const tl = gsap.timeline({
      defaults: { duration: 0.55, ease: 'power3.out' },
      onComplete: () => {
        gsap.set(this.loginLayer.nativeElement, { display: 'none' });
        this.animando = false;
      },
    });

    tl.to(
      this.loginLayer.nativeElement,
      { y: 90, opacity: 0, pointerEvents: 'none' },
      0
    ).to(
      this.welcomeLayer.nativeElement,
      { y: 0, opacity: 1, pointerEvents: 'auto' },
      0.1
    );
  }

  entrar(): void {
    this.router.navigate(['/home']);
  }

  ngOnDestroy(): void {
    this.observer?.kill();
  }
}