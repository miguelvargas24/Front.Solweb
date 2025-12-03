# Lógica de Negocio - Sistema de Donaciones de Alimentos

**Última actualización:** 3 de Diciembre, 2025

---

## 📋 Descripción General del Sistema

El sistema es una plataforma digital diseñada para **gestionar donaciones de alimentos** entre diferentes actores:

### Actores Principales

1. **Donantes**

   - Entidades públicas
   - Entidades privadas
   - Personas jurídicas (empresas, fundaciones, etc.)
   - Personas naturales

2. **Beneficiarios**

   - Personas individuales
   - Familias
   - Organizaciones sin fines de lucro
   - Comunidades

3. **Administradores**
   - Personal de la empresa gestora
   - Coordinadores de donaciones
   - Supervisores

---

## 🎯 Objetivos del Sistema

1. **Facilitar la donación** de alimentos de forma eficiente y transparente
2. **Conectar donantes con beneficiarios** de manera organizada
3. **Registrar y trackear** todas las donaciones realizadas
4. **Generar reportes** sobre el impacto social
5. **Gestionar inventario** de alimentos disponibles
6. **Coordinar la logística** de entrega de donaciones

---

## 🔄 Flujo Principal del Proceso

```mermaid
graph TD
    A[Donante registra donación] --> B[Sistema valida y registra]
    B --> C[Alimentos en inventario]
    C --> D[Beneficiario solicita donación]
    D --> E[Sistema verifica elegibilidad]
    E --> F{¿Aprobado?}
    F -->|Sí| G[Asignar donación]
    F -->|No| H[Rechazar solicitud]
    G --> I[Coordinar entrega]
    I --> J[Confirmar recepción]
    J --> K[Actualizar inventario]
    K --> L[Generar reporte]
```

---

## 📦 Entidades Principales del Dominio

### 1. **Donación (Donation)**

Representa un aporte de alimentos al sistema.

**Atributos:**

- ID único
- Donante (referencia)
- Tipo de alimentos
- Cantidad
- Unidad de medida
- Fecha de donación
- Fecha de caducidad
- Estado (pendiente, aprobada, rechazada, entregada)
- Condiciones especiales (refrigeración, etc.)
- Fotos/evidencias

**Estados posibles:**

- `PENDIENTE`: Registrada pero no verificada
- `APROBADA`: Validada y disponible en inventario
- `ASIGNADA`: Asignada a un beneficiario
- `EN_TRANSITO`: En proceso de entrega
- `ENTREGADA`: Recibida por el beneficiario
- `CANCELADA`: Cancelada por algún motivo

### 2. **Alimento (Food/Product)**

Representa los productos alimenticios.

**Atributos:**

- ID único
- Nombre
- Categoría (perecedero, no perecedero, enlatado, etc.)
- Descripción
- Valor nutricional
- Condiciones de almacenamiento
- Peso/volumen
- Lote/código

**Categorías:**

- Perecederos (frutas, verduras, lácteos, carnes)
- No perecederos (granos, pastas, enlatados)
- Bebidas
- Productos empaquetados
- Preparados

### 3. **Donante (Donor)**

Entidad o persona que realiza donaciones.

**Atributos:**

- ID único
- Tipo (público, privado, persona natural, persona jurídica)
- Nombre/Razón social
- RUC/DNI
- Email
- Teléfono
- Dirección
- Representante legal (si aplica)
- Historial de donaciones
- Estado (activo, inactivo)

### 4. **Beneficiario (Beneficiary)**

Entidad o persona que recibe donaciones.

**Atributos:**

- ID único
- Tipo (persona, familia, organización)
- Nombre/Razón social
- DNI/RUC
- Email
- Teléfono
- Dirección
- Número de miembros (si es familia u organización)
- Situación socioeconómica
- Necesidades específicas
- Historial de recepciones
- Estado (activo, inactivo, suspendido)

### 5. **Solicitud de Donación (Donation Request)**

Petición de un beneficiario para recibir alimentos.

**Atributos:**

- ID único
- Beneficiario (referencia)
- Tipo de alimentos solicitados
- Cantidad necesaria
- Motivo/justificación
- Urgencia
- Fecha de solicitud
- Estado (pendiente, aprobada, rechazada, completada)

