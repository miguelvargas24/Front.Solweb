import { Component, OnInit, inject } from '@angular/core';
// Componente de Perfiles - SOLO LECTURA
import { SharedModule } from '../../../../shared/shared-module';
import { ProfileService, Profile } from '../../../../core/services/profile.service';

@Component({
    selector: 'app-profiles',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './profiles.component.html',
    styleUrl: './profiles.component.css'
})
export class ProfilesComponent implements OnInit {
    private profileService = inject(ProfileService);

    profiles: Profile[] = [];
    loading = true;

    // Modal variables para vista de detalles
    isVisible = false;
    selectedProfile: Profile | null = null;

    ngOnInit(): void {
        this.loadData();
    }

    showViewModal(profile: Profile): void {
        this.selectedProfile = { ...profile };
        this.isVisible = true;
    }

    handleCancel(): void {
        this.isVisible = false;
        this.selectedProfile = null;
    }

    loadData(): void {
        this.loading = true;
        this.profileService.getAllProfiles().subscribe({
            next: (data) => {
                this.profiles = data;
                this.loading = false;
            },
            error: () => {
                this.loading = false;
            }
        });
    }
}
