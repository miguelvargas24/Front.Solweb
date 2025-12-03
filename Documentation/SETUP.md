# Guía de Configuración - Frontend

## Requisitos Previos

- **Node.js**: 18.x o superior
- **npm**: 9.x o superior (viene con Node.js)
- **Angular CLI**: 20.x (se instala con el proyecto)
- **IDE**: VS Code (recomendado) con extensiones de Angular

---

## Configuración Inicial

### 1. Clonar el Repositorio

```bash
cd frontend
```

### 2. Instalar Dependencias

```bash
npm install
```

**⚠️ Nota:** `node_modules/` y `package-lock.json` están en `.gitignore` y no se suben a Git. Cada desarrollador ejecuta `npm install` en su máquina.

### 3. Configurar Variables de Entorno (Opcional)

Si necesitas configurar URLs específicas:

1. Crea archivos de environment si no existen:

   ```
   src/environments/
   ├── environment.ts          (desarrollo)
   └── environment.prod.ts     (producción)
   ```

2. Configura la URL del backend:
   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:8080/api',
   };
   ```

### 4. Ejecutar en Modo Desarrollo

```bash
npm start
# o
ng serve
```

La aplicación estará disponible en: `http://localhost:4200`

---

## Estructura de Archivos Importantes

```
frontend/
├── node_modules/            ❌ NO SE SUBE (dependencias, 500MB+)
├── dist/                    ❌ NO SE SUBE (build de producción)
├── .angular/                ❌ NO SE SUBE (cache de Angular)
├── build_log.txt            ❌ NO SE SUBE (logs de compilación)
├── package.json             ✅ SE SUBE (lista de dependencias)
├── package-lock.json        ❌ NO SE SUBE (lock file se regenera)
├── angular.json             ✅ SE SUBE (configuración Angular)
├── tsconfig.json            ✅ SE SUBE (configuración TypeScript)
└── src/                     ✅ SE SUBE (código fuente)
    ├── app/
    ├── assets/
    └── environments/
```

---

## Comandos Útiles

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm start

# Con puerto específico
ng serve --port 4300

# Abrir automáticamente en navegador
ng serve --open
```

### Build

```bash
# Build de desarrollo
ng build

# Build de producción
ng build --configuration production

# Build con análisis de tamaño
ng build --stats-json
```

### Testing

```bash
# Ejecutar tests unitarios
ng test

# Tests con coverage
ng test --code-coverage

# Tests en modo headless (CI)
ng test --watch=false --browsers=ChromeHeadless
```

### Linting y Formato

```bash
# Verificar código
ng lint

# Formatear código (si tienes Prettier)
npm run format
```

### Otros

```bash
# Limpiar cache de Angular
rm -rf .angular

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# Ver versión de Angular
ng version
```

---

## Usuarios de Prueba

El backend proporciona estos usuarios para testing:

| Email                           | Password        | Perfil            |
| ------------------------------- | --------------- | ----------------- |
| `admin@bancoalimentos.com`      | `admin123`      | Administrador     |
| `subadmin@bancoalimentos.com`   | `subadmin123`   | Sub Administrador |
| `trabajador@bancoalimentos.com` | `trabajador123` | Trabajador        |

---

## Solución de Problemas Comunes

### Error: "Cannot connect to backend"

- Verifica que el backend esté corriendo en `http://localhost:8080`
- Verifica la URL en los services (`core/services/`)

### Error: "Port 4200 is already in use"

```bash
# Cambiar puerto
ng serve --port 4300
```

### Error: "Module not found"

```bash
# Reinstalar dependencias
npm install
```

### Build falla por memoria

```bash
# Aumentar memoria de Node
$env:NODE_OPTIONS="--max-old-space-size=4096"  # Windows
export NODE_OPTIONS="--max-old-space-size=4096" # Linux/Mac
ng build
```

### Limpiar todo y empezar de cero

```bash
rm -rf node_modules .angular dist
npm install
ng serve
```

---

## Estructura del Proyecto

```
src/app/
├── core/                    # Servicios singleton, guards, models
│   ├── guards/
│   ├── layout/
│   ├── models/
│   └── services/
├── features/                # Módulos por funcionalidad
│   ├── auth/
│   ├── configuration/
│   ├── dashboard/
│   ├── inventario/
│   ├── operaciones/
│   └── registros/
└── shared/                  # Componentes reutilizables
    └── components/
```

---

## Tecnologías Utilizadas

- **Framework:** Angular 20.3.9
- **UI Library:** NG-ZORRO (Ant Design para Angular)
- **Estado:** Services + RxJS
- **HTTP:** HttpClient
- **Routing:** Angular Router
- **Build:** Vite (más rápido que Webpack)

---

## Extensiones Recomendadas para VS Code

- Angular Language Service
- Angular Snippets
- Prettier - Code formatter
- ESLint
- Auto Rename Tag
- Path Intellisense

---

## Notas Importantes

1. **Nunca subas** `node_modules/` (pesa más de 500MB)
2. **Nunca subas** archivos compilados en `/dist`
3. **Nunca subas** logs de build (`build_log.txt`)
4. **SÍ sube** `package.json` (lista de dependencias)
5. El `package-lock.json` está en `.gitignore` para evitar conflictos entre sistemas operativos

---

## Recursos

- [Documentación del Proyecto](./Documentation/README.md)
- [Arquitectura Frontend](./Documentation/02-FRONTEND-ARCHITECTURE.md)
- [Integración API](./Documentation/03-API-INTEGRATION.md)
- [Angular Docs](https://angular.io/docs)
- [NG-ZORRO Docs](https://ng.ant.design/)

---

## Contacto

Para dudas sobre configuración, consulta la documentación en `/Documentation`
