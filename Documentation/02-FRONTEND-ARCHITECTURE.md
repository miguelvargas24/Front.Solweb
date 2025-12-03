# Arquitectura del Frontend - Sistema de Donaciones

**Última actualización:** 3 de Diciembre, 2025

---

## 🏗️ Arquitectura General

```
┌─────────────────────────────────────────────────────────────────┐
│                        NAVEGADOR / BROWSER                       │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     ANGULAR APPLICATION                          │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐   │
│  │                    APP COMPONENT                        │   │
│  │                   (RouterOutlet)                        │   │
│  └────────────────────────────────────────────────────────┘   │
│                              │                                   │
│     ┌────────────────────────┼────────────────────────┐        │
│     │                        │                        │         │
│     ▼                        ▼                        ▼         │
│  ┌──────┐              ┌──────────┐            ┌──────────┐   │
│  │ CORE │              │ FEATURES │            │  SHARED  │   │
│  │      │◄─────────────┤          │───────────►│          │   │
│  └──────┘              └──────────┘            └──────────┘   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    HTTP CLIENT (REST API)                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SPRING BOOT BACKEND                           │
│                    http://localhost:8080                         │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📁 Estructura de Carpetas

```
src/
├── app/
│   ├── app.ts                    # Root component
│   ├── app.routes.ts             # Rutas principales
│   ├── app.config.ts             # Configuración global
│   │
│   ├── core/                     # Módulo Core (singleton)
│   │   ├── models/               # Modelos de datos
│   │   │   ├── user.ts
│   │   │   ├── response.ts
│   │   │   ├── donation.ts
│   │   │   └── beneficiary.ts
│   │   │
│   │   ├── services/             # Servicios core
│   │   │   ├── api.ts           # Servicio API base
│   │   │   ├── http.ts          # HTTP wrapper
│   │   │   ├── auth.ts          # Autenticación
│   │   │   └── storage.ts       # LocalStorage helper
│   │   │
│   │   ├── interceptors/         # HTTP Interceptors
│   │   │   ├── auth.interceptor.ts
│   │   │   └── error.interceptor.ts
│   │   │
│   │   ├── guards/               # Route guards
│   │   │   ├── auth.guard.ts
│   │   │   └── role.guard.ts
│   │   │
│   │   └── layout/               # Componentes de layout
│   │       ├── header/
│   │       ├── footer/
│   │       └── sidebar/
│   │
│   ├── features/                 # Módulos por característica
│   │   ├── auth/                 # Autenticación
│   │   │   ├── pages/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   └── services/
│   │   │       └── auth.ts
│   │   │
│   │   ├── dashboard/            # Dashboard principal
│   │   │   ├── pages/
│   │   │   │   └── dashboard-page/
│   │   │   └── services/
│   │   │
│   │   ├── donations/            # Gestión de donaciones
│   │   │   ├── pages/
│   │   │   │   ├── donation-list/
│   │   │   │   ├── donation-form/
│   │   │   │   └── donation-detail/
│   │   │   ├── components/
│   │   │   ├── models/
│   │   │   └── services/
│   │   │
│   │   ├── beneficiaries/        # Gestión de beneficiarios
│   │   │   ├── pages/
│   │   │   ├── components/
│   │   │   ├── models/
│   │   │   └── services/
│   │   │
│   │   ├── products/             # Inventario de alimentos
│   │   │   ├── pages/
│   │   │   │   ├── product-list/
│   │   │   │   └── product-detail/
│   │   │   ├── components/
│   │   │   │   └── product-card/
│   │   │   ├── models/
│   │   │   └── services/
│   │   │
│   │   ├── requests/             # Solicitudes de beneficiarios
│   │   │   ├── pages/
│   │   │   ├── components/
│   │   │   └── services/
│   │   │
│   │   ├── deliveries/           # Entregas
│   │   │   ├── pages/
│   │   │   ├── components/
│   │   │   └── services/
│   │   │
│   │   └── reports/              # Reportes y estadísticas
│   │       ├── pages/
│   │       ├── components/
│   │       └── services/
│   │
│   └── shared/                   # Componentes compartidos
│       ├── components/
│       │   ├── button/
│       │   ├── input/
│       │   ├── loader/
│       │   ├── modal/
│       │   ├── table/
│       │   ├── card/
│       │   └── form-field/
│       ├── directives/
│       └── pipes/
│
├── assets/                       # Recursos estáticos
│   ├── images/
│   ├── icons/
│   └── i18n/
│
└── environments/                 # Configuración por ambiente
    ├── environment.ts
    └── environment.prod.ts
