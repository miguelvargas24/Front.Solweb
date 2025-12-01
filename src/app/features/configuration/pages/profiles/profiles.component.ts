import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
// Componente de Perfiles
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
    private cdr = inject(ChangeDetectorRef);

    profiles: Profile[] = [];
    loading = true;

    // Modal variables
    isVisible = false;
    isConfirmLoading = false;

    // Form model
    newProfile: Profile = {
        idProfile: 0,
        name: '',
        description: ''
    };

    ngOnInit(): void {
        this.loadData();
    }

    showModal(): void {
        this.isVisible = true;
    }

    handleOk(): void {
        this.isConfirmLoading = true;
        this.profileService.createProfile(this.newProfile).subscribe({
            next: () => {
                this.isVisible = false;
                this.isConfirmLoading = false;
                this.loadData();
                // Reset form
                this.newProfile = { idProfile: 0, name: '', description: '' };
            },
            error: () => {
                this.isConfirmLoading = false;
            }
        });
    }

    handleCancel(): void {
        this.isVisible = false;
    }

    deleteProfile(id: number): void {
        this.profileService.deleteProfile(id).subscribe({
            next: () => {
                this.loadData();
            }
        });
    }

    loadData(): void {
        this.loading = true;
        this.profileService.getAllProfiles().subscribe({
            next: (data) => {
                this.profiles = data;
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.loading = false;
            }
        });
    }
}
