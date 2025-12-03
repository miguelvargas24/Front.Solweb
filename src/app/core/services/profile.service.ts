import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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

    // Solo lectura - Los perfiles son fijos
    getAllProfiles(): Observable<Profile[]> {
        return this.http.get<Profile[]>(this.apiUrl);
    }

    getProfileById(id: number): Observable<Profile> {
        return this.http.get<Profile>(`${this.apiUrl}/${id}`);
    }

    // Métodos de creación, actualización y eliminación removidos
    // Los perfiles son fijos y se gestionan desde el backend
}
