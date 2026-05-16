import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { VerificationService } from '../../service/verification';

@Component({
  selector: 'app-verification',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './verification.html',
  styleUrls: ['./verification.css']
})
export class VerificationComponent implements OnInit {
  pvNumber = '';
  verificationResult: any = null;
  auditResult: any = null;
  error = '';
  loading = false;
  showAudit = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private verificationService: VerificationService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const pv = params.get('pvNumber');
      if (pv) {
        this.pvNumber = pv;
        this.search();
      }
    });
  }

  search() {
    if (!this.pvNumber.trim()) {
      this.error = 'Veuillez entrer un numéro de PV';
      return;
    }

    this.loading = true;
    this.error = '';
    this.verificationResult = null;
    this.auditResult = null;
    this.showAudit = false;

    this.verificationService.getVerification(this.pvNumber).subscribe({
      next: (res: any) => {
        if (res.success && res.data) {
          this.verificationResult = res.data;
          this.error = '';
          this.loadAudit();
        } else {
          this.verificationResult = null;
          this.auditResult = null;
          this.showAudit = false;
          this.error = res.message || 'Aucun PV trouvé pour ce numéro.';
          this.loading = false;
        }
      },
      error: (err: any) => {
        console.error('Erreur lors de la vérification:', err);
        this.verificationResult = null;
        this.auditResult = null;
        this.showAudit = false;
        this.error = 'Erreur serveur. Veuillez vérifier le numéro de PV : ' + this.pvNumber;
        this.loading = false;
      }
    });
  }

  loadAudit() {
    // Appel l'audit uniquement après vérification réussie
    this.verificationService.getAudit(this.pvNumber).subscribe({
      next: (res: any) => {
        if (res.success && res.data) {
          this.auditResult = res.data;
          this.showAudit = true;
          this.error = '';
        } else {
          this.auditResult = null;
          this.showAudit = false;
          this.error = res.message || 'Impossible de charger l\'audit pour ce PV.';
        }
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Erreur lors du chargement de l\'audit:', err);
        this.auditResult = null;
        this.showAudit = false;
        this.error = 'Erreur lors de la récupération de l\'audit. Vérifiez que ce PV existe.';
        this.loading = false;
      }
    });
  }

  viewAudit() {
    if (!this.auditResult) {
      this.loadAudit();
    } else {
      this.showAudit = true;
    }
  }

  downloadPV() {
    if (this.auditResult?.downloadUrl) {
      window.open(this.auditResult.downloadUrl, '_blank');
    }
  }

  isValid(): boolean {
    return this.auditResult && !this.auditResult.divergenceDetected;
  }

  formatHash(hash: string, truncate: boolean = true): string {
    if (!hash) return '';
    if (truncate) {
      return hash.substring(0, 20) + '...' + hash.substring(hash.length - 8);
    }
    return hash;
  }

  formatDate(date: string | Date): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }

  formatNumber(num: number): string {
    return Number(num || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  getStatusClass(): string {
    if (!this.auditResult) return '';
    return this.auditResult.divergenceDetected ? 'status-corrupted' : 'status-valid';
  }

  getSeverityColor(): string {
    if (!this.auditResult) return '';
    return this.auditResult.divergenceDetected ? 'severity-critical' : 'severity-none';
  }

  getVoteGap(candidate: any): number {
    return Math.abs((candidate?.blockchainVotes || 0) - (candidate?.officialVotes || 0));
  }

  reportAnomaly() {
    window.alert('Signaler cette divergence au responsable CENI');
  }

  reset() {
    this.showAudit = false;
    this.pvNumber = '';
    this.verificationResult = null;
    this.auditResult = null;
    this.error = '';
  }
}
