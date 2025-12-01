import { Component, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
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
})
export class Login {
  private fb = inject(NonNullableFormBuilder);
  private router = inject(Router);
  private message = inject(NzMessageService);
  private authService = inject(AuthService);
  private platformId = inject(PLATFORM_ID);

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
      const { email, password } = this.validateForm.value;

      // Llamada real al backend
      this.authService.login({ email: email!, password: password! }).subscribe({
        next: (user) => {
          this.loading = false;
          
          // Guardar usuario en localStorage solo en el navegador
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('currentUser', JSON.stringify(user));
          }
          
          this.message.success(`¡Bienvenido ${user.name}!`);
          console.log('Usuario logueado:', user);
          
          // Redirigir al dashboard
          this.router.navigate(['/dashboard/configuration/users']);
        },
        error: (err: any) => {
          this.loading = false;
          console.error('Login error:', err);
          this.message.error('Credenciales incorrectas o error de conexión');
        }
      });
    } else {
      Object.values(this.validateForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}
