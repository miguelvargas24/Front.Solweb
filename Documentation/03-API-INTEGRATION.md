# Integración API - Frontend con Backend

**Última actualización:** 3 de Diciembre, 2025

---

## 🔗 Configuración de Conexión

### URLs Base

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  apiTimeout: 30000,
  tokenKey: 'auth_token',
  refreshTokenKey: 'refresh_token',
};

// src/environments/environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.solucionesweb.com/api',
  apiTimeout: 30000,
  tokenKey: 'auth_token',
  refreshTokenKey: 'refresh_token',
};
```

---

## 📡 Endpoints del Backend

### 1. **Autenticación** (`/api/auth`)

| Método | Endpoint         | Descripción            | Request Body      | Response       |
| ------ | ---------------- | ---------------------- | ----------------- | -------------- |
| POST   | `/auth/login`    | Login de usuario       | `LoginDto`        | `AuthResponse` |
| POST   | `/auth/register` | Registro de usuario    | `RegisterDto`     | `User`         |
| POST   | `/auth/logout`   | Cerrar sesión          | -                 | `void`         |
| GET    | `/auth/me`       | Obtener usuario actual | -                 | `User`         |
| POST   | `/auth/refresh`  | Refrescar token        | `RefreshTokenDto` | `AuthResponse` |

**DTOs:**

```typescript
interface LoginDto {
  email: string;
  password: string;
}

interface RegisterDto {
  name: string;
  email: string;
  password: string;
  role?: string;
}

interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
  expiresIn: number;
}
```

---

### 2. **Usuarios** (`/api/users`)

| Método | Endpoint             | Descripción        | Auth | Roles       |
| ------ | -------------------- | ------------------ | ---- | ----------- |
| GET    | `/users`             | Listar usuarios    | ✅   | ADMIN       |
| GET    | `/users/{id}`        | Obtener usuario    | ✅   | ADMIN       |
| POST   | `/users`             | Crear usuario      | ✅   | ADMIN       |
| PUT    | `/users/{id}`        | Actualizar usuario | ✅   | ADMIN, SELF |
| DELETE | `/users/{id}`        | Eliminar usuario   | ✅   | ADMIN       |
| GET    | `/users/role/{role}` | Usuarios por rol   | ✅   | ADMIN       |

**Modelo:**

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
}

enum UserRole {
  ADMIN = 'ADMIN',
  COORDINATOR = 'COORDINATOR',
  OPERATOR = 'OPERATOR',
  DONOR = 'DONOR',
  BENEFICIARY = 'BENEFICIARY',
}

enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}
```

---

### 3. **Donantes** (`/api/donors`)

| Método | Endpoint                 | Descripción            | Auth | Roles                    |
| ------ | ------------------------ | ---------------------- | ---- | ------------------------ |
| GET    | `/donors`                | Listar donantes        | ✅   | ALL                      |
| GET    | `/donors/{id}`           | Obtener donante        | ✅   | ALL                      |
| POST   | `/donors`                | Registrar donante      | ✅   | ADMIN, COORDINATOR       |
| PUT    | `/donors/{id}`           | Actualizar donante     | ✅   | ADMIN, COORDINATOR, SELF |
| DELETE | `/donors/{id}`           | Eliminar donante       | ✅   | ADMIN                    |
| GET    | `/donors/{id}/donations` | Donaciones del donante | ✅   | ALL                      |

**Modelo:**

```typescript
interface Donor {
  id: number;
  type: DonorType;
  name: string;
  documentType: DocumentType;
  documentNumber: string;
  email: string;
  phone: string;
  address: string;
  legalRepresentative?: string;
  status: DonorStatus;
  totalDonations: number;
  createdAt: Date;
}

enum DonorType {
  PUBLIC_ENTITY = 'PUBLIC_ENTITY',
  PRIVATE_ENTITY = 'PRIVATE_ENTITY',
  LEGAL_PERSON = 'LEGAL_PERSON',
  NATURAL_PERSON = 'NATURAL_PERSON',
}

enum DocumentType {
  DNI = 'DNI',
  RUC = 'RUC',
  PASSPORT = 'PASSPORT',
}

enum DonorStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}
```

---

### 4. **Beneficiarios** (`/api/beneficiaries`)

