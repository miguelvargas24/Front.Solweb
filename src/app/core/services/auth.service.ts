import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User } from '../models/user';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface ProfilePermission {
    idProfilePermission: number;
    moduleName: string;
    canRead: boolean;
    canCreate: boolean;
    canUpdate: boolean;
    canDelete: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private http = inject(HttpClient);
    private platformId = inject(PLATFORM_ID);
    private apiUrl = 'http://localhost:8080/api/auth';

    private currentUserSubject = new BehaviorSubject<User | null>(this.getCurrentUser());
    public currentUser$ = this.currentUserSubject.asObservable();

    login(credentials: LoginRequest): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/login`, credentials).pipe(
            tap(user => {
                if (isPlatformBrowser(this.platformId)) {
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    // Guardar permisos del perfil si existen
                    if (user.profile && user.profile.permissions) {
                        localStorage.setItem('userPermissions', JSON.stringify(user.profile.permissions));
                    }
                    this.currentUserSubject.next(user);
                }
            })
        );
    }

    logout(): void {
        if (isPlatformBrowser(this.platformId)) {
            localStorage.removeItem('currentUser');
            localStorage.removeItem('userPermissions');
            this.currentUserSubject.next(null);
        }
    }

    getCurrentUser(): User | null {
        if (isPlatformBrowser(this.platformId)) {
            const userStr = localStorage.getItem('currentUser');
            return userStr ? JSON.parse(userStr) : null;
        }
        return null;
    }

    getUserPermissions(): ProfilePermission[] {
        if (isPlatformBrowser(this.platformId)) {
            const permissionsStr = localStorage.getItem('userPermissions');
            return permissionsStr ? JSON.parse(permissionsStr) : [];
        }
        return [];
    }

    hasModuleAccess(moduleName: string): boolean {
        const permissions = this.getUserPermissions();
        return permissions.some(p => p.moduleName === moduleName && p.canRead);
    }

    canCreate(moduleName: string): boolean {
        const permissions = this.getUserPermissions();
        const permission = permissions.find(p => p.moduleName === moduleName);
        return permission ? permission.canCreate : false;
    }

    canUpdate(moduleName: string): boolean {
        const permissions = this.getUserPermissions();
        const permission = permissions.find(p => p.moduleName === moduleName);
        return permission ? permission.canUpdate : false;
    }

    canDelete(moduleName: string): boolean {
        const permissions = this.getUserPermissions();
        const permission = permissions.find(p => p.moduleName === moduleName);
        return permission ? permission.canDelete : false;
    }

    getUserProfileName(): string {
        const user = this.getCurrentUser();
        return user?.profile?.name || '';
    }
}
