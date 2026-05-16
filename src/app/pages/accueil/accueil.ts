import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { VerificationService } from '../../service/verification';
 
@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './accueil.html',
  styleUrls: ['./accueil.css']
})
export class AccueilComponent {
  pvNumber = '';
  verificationResult: any = null; // Contiendra les données du backend
  error = '';
  loading = false;

  constructor(private verifyService: VerificationService, private router: Router) {}

  search() {
    if (!this.pvNumber) return;

    this.loading = true;
    this.error = '';

    this.verifyService.getVerification(this.pvNumber).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.verificationResult = res.data;
          this.error = '';
        } else {
          // If the backend returns success: false but with some error message
          this.verificationResult = null;
          this.error = res.message || 'Aucun PV trouvé pour ce numéro.';
        }
        this.loading = false;
      },
      error: (_err: unknown) => {
        this.verificationResult = null;
        this.error = 'Aucun PV trouvé pour ce numéro.';
        this.loading = false;
      }
    });
  }

  viewAudit() {
    // Navigation vers l'audit avec l'ID trouvé
    this.router.navigate(['/verification', this.pvNumber]);
  }
}
