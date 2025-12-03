import { Component, OnInit, inject, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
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
    styleUrl: './users.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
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
    isViewMode = false;
    isEditMode = false;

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
                this.cdr.markForCheck();
            },
            error: () => {
                this.loading = false;
                this.cdr.markForCheck();
            }
        });
    }

    loadProfiles(): void {
        this.profileService.getAllProfiles().subscribe({
            next: (data) => {
                this.profiles = data;
                this.cdr.markForCheck();
            },
            error: (err) => {
                console.error('Error al cargar perfiles:', err);
                this.cdr.markForCheck();
            }
        });
    }

    onPageIndexChange(index: number): void {
        this.pageIndex = index;
        this.loadData();
    }

    showModal(): void {
        this.isEditMode = false;
        this.isViewMode = false;
        this.newUser = { idUser: 0, name: '', email: '', password: '', active: true, profile: undefined };
        this.lastName = '';
        this.isVisible = true;
    }

    showEditModal(user: User): void {
        this.isEditMode = true;
        this.isViewMode = false;
        const nameParts = user.name.split(' ');
        this.newUser = {
            ...user,
            name: nameParts[0] || '',
            password: '' // No mostrar la contraseña actual
        };
        this.lastName = nameParts.slice(1).join(' ') || '';
        this.isVisible = true;
    }

    showViewModal(user: User): void {
        console.log('showViewModal called with user:', user);
        this.isViewMode = true;
        this.isEditMode = false;
        const nameParts = user.name.split(' ');
        this.newUser = { ...user, name: nameParts[0] || '' };
        this.lastName = nameParts.slice(1).join(' ') || '';
        this.isVisible = true;
    }

    handleOk(): void {
        if (this.isViewMode) {
            this.handleCancel();
            return;
        }

        // Evitar múltiples clicks
        if (this.isConfirmLoading) {
            return;
        }

        this.isConfirmLoading = true;

        // Combinar nombre y apellidos si existen
        const fullName = this.lastName ? `${this.newUser.name} ${this.lastName}`.trim() : this.newUser.name;
        const userData = { ...this.newUser, name: fullName };

        if (this.isEditMode) {
            // Si no hay contraseña nueva, no la enviamos
            if (!userData.password) {
                delete userData.password;
            }

            this.userService.updateUser(userData.idUser, userData).subscribe({
                next: (updatedUser) => {
                    // Actualizar solo el usuario modificado en el array
                    const index = this.users.findIndex(u => u.idUser === updatedUser.idUser);
                    if (index !== -1) {
                        this.users[index] = updatedUser;
                    }
                    this.isVisible = false;
                    this.isConfirmLoading = false;
                    this.resetForm();
                    this.cdr.markForCheck();
                },
                error: () => {
                    this.isConfirmLoading = false;
                    this.cdr.markForCheck();
                }
            });
        } else {
            this.userService.createUser(userData).subscribe({
                next: () => {
                    this.isVisible = false;
                    this.isConfirmLoading = false;
                    this.resetForm();
                    // Solo recargar si estamos en la última página
                    this.loadData();
                    this.cdr.markForCheck();
                },
                error: () => {
                    this.isConfirmLoading = false;
                    this.cdr.markForCheck();
                }
            });
        }
    }

    private resetForm(): void {
        this.newUser = { idUser: 0, name: '', email: '', password: '', active: true, profile: undefined };
        this.lastName = '';
        this.isEditMode = false;
        this.isViewMode = false;
    }

    handleCancel(): void {
        this.isVisible = false;
        this.resetForm();
    }

    getModalTitle(): string {
        if (this.isViewMode) return 'Ver Usuario';
        if (this.isEditMode) return 'Editar Usuario';
        return 'Registro Usuario';
    }

    deleteUser(id: number): void {
        // Evitar múltiples clicks durante delete
        if (this.loading) {
            return;
        }

        this.userService.deleteUser(id).subscribe({
            next: () => {
                // Remover del array sin recargar toda la página
                this.users = this.users.filter(u => u.idUser !== id);
                this.total = this.total - 1;
                this.cdr.markForCheck();
            },
            error: (err) => {
                console.error('Error deleting user:', err);
                this.cdr.markForCheck();
            }
        });
    }

    // TrackBy function para optimizar rendimiento de la tabla
    trackByUserId(index: number, user: User): number {
        return user.idUser;
    }
}
