import { Routes } from '@angular/router';
import { AccueilComponent } from './pages/accueil/accueil';
import { MapsComponent } from './pages/maps/maps';
import { DataComponent } from './pages/data/data';
import { VerificationComponent } from './pages/verification/verification';
import { AuditAlertComponent } from './pages/audit-alert/audit-alert';
import { AuditSuccessComponent } from './pages/audit-success/audit-success';

export const routes: Routes = [
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },
  { path: 'accueil', component: AccueilComponent },
  { path: 'maps', component: MapsComponent },
  { path: 'data', component: DataComponent },
  { path: 'verification', component: VerificationComponent },
  { path: 'verification/:pvNumber', component: VerificationComponent },
  { path: 'audit-alert', component: AuditAlertComponent },
  { path: 'audit-success', component: AuditSuccessComponent },
  { path: '**', redirectTo: '/accueil' }
];
