import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-topbar',
  imports: [NgIf],
  templateUrl: './topbar.html',
  styleUrls: ['./topbar.css']
})
export class TopbarComponent {
  get showChainSync(): boolean {
    return !this.router.url.includes('maps') && !this.router.url.includes('data');
  }

  constructor(private router: Router) {}
 
  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
