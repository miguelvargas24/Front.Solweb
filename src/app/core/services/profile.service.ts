import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';

export interface Profile {
    idProfile: number;
    name: string;
    description: string;
}

@Injectable({
    providedIn: 'root'
})
export class ProfileService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:8080/api/profiles';
    private profilesCache$: Observable<Profile[]> | null = null;

    // Solo lectura - Los perfiles son fijos y se cachean
    getAllProfiles(): Observable<Profile[]> {
        if (!this.profilesCache$) {
            this.profilesCache$ = this.http.get<Profile[]>(this.apiUrl).pipe(
                shareReplay(1) // Cachear el resultado y compartirlo entre suscriptores
            );
        }
        return this.profilesCache$;
    }

    getProfileById(id: number): Observable<Profile> {
        return this.http.get<Profile>(`${this.apiUrl}/${id}`);
    }

    // Método para limpiar caché si se necesita refrescar
    clearCache(): void {
        this.profilesCache$ = null;
    }

    // Métodos de creación, actualización y eliminación removidos
    // Los perfiles son fijos y se gestionan desde el backend
}