| Método | Endpoint                      | Descripción              | Auth | Roles                    |
| ------ | ----------------------------- | ------------------------ | ---- | ------------------------ |
| GET    | `/beneficiaries`              | Listar beneficiarios     | ✅   | ALL                      |
| GET    | `/beneficiaries/{id}`         | Obtener beneficiario     | ✅   | ALL                      |
| POST   | `/beneficiaries`              | Registrar beneficiario   | ✅   | ADMIN, COORDINATOR       |
| PUT    | `/beneficiaries/{id}`         | Actualizar beneficiario  | ✅   | ADMIN, COORDINATOR, SELF |
| DELETE | `/beneficiaries/{id}`         | Eliminar beneficiario    | ✅   | ADMIN                    |
| GET    | `/beneficiaries/{id}/history` | Historial de recepciones | ✅   | ALL                      |
| PUT    | `/beneficiaries/{id}/verify`  | Verificar beneficiario   | ✅   | ADMIN, COORDINATOR       |

**Modelo:**

```typescript
interface Beneficiary {
  id: number;
  type: BeneficiaryType;
  name: string;
  documentType: DocumentType;
  documentNumber: string;
  email: string;
  phone: string;
  address: string;
  members: number;
  economicSituation: string;
  specificNeeds?: string;
  status: BeneficiaryStatus;
  verified: boolean;
  totalReceived: number;
  createdAt: Date;
}

enum BeneficiaryType {
  PERSON = 'PERSON',
  FAMILY = 'FAMILY',
  ORGANIZATION = 'ORGANIZATION',
}

enum BeneficiaryStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}
```

---

### 5. **Alimentos/Productos** (`/api/products`)

| Método | Endpoint               | Descripción           | Auth | Roles              |
| ------ | ---------------------- | --------------------- | ---- | ------------------ |
| GET    | `/products`            | Listar productos      | ✅   | ALL                |
| GET    | `/products/{id}`       | Obtener producto      | ✅   | ALL                |
| GET    | `/products/available`  | Productos disponibles | ✅   | ALL                |
| GET    | `/products/categories` | Categorías            | ✅   | ALL                |
| GET    | `/products/expiring`   | Próximos a vencer     | ✅   | ADMIN, COORDINATOR |
| POST   | `/products`            | Crear producto        | ✅   | ADMIN              |
| PUT    | `/products/{id}`       | Actualizar producto   | ✅   | ADMIN              |
| DELETE | `/products/{id}`       | Eliminar producto     | ✅   | ADMIN              |

**Modelo:**

```typescript
interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  description?: string;
  nutritionalValue?: string;
  storageConditions?: string;
  weight?: number;
  volume?: number;
  unitOfMeasure: UnitOfMeasure;
  lot?: string;
  availableQuantity: number;
  createdAt: Date;
}

enum ProductCategory {
  PERISHABLE = 'PERISHABLE',
  NON_PERISHABLE = 'NON_PERISHABLE',
  CANNED = 'CANNED',
  BEVERAGES = 'BEVERAGES',
  PACKAGED = 'PACKAGED',
  PREPARED = 'PREPARED',
}

enum UnitOfMeasure {
  KG = 'KG',
  GRAM = 'GRAM',
  LITER = 'LITER',
  UNIT = 'UNIT',
  PACKAGE = 'PACKAGE',
}
```

---

### 6. **Donaciones** (`/api/donations`)

| Método | Endpoint                     | Descripción         | Auth | Roles              |
| ------ | ---------------------------- | ------------------- | ---- | ------------------ |
| GET    | `/donations`                 | Listar donaciones   | ✅   | ALL                |
| GET    | `/donations/{id}`            | Obtener donación    | ✅   | ALL                |
| POST   | `/donations`                 | Crear donación      | ✅   | DONOR, COORDINATOR |
| PUT    | `/donations/{id}`            | Actualizar donación | ✅   | COORDINATOR        |
| DELETE | `/donations/{id}`            | Eliminar donación   | ✅   | ADMIN              |
| PUT    | `/donations/{id}/approve`    | Aprobar donación    | ✅   | COORDINATOR, ADMIN |
| PUT    | `/donations/{id}/reject`     | Rechazar donación   | ✅   | COORDINATOR, ADMIN |
| GET    | `/donations/status/{status}` | Por estado          | ✅   | ALL                |
| GET    | `/donations/donor/{donorId}` | Por donante         | ✅   | ALL                |

**Modelo:**

```typescript
interface Donation {
  id: number;
  donor: Donor;
  product: Product;
  quantity: number;
  unitOfMeasure: UnitOfMeasure;
  expirationDate?: Date;
  donationDate: Date;
  status: DonationStatus;
  specialConditions?: string;
  photos?: string[];
  notes?: string;
  approvedBy?: User;
  approvedAt?: Date;
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

enum DonationStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  ASSIGNED = 'ASSIGNED',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}
```

