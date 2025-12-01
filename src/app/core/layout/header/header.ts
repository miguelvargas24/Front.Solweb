import { Component, EventEmitter, Input, Output, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { SharedModule } from '../../../shared/shared-module';
import { User } from '../../models/user';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [SharedModule, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {
  @Input() isCollapsed = false;
  @Output() isCollapsedChange = new EventEmitter<boolean>();
  
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  currentUser: User | null = null;
  isDarkMode = false;

  ngOnInit(): void {
    // Solo acceder a localStorage en el navegador
    if (isPlatformBrowser(this.platformId)) {
      const userString = localStorage.getItem('currentUser');
      if (userString) {
        this.currentUser = JSON.parse(userString);
      }
      // Cargar preferencia de dark mode
      const darkMode = localStorage.getItem('darkMode');
      this.isDarkMode = darkMode === 'true';
    }
  }

  toggleCollapsed(): void {
    this.isCollapsed = !this.isCollapsed;
    this.isCollapsedChange.emit(this.isCollapsed);
  }

  toggleDarkMode(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('darkMode', this.isDarkMode.toString());
    }
    // Aquí puedes agregar lógica para cambiar el tema
  }

  logout(): void {
    // Solo acceder a localStorage en el navegador
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('currentUser');
    }
    this.router.navigate(['/login']);
  }
}
