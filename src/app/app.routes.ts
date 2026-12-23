import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Escuta } from './escuta/escuta';
import { EscutaEnviada } from './escuta-enviada/escuta-enviada';
import { Pontos } from './pontos/pontos';
import { Manifestar } from './manifestar/manifestar';
import { ManifestacaoRecebida } from './manifestacao-recebida/manifestacao-recebida';
import { Devolutivas } from './devolutivas/devolutivas';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'home', component: Home },
  { path: 'escuta', component: Escuta },
  { path: 'escuta-enviada', component: EscutaEnviada },
  { path: 'pontos', component: Pontos },
  { path: 'manifestar', component: Manifestar },
  { path: 'manifestacao-recebida', component: ManifestacaoRecebida },
  { path: 'devolutivas', component: Devolutivas },
];