---

### 7. **Solicitudes** (`/api/requests`)

| Método | Endpoint                     | Descripción          | Auth | Roles                    |
| ------ | ---------------------------- | -------------------- | ---- | ------------------------ |
| GET    | `/requests`                  | Listar solicitudes   | ✅   | ALL                      |
| GET    | `/requests/{id}`             | Obtener solicitud    | ✅   | ALL                      |
| POST   | `/requests`                  | Crear solicitud      | ✅   | BENEFICIARY, COORDINATOR |
| PUT    | `/requests/{id}`             | Actualizar solicitud | ✅   | COORDINATOR              |
| DELETE | `/requests/{id}`             | Eliminar solicitud   | ✅   | ADMIN                    |
| PUT    | `/requests/{id}/approve`     | Aprobar solicitud    | ✅   | COORDINATOR, ADMIN       |
| PUT    | `/requests/{id}/reject`      | Rechazar solicitud   | ✅   | COORDINATOR, ADMIN       |
| GET    | `/requests/beneficiary/{id}` | Por beneficiario     | ✅   | ALL                      |

**Modelo:**

```typescript
interface DonationRequest {
  id: number;
  beneficiary: Beneficiary;
  productType: ProductCategory;
  quantity: number;
  reason: string;
  urgency: UrgencyLevel;
  status: RequestStatus;
  requestDate: Date;
  approvedBy?: User;
  approvedAt?: Date;
  rejectionReason?: string;
}

enum UrgencyLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  COMPLETED = 'COMPLETED',
}
```

---

### 8. **Asignaciones** (`/api/assignments`)

| Método | Endpoint                        | Descripción           | Auth | Roles              |
| ------ | ------------------------------- | --------------------- | ---- | ------------------ |
| GET    | `/assignments`                  | Listar asignaciones   | ✅   | ALL                |
| GET    | `/assignments/{id}`             | Obtener asignación    | ✅   | ALL                |
| POST   | `/assignments`                  | Crear asignación      | ✅   | COORDINATOR, ADMIN |
| PUT    | `/assignments/{id}`             | Actualizar asignación | ✅   | COORDINATOR, ADMIN |
| DELETE | `/assignments/{id}`             | Eliminar asignación   | ✅   | ADMIN              |
| GET    | `/assignments/donation/{id}`    | Por donación          | ✅   | ALL                |
| GET    | `/assignments/beneficiary/{id}` | Por beneficiario      | ✅   | ALL                |

**Modelo:**

```typescript
interface Assignment {
  id: number;
  donation: Donation;
  beneficiary: Beneficiary;
  assignedQuantity: number;
  assignedDate: Date;
  estimatedDeliveryDate: Date;
  actualDeliveryDate?: Date;
  status: AssignmentStatus;
  notes?: string;
  assignedBy: User;
}

enum AssignmentStatus {
  PENDING = 'PENDING',
  SCHEDULED = 'SCHEDULED',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}
```

---

### 9. **Entregas** (`/api/deliveries`)

| Método | Endpoint                      | Descripción         | Auth | Roles                 |
| ------ | ----------------------------- | ------------------- | ---- | --------------------- |
| GET    | `/deliveries`                 | Listar entregas     | ✅   | ALL                   |
| GET    | `/deliveries/{id}`            | Obtener entrega     | ✅   | ALL                   |
| POST   | `/deliveries`                 | Crear entrega       | ✅   | OPERATOR, COORDINATOR |
| PUT    | `/deliveries/{id}`            | Actualizar entrega  | ✅   | OPERATOR, COORDINATOR |
| PUT    | `/deliveries/{id}/complete`   | Completar entrega   | ✅   | OPERATOR              |
| PUT    | `/deliveries/{id}/fail`       | Marcar como fallida | ✅   | OPERATOR              |
| GET    | `/deliveries/assignment/{id}` | Por asignación      | ✅   | ALL                   |

**Modelo:**

```typescript
interface Delivery {
  id: number;
  assignment: Assignment;
  operator: User;
  departureDate: Date;
  deliveryDate?: Date;
  recipientSignature?: string;
  photos?: string[];
  notes?: string;
  status: DeliveryStatus;
  failureReason?: string;
}

enum DeliveryStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}
```

---

### 10. **Reportes** (`/api/reports`)

