# Diagrama de Relación de Clases - Frontend Angular

## Fecha: 12 de Noviembre, 2025

## Estructura General del Proyecto

```mermaid
classDiagram
    %% ========================================
    %% CORE LAYER - Modelos
    %% ========================================
    class User {
        <<interface>>
    }

    class Response {
        <<interface>>
    }

    %% ========================================
    %% CORE LAYER - Servicios
    %% ========================================
    class Auth {
        <<service>>
        +providedIn: root
    }

    class Api {
        <<service>>
        +providedIn: root
    }

    class Http {
        <<service>>
        +providedIn: root
    }

    %% ========================================
    %% CORE LAYER - Layout Components
    %% ========================================
    class Header {
        <<component>>
        +selector: app-header
        +templateUrl: header.html
        +styleUrl: header.css
    }

    class Footer {
        <<component>>
        +selector: app-footer
        +templateUrl: footer.html
        +styleUrl: footer.css
    }

    class Sidebar {
        <<component>>
        +selector: app-sidebar
        +templateUrl: sidebar.html
        +styleUrl: sidebar.css
    }

    class Guards {
        <<component>>
        +selector: app-guards
        +templateUrl: guards.html
        +styleUrl: guards.css
    }

    %% ========================================
    %% FEATURES - Auth Module
    %% ========================================
    class AuthService {
        <<service>>
        +providedIn: root
    }

    class Login {
        <<component>>
        +selector: app-login
        -fb: NonNullableFormBuilder
        -router: Router
        -message: NzMessageService
        +validateForm: FormGroup
        +passwordVisible: boolean
        +loading: boolean
        +submitForm(): void
    }

    class Register {
        <<component>>
        +selector: app-register
        +templateUrl: register.html
        +styleUrl: register.css
    }

    %% ========================================
    %% FEATURES - Dashboard Module
    %% ========================================
    class DashboardService {
        <<service>>
        +providedIn: root
    }

    class DashboardPage {
        <<component>>
        +selector: app-dashboard-page
        +templateUrl: dashboard-page.html
        +styleUrl: dashboard-page.css
    }

    %% ========================================
    %% FEATURES - Home Module
    %% ========================================
    class HomePage {
        <<component>>
        +selector: app-home-page
        +templateUrl: home-page.html
        +styleUrl: home-page.css
    }

    %% ========================================
    %% FEATURES - Products Module
    %% ========================================
    class Product {
        <<interface>>
    }

    class ProductService {
        <<service>>
        +providedIn: root
    }

    class ProductList {
        <<component>>
        +selector: app-product-list
        +templateUrl: product-list.html
        +styleUrl: product-list.css
    }

    class ProductDetail {
        <<component>>
        +selector: app-product-detail
        +templateUrl: product-detail.html
        +styleUrl: product-detail.css
    }

    class ProductCard {
        <<component>>
        +selector: app-product-card
        +templateUrl: product-card.html
        +styleUrl: product-card.css
    }

    %% ========================================
    %% SHARED - Components
    %% ========================================
    class Button {
        <<component>>
        +selector: app-button
        +templateUrl: button.html
        +styleUrl: button.css
    }

    class Input {
        <<component>>
        +selector: app-input
        +templateUrl: input.html
        +styleUrl: input.css
    }

    class Loader {
        <<component>>
        +selector: app-loader
        +templateUrl: loader.html
        +styleUrl: loader.css
    }

    class Modal {
        <<component>>
        +selector: app-modal
        +templateUrl: modal.html
        +styleUrl: modal.css
    }

    %% ========================================
    %% ROOT COMPONENT
    %% ========================================
    class App {
        <<component>>
        +selector: app-root
        #title: Signal~string~
    }

    %% ========================================
    %% RELACIONES
    %% ========================================

    %% Servicios Core
    Api ..> Http : usa
    Auth ..> Api : usa
    Auth ..> User : gestiona
    Api ..> Response : retorna

    %% Auth Feature
    Login ..> AuthService : inyecta
    Login ..> SharedModule : importa
    Login ..> Button : usa
    Login ..> Input : usa
    Register ..> AuthService : inyecta
    AuthService ..> Auth : hereda/usa
    AuthService ..> User : gestiona

    %% Dashboard Feature
    DashboardPage ..> DashboardService : inyecta
    DashboardService ..> Api : usa

    %% Home Feature
    HomePage ..> Header : usa
    HomePage ..> Footer : usa

    %% Products Feature
    ProductList ..> ProductService : inyecta
    ProductList ..> ProductCard : contiene
    ProductDetail ..> ProductService : inyecta
    ProductCard ..> Product : usa
    ProductService ..> Api : usa
    ProductService ..> Product : gestiona

    %% Layout Components
    Header ..> Auth : usa
    Sidebar ..> Auth : usa
    Guards ..> Auth : protege

    %% Shared Components Dependencies
    Login ..> Loader : usa
    DashboardPage ..> Loader : usa
    ProductList ..> Modal : usa

    %% App Root
    App ..> RouterOutlet : usa
```

