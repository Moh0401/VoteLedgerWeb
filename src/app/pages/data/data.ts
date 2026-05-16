import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LiveData } from '../../services/live-data';

@Component({
  selector: 'app-data',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data.html',
  styleUrls: ['./data.css']
})
export class DataComponent implements OnInit {

  analyticsData: any[] = [];

  participationRate = 0;
  totalVotes = 0;
  blockchainFrequency = 0;
  nodeEfficiency = 0;

  progressPoints: string = '';

  constructor(private liveDataService: LiveData) {}

  ngOnInit(): void {
    this.loadAnalytics();
  }

  loadAnalytics(): void {
    this.liveDataService.getAnalytics().subscribe({
      next: (response) => {

        const data = response.data;

        this.participationRate = data.participationRate;

        this.analyticsData = data.regionIndicators;

        this.totalVotes = data.totalVotes;

        this.blockchainFrequency =
            data.blockchainFrequencySeconds;

        this.nodeEfficiency =
            data.nodeEfficiency;

        this.progressPoints =
          this.generatePolylinePoints(
            data.keyIndicatorsProgress
          );
      },

      error: (err) => {
        console.error(
          'Erreur chargement analytics',
          err
        );
      }
    });
  }

  generatePolylinePoints(values: number[]): string {

    const maxHeight = 260;

    const stepX = 70;

    return values.map((value, index) => {

      const x = 60 + (index * stepX);

      const y =
        maxHeight - ((value / 100) * 220);

      return `${x},${y}`;

    }).join(' ');
  }
}