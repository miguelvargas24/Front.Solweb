import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
// Componente de Usuarios
import { SharedModule } from '../../../../shared/shared-module';
import { UserService } from '../../../../core/services/user.service';
import { ProfileService, Profile } from '../../../../core/services/profile.service';
import { User } from '../../../../core/models/user';

@Component({
    selector: 'app-users',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './users.component.html',
    styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
    private userService = inject(UserService);
    private profileService = inject(ProfileService);
    private cdr = inject(ChangeDetectorRef);

    users: User[] = [];
    profiles: Profile[] = [];
    loading = true;
    total = 0;
    pageIndex = 1;
    pageSize = 10;
    searchValue = '';
    lastName = '';

    // Modal variables
    isVisible = false;
    isConfirmLoading = false;

    // Form model
    newUser: User = {
        idUser: 0,
        name: '',
        email: '',
        password: '',
        active: true,
        profile: undefined
    };

    ngOnInit(): void {
        this.loadData();
        this.loadProfiles();
    }

    loadData(): void {
        this.loading = true;
        // La API usa paginación base 0, Angular usa base 1
        this.userService.getAllUsers(this.pageIndex - 1, this.pageSize).subscribe({
            next: (data) => {
                this.users = data.content;
                this.total = data.totalElements;
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.loading = false;
            }
        });
    }

    loadProfiles(): void {
        this.profileService.getAllProfiles().subscribe({
            next: (data) => {
                this.profiles = data;
            },
            error: (err) => {
                console.error('Error al cargar perfiles:', err);
            }
        });
    }

    onPageIndexChange(index: number): void {
        this.pageIndex = index;
        this.loadData();
    }

    showModal(): void {
        this.isVisible = true;
    }

    handleOk(): void {
        this.isConfirmLoading = true;
        
        // Combinar nombre y apellidos si existen
        if (this.lastName) {
            this.newUser.name = `${this.newUser.name} ${this.lastName}`.trim();
        }
        
        this.userService.createUser(this.newUser).subscribe({
            next: () => {
                this.isVisible = false;
                this.isConfirmLoading = false;
                this.loadData();
                // Reset form
                this.newUser = { idUser: 0, name: '', email: '', password: '', active: true };
                this.lastName = '';
            },
            error: () => {
                this.isConfirmLoading = false;
            }
        });
    }

    handleCancel(): void {
        this.isVisible = false;
    }

    deleteUser(id: number): void {
        this.userService.deleteUser(id).subscribe({
            next: () => {
                this.loadData();
            }
        });
    }
}
