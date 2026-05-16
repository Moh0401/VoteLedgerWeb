import { Component } from '@angular/core';
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
get currentPage(): string {
    const url = this.router.url;
    if (url.includes('accueil')) return 'accueil';
    if (url.includes('maps')) return 'maps';
    if (url.includes('data')) return 'data';
    if (url.includes('verification')) return 'verification';
    if (url.includes('audit')) return 'audit';
    return 'accueil';
  }

  constructor(private router: Router) {}
 
  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}