| Método | Endpoint                 | Descripción              | Auth | Roles              |
| ------ | ------------------------ | ------------------------ | ---- | ------------------ |
| GET    | `/reports/donations`     | Reporte de donaciones    | ✅   | ADMIN, COORDINATOR |
| GET    | `/reports/beneficiaries` | Reporte de beneficiarios | ✅   | ADMIN, COORDINATOR |
| GET    | `/reports/impact`        | Reporte de impacto       | ✅   | ADMIN              |
| GET    | `/reports/inventory`     | Reporte de inventario    | ✅   | ALL                |
| GET    | `/reports/expiring`      | Productos por vencer     | ✅   | ALL                |
| GET    | `/reports/kpis`          | KPIs principales         | ✅   | ADMIN, COORDINATOR |

**Query Parameters:**

```typescript
interface ReportParams {
  startDate?: string; // ISO 8601
  endDate?: string; // ISO 8601
  donorId?: number;
  beneficiaryId?: number;
  status?: string;
  format?: 'json' | 'pdf' | 'excel';
}
```

---

## 🔐 Seguridad y Autenticación

### Headers Requeridos

```typescript
// Todas las peticiones autenticadas
headers: {
  'Authorization': 'Bearer {JWT_TOKEN}',
  'Content-Type': 'application/json',
  'Accept': 'application/json'
}
```

### Manejo de Errores HTTP

```typescript
interface ErrorResponse {
  statusCode: number;
  message: string;
  error: string;
  timestamp: string;
  path: string;
}

// Códigos comunes
// 400: Bad Request - Datos inválidos
// 401: Unauthorized - No autenticado
// 403: Forbidden - Sin permisos
// 404: Not Found - Recurso no encontrado
// 409: Conflict - Conflicto de estado
// 500: Internal Server Error
```

---

## 📦 Paginación

### Request

```typescript
interface PaginationParams {
  page: number; // Página actual (0-indexed)
  size: number; // Elementos por página
  sort?: string; // Campo de ordenamiento
  order?: 'asc' | 'desc';
}
```

### Response

```typescript
interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
```

---

## 🔍 Filtrado y Búsqueda

### Query Parameters Comunes

```typescript
// Ejemplo: GET /api/donations?status=PENDING&donorId=5&startDate=2025-01-01
{
  status?: string;
  donorId?: number;
  beneficiaryId?: number;
  startDate?: string;
  endDate?: string;
  search?: string; // Búsqueda general
}
```

---

## 📝 Validaciones

### Validaciones Comunes en Requests

```typescript
// Email
email: string; // Debe ser email válido

// Contraseña
password: string; // Mín 8 caracteres, 1 mayúscula, 1 número

// Documentos
documentNumber: string; // DNI: 8 dígitos, RUC: 11 dígitos

// Fechas
date: string; // ISO 8601 format (YYYY-MM-DD)

// Números
quantity: number; // > 0
```

---

## 🚀 Ejemplo de Implementación en Frontend

### Service completo de Donaciones

```typescript
// donations.service.ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '@core/services/api.service';
import { Donation, DonationStatus } from '@core/models';

@Injectable()
export class DonationsService {
  private endpoint = '/donations';

  constructor(private api: ApiService) {}

  getDonations(params?: PaginationParams): Observable<PageResponse<Donation>> {
    return this.api.get<PageResponse<Donation>>(this.endpoint, { params });
  }

  getDonation(id: number): Observable<Donation> {
    return this.api.get<Donation>(`${this.endpoint}/${id}`);
  }

  createDonation(donation: CreateDonationDto): Observable<Donation> {
    return this.api.post<Donation>(this.endpoint, donation);
  }

  updateDonation(id: number, donation: UpdateDonationDto): Observable<Donation> {
    return this.api.put<Donation>(`${this.endpoint}/${id}`, donation);
  }

  approveDonation(id: number): Observable<Donation> {
    return this.api.put<Donation>(`${this.endpoint}/${id}/approve`, {});
  }

  rejectDonation(id: number, reason: string): Observable<Donation> {
    return this.api.put<Donation>(`${this.endpoint}/${id}/reject`, { reason });
  }

  getDonationsByStatus(status: DonationStatus): Observable<Donation[]> {
    return this.api.get<Donation[]>(`${this.endpoint}/status/${status}`);
  }
}
```

---

**Documento creado para**: Integración Frontend-Backend  
**Proyecto**: Proyecto-SolucionesWeb  
**Backend**: Spring Boot 3.5.7 (Puerto 8080)  
**Frontend**: Angular 20.3.10 (Puerto 4200)
