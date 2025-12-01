# Documentación del Sistema - Soluciones Web

## 📚 Índice de Documentación

Este directorio contiene toda la documentación técnica y de negocio del sistema de donaciones de alimentos.

---

## 📖 Documentos Disponibles

### 1. **[01-BUSINESS-LOGIC.md](./01-BUSINESS-LOGIC.md)**

**Lógica de Negocio del Sistema**

Contiene:

- Descripción general del sistema
- Actores principales (Donantes, Beneficiarios, Administradores)
- Flujos de proceso
- Entidades del dominio
- Reglas de negocio
- Casos de uso principales
- Métricas e indicadores (KPIs)

**Leer primero si necesitas entender:**

- ¿Qué hace el sistema?
- ¿Quiénes lo usan?
- ¿Cómo funciona el proceso de donaciones?

---

### 2. **[02-FRONTEND-ARCHITECTURE.md](./02-FRONTEND-ARCHITECTURE.md)**

**Arquitectura del Frontend Angular**

Contiene:

- Estructura de carpetas y archivos
- Módulos del sistema (Core, Features, Shared)
- Flujo de datos
- Patrones de diseño utilizados
- Componentes principales
- Autenticación y autorización
- Convenciones de código

**Leer primero si necesitas entender:**

- ¿Cómo está organizado el código del frontend?
- ¿Qué módulos y componentes existen?
- ¿Cómo se comunican los componentes?

---

### 3. **[03-API-INTEGRATION.md](./03-API-INTEGRATION.md)**

**Integración con el Backend (API REST)**

Contiene:

- Configuración de URLs
- Listado completo de endpoints
- Modelos de datos (interfaces TypeScript)
- Request/Response bodies
- Autenticación (JWT)
- Manejo de errores
- Paginación y filtrado
- Ejemplos de implementación

**Leer primero si necesitas entender:**

- ¿Qué endpoints consume el frontend?
- ¿Qué datos envía y recibe cada endpoint?
- ¿Cómo se autentican las peticiones?

---

## 🎯 Guía Rápida de Uso

### Para Desarrolladores Frontend

1. Lee **02-FRONTEND-ARCHITECTURE.md** para entender la estructura
2. Revisa **03-API-INTEGRATION.md** cuando necesites consumir un endpoint
3. Consulta **01-BUSINESS-LOGIC.md** para entender las reglas de negocio

### Para Desarrolladores Backend

1. Lee **01-BUSINESS-LOGIC.md** para entender el dominio
2. Usa **03-API-INTEGRATION.md** como especificación de la API a implementar
3. Revisa **02-FRONTEND-ARCHITECTURE.md** para entender cómo consume el frontend

### Para Analistas/PM

1. Lee **01-BUSINESS-LOGIC.md** para entender el sistema completo
2. Consulta los casos de uso y flujos de proceso
3. Revisa los KPIs y métricas

---

## 🔧 Estado Actual del Proyecto

### ✅ Completado

- Estructura base del frontend (Angular)
- Estructura base del backend (Spring Boot)
- Documentación de lógica de negocio
- Documentación de arquitectura frontend
- Especificación completa de API REST

### 🚧 En Desarrollo

- Implementación de endpoints en backend
- Implementación de servicios en frontend
- Desarrollo de componentes de features
- Pruebas de integración

### 📋 Pendiente

- Implementación de módulos de Donations
- Implementación de módulos de Beneficiaries
- Implementación de módulos de Requests
- Implementación de módulos de Deliveries
- Módulo de reportes y estadísticas
- Tests unitarios y e2e

---

## 🛠️ Stack Tecnológico

### Frontend

- **Framework**: Angular 20.3.10
- **UI Library**: ng-zorro-antd (Ant Design)
- **HTTP**: Angular HttpClient
- **Estado**: Signals + RxJS
- **Routing**: Angular Router
- **Build**: Vite

### Backend

- **Framework**: Spring Boot 3.5.7
- **Java**: JDK 21
- **Base de Datos**: PostgreSQL
- **ORM**: Spring Data JPA
- **Seguridad**: Spring Security + JWT
- **Build**: Maven

---

## 📞 Información de Contacto

**Proyecto**: Sistema de Donaciones de Alimentos  
**Empresa**: Soluciones Web  
**Fecha de inicio**: Noviembre 2025

---

## 🔄 Actualización de Documentación

Esta documentación debe actualizarse cuando:

- Se agreguen nuevas features o módulos
- Se modifiquen endpoints de la API
- Cambien las reglas de negocio
- Se implementen nuevos patrones o arquitecturas

**Última actualización**: 18 de Noviembre, 2025

---

## 📝 Notas Importantes

1. **CORS**: El backend debe configurar CORS para permitir peticiones desde `http://localhost:4200` en desarrollo
2. **JWT**: Los tokens expiran en 24 horas (configurable)
3. **Roles**: Existen 5 roles principales en el sistema
4. **Paginación**: Por defecto 10 elementos por página
5. **Validaciones**: Todas las validaciones están documentadas en cada endpoint

---

## 🚀 Comandos Útiles

### Frontend

```bash
# Instalar dependencias
npm install

# Desarrollo
ng serve

# Build producción
ng build

# Tests
ng test
```

### Backend

```bash
# Compilar
./mvnw.cmd clean install

# Ejecutar
./mvnw.cmd spring-boot:run

# Tests
./mvnw.cmd test
```

---

**¡Bienvenido al proyecto!** 🎉

Si tienes dudas sobre la documentación o necesitas más información, consulta con el equipo de desarrollo.