```

---

## 🔧 Módulo Core

### Propósito

Contiene servicios singleton, modelos de datos compartidos y funcionalidad central que se usa en toda la aplicación.

### Características

- Se importa **una sola vez** en `app.config.ts`
- No se importa en módulos de features
- Contiene servicios con `providedIn: 'root'`

### Componentes Clave

#### 1. **API Service**

```typescript
// src/app/core/services/api.ts
@Injectable({ providedIn: 'root' })
export class ApiService {
  private apiUrl = environment.apiUrl; // http://localhost:8080/api

  get<T>(endpoint: string): Observable<T>;
  post<T>(endpoint: string, body: any): Observable<T>;
  put<T>(endpoint: string, body: any): Observable<T>;
  delete<T>(endpoint: string): Observable<T>;
}
```

#### 2. **Auth Service**

```typescript
// src/app/core/services/auth.ts
@Injectable({ providedIn: 'root' })
export class AuthService {
  login(credentials: LoginDto): Observable<AuthResponse>;
  logout(): void;
  isAuthenticated(): boolean;
  getCurrentUser(): User | null;
  getToken(): string | null;
  hasRole(role: string): boolean;
}
```

#### 3. **HTTP Interceptor**

```typescript
// src/app/core/interceptors/auth.interceptor.ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
  }
  return next(req);
};
```

#### 4. **Auth Guard**

```typescript
// src/app/core/guards/auth.guard.ts
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
```

---

## 🎯 Módulo Features

### Propósito

Cada feature es un módulo independiente que representa una funcionalidad específica del negocio.

### Características

- Lazy loading cuando sea posible
- Cada feature tiene su propia carpeta de routing
- Servicios específicos del feature (no singleton)
- Componentes y modelos propios

### Features Principales

#### 1. **Auth Feature**

- Login
- Registro
- Recuperación de contraseña

#### 2. **Dashboard Feature**

- Vista general de métricas
- Accesos rápidos
- Notificaciones

#### 3. **Donations Feature**

- Listar donaciones
- Crear donación
- Aprobar/Rechazar donación
- Ver detalle de donación

#### 4. **Products Feature**

- Inventario de alimentos
- Categorías
- Disponibilidad
- Caducidad

#### 5. **Beneficiaries Feature**

- Registro de beneficiarios
- Perfil de beneficiario
- Historial

#### 6. **Requests Feature**

- Solicitudes pendientes
- Evaluar solicitudes
- Asignar donaciones

#### 7. **Deliveries Feature**

- Programar entregas
- Tracking
- Confirmaciones

#### 8. **Reports Feature**

- Estadísticas
- Exportar reportes
- Gráficos

---

## 🔄 Flujo de Datos

```
┌─────────────────┐
│   COMPONENT     │
│   (Página)      │
└────────┬────────┘
         │
         │ 1. Llama método
         ▼
┌─────────────────┐
│ FEATURE SERVICE │
│ (donacion.svc)  │
└────────┬────────┘
         │
         │ 2. Usa servicio core
         ▼
┌─────────────────┐
│   API SERVICE   │
│   (Core)        │
└────────┬────────┘
         │
         │ 3. HTTP Request
         ▼
┌─────────────────┐
│  INTERCEPTOR    │
│  (Add token)    │
└────────┬────────┘
         │
         │ 4. Request con Auth
         ▼
┌─────────────────┐
│     BACKEND     │
│   (Spring Boot) │
└────────┬────────┘
         │
         │ 5. Response
         ▼
┌─────────────────┐
│   COMPONENT     │
│   (Actualiza)   │
└─────────────────┘
```

---

## 🎨 Componentes Shared

### Propósito

Componentes reutilizables en toda la aplicación.

### Componentes Disponibles

1. **Button**: Botones estilizados con variantes
2. **Input**: Campos de entrada con validación
3. **Loader**: Spinner de carga
4. **Modal**: Diálogos modales
5. **Table**: Tablas con paginación y filtros
6. **Card**: Tarjetas de contenido
7. **Form Field**: Wrapper para campos de formulario

---

## 🔐 Autenticación y Autorización

### Flujo de Login

```
1. Usuario ingresa credenciales
   ↓
