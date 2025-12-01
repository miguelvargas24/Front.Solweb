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

    getAllProfiles(): Observable<Profile[]> {
        return this.http.get<Profile[]>(this.apiUrl);
    }

    getProfileById(id: number): Observable<Profile> {
        return this.http.get<Profile>(`${this.apiUrl}/${id}`);
    }

    createProfile(profile: Profile): Observable<Profile> {
        return this.http.post<Profile>(this.apiUrl, profile);
    }

    updateProfile(id: number, profile: Profile): Observable<Profile> {
        return this.http.put<Profile>(`${this.apiUrl}/${id}`, profile);
    }

    deleteProfile(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