---

## Descripción de Módulos

### 🔷 Core Module

**Ubicación:** `src/app/core/`

Contiene la funcionalidad central de la aplicación que es utilizada en toda la app.

#### Modelos

- **User**: Interfaz que define la estructura de usuario
- **Response**: Interfaz genérica para respuestas de API

#### Servicios

- **Auth**: Servicio de autenticación principal
- **Api**: Servicio para comunicación con API REST
- **Http**: Servicio de bajo nivel para peticiones HTTP

#### Layout Components

- **Header**: Componente de cabecera de la aplicación
- **Footer**: Componente de pie de página
- **Sidebar**: Componente de barra lateral de navegación
- **Guards**: Componente/Guard para protección de rutas

---

### 🔷 Features Module

**Ubicación:** `src/app/features/`

Contiene las funcionalidades específicas organizadas por dominio.

#### Auth Module (`features/auth/`)

- **AuthService**: Servicio específico de autenticación
- **Login**: Componente de inicio de sesión con formulario reactivo
- **Register**: Componente de registro de usuarios

#### Dashboard Module (`features/dashboard/`)

- **DashboardService**: Servicio para datos del dashboard
- **DashboardPage**: Página principal del dashboard

#### Home Module (`features/home/`)

- **HomePage**: Página de inicio de la aplicación

#### Products Module (`features/products/`)

- **Product**: Interfaz que define la estructura de producto
- **ProductService**: Servicio para gestión de productos
- **ProductList**: Componente lista de productos
- **ProductDetail**: Componente detalle de producto
- **ProductCard**: Componente tarjeta de producto

---

### 🔷 Shared Module

**Ubicación:** `src/app/shared/`

Contiene componentes reutilizables en toda la aplicación.

#### Componentes Compartidos

- **Button**: Componente de botón reutilizable
- **Input**: Componente de entrada de texto reutilizable
- **Loader**: Componente de carga/spinner
- **Modal**: Componente de modal/diálogo

---

## Arquitectura del Proyecto

```
┌─────────────────────────────────────────────────────────┐
│                        App (Root)                        │
│                     RouterOutlet                         │
└─────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│  Core Module  │   │Features Module│   │ Shared Module │
│               │   │               │   │               │
│ - Services    │◄──┤ - Auth        │   │ - Button      │
│ - Models      │   │ - Dashboard   │   │ - Input       │
│ - Layout      │   │ - Home        │   │ - Loader      │
│ - Guards      │   │ - Products    │   │ - Modal       │
└───────────────┘   └───────────────┘   └───────────────┘
        │                   │                   ▲
        │                   └───────────────────┘
        └───────────────────────────────────────┘
```

---

## Patrones de Diseño Utilizados

### 1. **Dependency Injection**

Todos los servicios utilizan `providedIn: 'root'` para inyección de dependencias:

```typescript
@Injectable({ providedIn: 'root' })
```

### 2. **Component-Based Architecture**

Cada componente es autónomo con su plantilla y estilos:

```typescript
@Component({
  selector: 'app-component',
  templateUrl: './component.html',
  styleUrl: './component.css'
})
```

### 3. **Feature Modules**

Organización por dominios de negocio (Auth, Products, Dashboard, etc.)

### 4. **Shared Module Pattern**

Componentes reutilizables centralizados en el módulo Shared

### 5. **Service Layer Pattern**

Separación de lógica de negocio en servicios

---

## Flujo de Datos

```
Usuario
  │
  ▼
[Componente de Página]
  │
  ├──► [Servicio de Feature] ──► [Servicio Core (API)] ──► Backend
  │                                     │
  └──► [Componentes Compartidos]       ▼
                                   [Modelo de Datos]
```

---

## Tecnologías y Dependencias

- **Framework**: Angular (Standalone Components)
- **Formularios**: Reactive Forms
- **Enrutamiento**: Angular Router
- **UI Library**: ng-zorro-antd (Ant Design)
- **State Management**: Signals (Angular 16+)
- **HTTP Client**: Angular HttpClient

---

## Notas de Implementación

1. **Standalone Components**: El proyecto usa componentes standalone (sin NgModules tradicionales)
2. **Reactive Forms**: Login implementa formularios reactivos con validación
3. **Signals**: App component usa signals para estado reactivo
4. **Lazy Loading**: Estructura preparada para carga perezosa de módulos
5. **Type Safety**: Uso de interfaces para tipado fuerte

---

## Próximos Pasos Recomendados

1. ✅ Completar implementación de modelos (User, Response, Product)
2. ✅ Implementar lógica de servicios (Auth, Api, ProductService)
3. ✅ Desarrollar guards de autenticación
4. ✅ Conectar componentes con servicios backend
5. ✅ Implementar gestión de estado global si es necesario
6. ✅ Agregar tests unitarios a componentes y servicios

---

**Generado por**: GitHub Copilot  
**Proyecto**: Proyecto-SolucionesWeb (Frontend Angular)
