import {
  Component,
  OnInit,
  AfterViewInit,
  NgZone
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MapService } from '../../service/mapservice';

import * as L from 'leaflet';

@Component({
  selector: 'app-maps',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './maps.html',
  styleUrls: ['./maps.css']
})
export class MapsComponent
  implements OnInit, AfterViewInit {

  private map!: L.Map;

  private markers: L.Marker[] = [];

  bureaux: any[] = [];

  searchQuery: string = '';

  selectedBureau: any = null;

  constructor(
    private mapService: MapService,
    private zone: NgZone
  ) { }

  ngOnInit(): void { }

  ngAfterViewInit(): void {

    this.initMap();

    this.loadBureaux();
  }

  private initMap(): void {

    this.map = L.map('map', {
      center: [17.5707, -3.9962],
      zoom: 6,
      zoomControl: false
    });

    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      {
        attribution:
          '&copy; OpenStreetMap contributors &copy; CARTO'
      }
    ).addTo(this.map);

    setTimeout(() => {
      this.map.invalidateSize();
    }, 300);
  }

  loadBureaux(): void {

    this.mapService
      .getAllBureaux()
      .subscribe((data) => {

        this.bureaux = data;

        if (this.map) {
          this.addMarkers();
        }
      });
  }

  private addMarkers(): void {

    this.markers.forEach(marker => {
      this.map.removeLayer(marker);
    });

    this.markers = [];

    const customIcon = L.icon({
      iconUrl: 'location_on.png',
      iconSize: [38, 38],
      iconAnchor: [19, 38],
      popupAnchor: [0, -38]
    });

    this.bureaux.forEach((bureau) => {

      const marker = L.marker(
        [
          bureau.latitude,
          bureau.longitude
        ],
        {
          icon: customIcon
        }
      ).addTo(this.map);

      marker.on('click', () => {

        this.zone.run(() => {

          this.selectedBureau = bureau;

          this.map.flyTo(
            [
              bureau.latitude,
              bureau.longitude
            ],
            15,
            {
              duration: 1.2
            }
          );

        });

      });

      this.markers.push(marker);
    });
  }

  selectBureau(bureau: any): void {

    this.selectedBureau = bureau;

    this.map.flyTo(
      [
        bureau.latitude,
        bureau.longitude
      ],
      15,
      {
        duration: 1.2
      }
    );
  }

  closeDetails(): void {

    this.selectedBureau = null;
  }

  zoomIn(): void {
    this.map.zoomIn();
  }

  zoomOut(): void {
    this.map.zoomOut();
  }

  focusBureau(
    latitude: number,
    longitude: number
  ): void {

    const bureau = this.bureaux.find(
      b =>
        b.latitude === latitude &&
        b.longitude === longitude
    );

    if (bureau) {

      this.selectBureau(bureau);

    } else {

      this.map.flyTo(
        [latitude, longitude],
        15,
        {
          duration: 1.2
        }
      );
    }
  }

  onSearch(): void {

    this.mapService
      .searchBureaux(this.searchQuery)
      .subscribe((data) => {

        this.bureaux = data;

        this.addMarkers();

        if (this.bureaux.length > 0) {

          this.map.flyTo(
            [
              this.bureaux[0].latitude,
              this.bureaux[0].longitude
            ],
            12,
            {
              duration: 1.2
            }
          );
        }
      });
  }
}