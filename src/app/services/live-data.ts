import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LiveData {
  getAnalytics(): Observable<any> {
    return of({
      data: {
        participationRate: 84,
        regionIndicators: [
          { region: 'Bamako', indicator: 'Taux de validation', value: 90 },
          { region: 'Sikasso', indicator: 'Taux de validation', value: 75 },
          { region: 'Kayes', indicator: 'Taux de validation', value: 85 },
          { region: 'Segou', indicator: 'Taux de validation', value: 66 },
          { region: 'Kidal', indicator: 'Taux de validation', value: 58 }
        ],
        totalVotes: 2842109,
        blockchainFrequencySeconds: 12.3,
        nodeEfficiency: 98.1,
        keyIndicatorsProgress: [0, 20, 40, 60, 80, 100]
      }
    });
  }
}
