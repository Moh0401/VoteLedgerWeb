import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
 
@Component({
  selector: 'app-audit-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audit-alert.html',
  styleUrls: ['./audit-alert.css']
})
export class AuditAlertComponent {
  candidates = [
    { name: 'Candidat A', blockchain: 8450, officiel: 8450 },
    { name: 'Candidat B', blockchain: 120, officiel: 450, diverge: true },
    { name: 'Candidat C', blockchain: 5638, officiel: 8450 }
  ];
}