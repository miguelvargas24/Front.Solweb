import { Component, inject, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SharedModule } from '../../../../shared/shared-module';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [SharedModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  host: { ngSkipHydration: 'true' },
  changeDetection: ChangeDetectionStrategy.Default
})
export class Login {
  private fb = inject(NonNullableFormBuilder);
  private router = inject(Router);
  private message = inject(NzMessageService);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  validateForm: FormGroup<{
    email: FormControl<string>;
    password: FormControl<string>;
    remember: FormControl<boolean>;
  }> = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [true]
  });

  passwordVisible = false;
  loading = false;

  submitForm(): void {
    if (this.validateForm.valid) {
      this.loading = true;
      this.cdr.markForCheck();
      const { email, password } = this.validateForm.value;

      // Llamada real al backend - AuthService ahora maneja el almacenamiento
      this.authService.login({ email: email!, password: password! }).subscribe({
        next: (user) => {
          this.loading = false;
          this.message.success(`¡Bienvenido ${user.name}!`);
          this.cdr.markForCheck();

          // Redirigir según el perfil del usuario
          const profileName = user.profile?.name;

          if (profileName === 'Trabajador') {
            // Trabajador va directo a operaciones/donaciones
            this.router.navigate(['/dashboard/operaciones/donaciones']);
          } else {
            // Admin y Sub Admin van al dashboard
            this.router.navigate(['/dashboard']);
          }
        },
        error: (err: any) => {
          console.error('Error en login:', err);
          this.loading = false;
          this.message.error('Credenciales incorrectas o error de conexión');
          this.cdr.markForCheck();
        }
      });
    } else {
      Object.values(this.validateForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
      this.cdr.markForCheck();
    }
  }
}