### 6. **Asignación (Assignment)**

Vincula una donación con un beneficiario.

**Atributos:**

- ID único
- Donación (referencia)
- Beneficiario (referencia)
- Cantidad asignada
- Fecha de asignación
- Fecha estimada de entrega
- Fecha real de entrega
- Estado
- Observaciones

### 7. **Entrega (Delivery)**

Registro del proceso de entrega física.

**Atributos:**

- ID único
- Asignación (referencia)
- Responsable de entrega
- Fecha y hora de salida
- Fecha y hora de entrega
- Firma del beneficiario
- Fotos/evidencias
- Observaciones
- Estado (en proceso, completada, fallida)

### 8. **Usuario (User)**

Usuarios del sistema (administradores, coordinadores).

**Atributos:**

- ID único
- Nombre completo
- Email
- Contraseña (hash)
- Rol (admin, coordinador, operador)
- Estado (activo, inactivo)
- Fecha de registro
- Último acceso

**Roles:**

- `ADMIN`: Acceso completo al sistema
- `COORDINATOR`: Gestiona donaciones y asignaciones
- `OPERATOR`: Registra entregas y actualiza estados
- `DONOR`: Solo puede registrar donaciones
- `BENEFICIARY`: Solo puede solicitar donaciones

---

## 🔐 Reglas de Negocio

### Donaciones

1. Toda donación debe ser verificada antes de entrar al inventario
2. Alimentos con fecha de caducidad próxima (< 7 días) deben priorizarse
3. No se aceptan alimentos caducados
4. Cada donación debe tener evidencia fotográfica
5. Donaciones mayores a cierta cantidad requieren inspección física

### Beneficiarios

1. Los beneficiarios deben estar registrados y verificados
2. Existe un límite de donaciones por beneficiario por mes
3. Las familias tienen prioridad según número de miembros y situación
4. Organizaciones deben demostrar su legitimidad

### Asignaciones

1. Las asignaciones se hacen según criterios de necesidad y urgencia
2. Se prioriza la proximidad geográfica para optimizar entregas
3. Alimentos perecederos se asignan primero
4. Un beneficiario no puede tener múltiples solicitudes activas simultáneas

### Inventario

1. Se debe mantener un registro en tiempo real del inventario
2. Alertas automáticas para productos próximos a caducar
3. Separación física de productos según categoría
4. Control de calidad periódico

---

## 📊 Métricas e Indicadores

### KPIs del Sistema

- Número total de donaciones recibidas
- Kilogramos de alimentos gestionados
- Número de beneficiarios atendidos
- Tasa de aprovechamiento (% alimentos entregados vs recibidos)
- Tiempo promedio entre donación y entrega
- Número de donantes activos
- Impacto social (personas/familias beneficiadas)

---

## 🔄 Casos de Uso Principales

### CU-01: Registrar Donación

**Actor:** Donante  
**Flujo:**

1. Donante accede al sistema
2. Completa formulario de donación
3. Adjunta evidencia
4. Sistema valida información
5. Coordinador aprueba donación
6. Alimentos pasan a inventario

### CU-02: Solicitar Donación

**Actor:** Beneficiario  
**Flujo:**

1. Beneficiario accede al sistema
2. Visualiza alimentos disponibles
3. Crea solicitud especificando necesidades
4. Sistema evalúa elegibilidad
5. Coordinador revisa y aprueba
6. Se crea asignación

### CU-03: Asignar Donación

**Actor:** Coordinador  
**Flujo:**

1. Coordinador revisa solicitudes pendientes
2. Verifica inventario disponible
3. Selecciona beneficiario según prioridad
4. Crea asignación
5. Coordina logística de entrega

### CU-04: Registrar Entrega

**Actor:** Operador  
**Flujo:**

1. Operador accede al sistema
2. Selecciona asignación
3. Registra salida de almacén
4. Realiza entrega física
5. Obtiene firma del beneficiario
6. Registra entrega completada
7. Sistema actualiza inventario

### CU-05: Generar Reporte

**Actor:** Administrador  
**Flujo:**

1. Administrador accede a módulo de reportes
2. Selecciona tipo de reporte
3. Define periodo y filtros
4. Sistema genera estadísticas
5. Exporta reporte (PDF/Excel)

---

