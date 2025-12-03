import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SharedModule } from '../../../shared/shared-module';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [SharedModule, RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  @Input() isCollapsed = false;
  private authService = inject(AuthService);

  // Métodos para verificar acceso a módulos
  canAccessDashboard(): boolean {
    const permissions = this.authService.getUserPermissions();
    // Si no hay permisos cargados, mostrar todo (fallback temporal)
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Dashboard');
  }

  canAccessSeguridad(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Seguridad');
  }

  canAccessUsuarios(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Usuarios');
  }

  canAccessPerfiles(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Perfiles');
  }

  canAccessRegistros(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Registros');
  }

  canAccessDonantes(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Donantes');
  }

  canAccessBeneficiarios(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Beneficiarios');
  }

  canAccessAlimentos(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Alimentos');
  }

  canAccessOperaciones(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Operaciones');
  }

  canAccessDonaciones(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Donaciones');
  }

  canAccessDistribuciones(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Distribuciones');
  }

  canAccessInventario(): boolean {
    const permissions = this.authService.getUserPermissions();
    if (permissions.length === 0) return true;
    return this.authService.hasModuleAccess('Inventario');
  }
}