2. AuthService.login() envía POST /api/auth/login
   ↓
3. Backend valida y retorna JWT token
   ↓
4. Frontend guarda token en localStorage
   ↓
5. Redirect a dashboard según rol
```

### Protección de Rutas

```typescript
// app.routes.ts
export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard], // Protegida
  },
  {
    path: 'donations',
    loadChildren: () => import('./features/donations/...'),
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN', 'COORDINATOR'] },
  },
];
```

---

## 📡 Comunicación con Backend

### Configuración de Environment

```typescript
// environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  apiTimeout: 30000,
};

// environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.solucionesweb.com/api',
  apiTimeout: 30000,
};
```

### Ejemplo de Uso

```typescript
// donations.service.ts
@Injectable()
export class DonationsService {
  constructor(private api: ApiService) {}

  getDonations(): Observable<Donation[]> {
    return this.api.get<Donation[]>('/donations');
  }

  createDonation(data: CreateDonationDto): Observable<Donation> {
    return this.api.post<Donation>('/donations', data);
  }

  approveDonation(id: number): Observable<Donation> {
    return this.api.put<Donation>(`/donations/${id}/approve`, {});
  }
}
```

---

## 🎯 Patrones de Diseño Utilizados

### 1. **Standalone Components**

Angular 16+ sin NgModules tradicionales.

### 2. **Dependency Injection**

Servicios inyectables en toda la aplicación.

### 3. **Observable Pattern (RxJS)**

Para manejo asíncrono de datos.

### 4. **Reactive Forms**

Formularios con validación reactiva.

### 5. **Lazy Loading**

Carga diferida de módulos de features.

### 6. **Repository Pattern**

Servicios como repositorios de datos.

### 7. **Interceptor Pattern**

Para modificar requests/responses HTTP.

---

## 📊 Estado de la Aplicación

### Manejo de Estado

- **Local State**: Signals de Angular
- **Shared State**: Servicios con BehaviorSubject
- **Server State**: Observable + RxJS

### Ejemplo de Estado Compartido

```typescript
// auth.service.ts
@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  setCurrentUser(user: User) {
    this.currentUserSubject.next(user);
  }
}
```

---

## 🛠️ Herramientas y Tecnologías

- **Framework**: Angular 20.3.10
- **UI Library**: ng-zorro-antd (Ant Design)
- **HTTP Client**: Angular HttpClient
- **Formularios**: Reactive Forms
- **Routing**: Angular Router
- **State**: Signals + RxJS
- **Build**: Vite
- **SSR**: Angular Universal

---

## 📝 Convenciones de Código

### Nomenclatura

- **Componentes**: PascalCase (`DonationListComponent`)
- **Servicios**: PascalCase con sufijo Service (`DonationsService`)
- **Interfaces**: PascalCase (`Donation`, `User`)
- **Variables**: camelCase (`currentUser`, `donationList`)
- **Constantes**: UPPER_SNAKE_CASE (`API_URL`, `MAX_RETRIES`)

### Estructura de Componentes

```typescript
@Component({
  selector: 'app-component-name',
  templateUrl: './component.html',
  styleUrl: './component.css',
  standalone: true,
  imports: [CommonModule, ...]
})
export class ComponentNameComponent implements OnInit {
  // 1. Propiedades públicas
  public title = 'Title';

  // 2. Propiedades privadas
  private data: any;

  // 3. Constructor con DI
  constructor(private service: Service) {}

  // 4. Lifecycle hooks
  ngOnInit() {}

  // 5. Métodos públicos
  public doSomething() {}

  // 6. Métodos privados
  private helperMethod() {}
}
```

---

## 🚀 Próximos Pasos

1. ✅ Implementar servicios HTTP en Core
2. ✅ Definir interfaces de modelos
3. ✅ Crear interceptores
4. ✅ Implementar guards
5. ✅ Desarrollar features de Donations
6. ✅ Desarrollar features de Beneficiaries
7. ✅ Crear módulo de Reports
8. ✅ Implementar tests unitarios

---

**Documento creado para**: Proyecto-SolucionesWeb Frontend  
**Framework**: Angular 20.3.10  
**Propósito**: Documentar la arquitectura técnica del frontend