## 🎨 Módulos del Sistema Frontend

Según la arquitectura actual del frontend, estos son los módulos y cómo se relacionan con la lógica de negocio:

### 1. **Home Module**

- Landing page con información del sistema
- Estadísticas públicas de impacto
- Información para donantes y beneficiarios

### 2. **Auth Module**

- Login para usuarios, donantes y beneficiarios
- Registro de nuevos usuarios
- Recuperación de contraseña

### 3. **Dashboard Module**

- Panel principal según el rol del usuario
- Métricas y KPIs
- Accesos rápidos a funciones principales

### 4. **Products Module** (Alimentos/Donaciones)

- `ProductList`: Catálogo de alimentos disponibles en inventario
- `ProductDetail`: Detalle de un alimento específico
- `ProductCard`: Tarjeta de visualización de alimento

### 5. **Donations Module** (A crear)

- Registro de nuevas donaciones
- Listado de donaciones (por estado)
- Detalle y seguimiento de donación
- Aprobación/rechazo de donaciones

### 6. **Beneficiaries Module** (A crear)

- Registro de beneficiarios
- Listado de beneficiarios
- Perfil de beneficiario
- Historial de recepciones

### 7. **Requests Module** (A crear)

- Solicitudes de beneficiarios
- Evaluación y aprobación
- Asignación de donaciones

### 8. **Deliveries Module** (A crear)

- Programación de entregas
- Seguimiento en tiempo real
- Confirmación de entrega

### 9. **Reports Module** (A crear)

- Dashboard de métricas
- Generación de reportes
- Exportación de datos

---

## 🔗 Integración Frontend-Backend

### Endpoints REST API Necesarios

#### Autenticación

- `POST /api/auth/login`
- `POST /api/auth/register`
- `POST /api/auth/logout`
- `GET /api/auth/me`

#### Usuarios

- `GET /api/users`
- `GET /api/users/{id}`
- `POST /api/users`
- `PUT /api/users/{id}`
- `DELETE /api/users/{id}`

#### Donantes

- `GET /api/donors`
- `GET /api/donors/{id}`
- `POST /api/donors`
- `PUT /api/donors/{id}`

#### Beneficiarios

- `GET /api/beneficiaries`
- `GET /api/beneficiaries/{id}`
- `POST /api/beneficiaries`
- `PUT /api/beneficiaries/{id}`

#### Alimentos/Productos

- `GET /api/products`
- `GET /api/products/{id}`
- `GET /api/products/available`
- `GET /api/products/categories`

#### Donaciones

- `GET /api/donations`
- `GET /api/donations/{id}`
- `POST /api/donations`
- `PUT /api/donations/{id}/approve`
- `PUT /api/donations/{id}/reject`
- `GET /api/donations/status/{status}`

#### Solicitudes

- `GET /api/requests`
- `GET /api/requests/{id}`
- `POST /api/requests`
- `PUT /api/requests/{id}/approve`
- `PUT /api/requests/{id}/reject`

#### Asignaciones

- `GET /api/assignments`
- `POST /api/assignments`
- `PUT /api/assignments/{id}`

#### Entregas

- `GET /api/deliveries`
- `GET /api/deliveries/{id}`
- `POST /api/deliveries`
- `PUT /api/deliveries/{id}/complete`

#### Reportes

- `GET /api/reports/donations`
- `GET /api/reports/beneficiaries`
- `GET /api/reports/impact`
- `GET /api/reports/inventory`

---

## 📝 Notas de Implementación

1. **Seguridad:**

   - JWT para autenticación
   - CORS configurado para permitir frontend
   - Validación de roles en cada endpoint
   - HTTPS en producción

2. **Base de Datos:**

   - PostgreSQL como base de datos principal
   - Relaciones claramente definidas
   - Índices en campos de búsqueda frecuente

3. **Validaciones:**

   - Validación en frontend (UX)
   - Validación en backend (seguridad)
   - Mensajes de error claros

4. **Performance:**
   - Paginación en listados
   - Caché para datos frecuentes
   - Optimización de queries

---

**Documento creado para**: Proyecto-SolucionesWeb  
**Propósito**: Definir la lógica de negocio del sistema de donaciones de alimentos  
**Próximo paso**: Diseñar el backend coherente con esta lógica
