# QA Automation Framework with Playwright & Page Object Model (POM)

Este es un framework de automatización de pruebas extremo a extremo (E2E) desarrollado con **Playwright**, **TypeScript** y siguiendo el patrón de diseño **Page Object Model (POM)**. 

El proyecto está configurado para realizar pruebas automatizadas sobre el sitio de práctica [Practice Test Automation](https://practicetestautomation.com).

---

## 🚀 Características Principales

- **Page Object Model (POM):** Estructura limpia y mantenible encapsulando la lógica de las páginas y los selectores.
- **Fixtures Personalizados:** Inyección de dependencias nativa de Playwright para instanciar y usar los Page Objects automáticamente en cada test.
- **TypeScript:** Tipado estático para un desarrollo de pruebas más robusto y autocompletado en el IDE.
- **Reportes Avanzados:** Configuración integrada para generar reportes HTML detallados.
- **Depuración Visual:** Captura de pantalla (`screenshot`) y grabación de video (`video`) automáticas en caso de fallos.

---

## 📁 Estructura del Proyecto

```text
QA ema/
├── fixtures/
│   └── page-fixtures.ts     # Extensión de Playwright para inyectar LoginPage y DashboardPage
├── pages/
│   ├── BasePage.ts          # Clase base con métodos de utilidad comunes y envoltura de la API
│   ├── LoginPage.ts         # Selectores y métodos específicos de la página de Login
│   └── DashboardPage.ts     # Selectores y métodos del Dashboard post-login
├── tests/
│   └── login.spec.ts        # Casos de prueba para el flujo de autenticación
├── playwright.config.ts     # Configuración global del framework de Playwright
├── tsconfig.json            # Configuración de TypeScript
└── package.json             # Scripts y dependencias del proyecto
```

---

## 🛠️ Requisitos Previos

Asegúrate de tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior recomendada).

---

## ⚙️ Instalación

1. Clona este repositorio o navega a la carpeta del proyecto:
   ```bash
   cd "QA ema"
   ```

2. Instala las dependencias del proyecto:
   ```bash
   npm install
   ```

3. Instala los navegadores necesarios para Playwright:
   ```bash
   npx playwright install
   ```

---

## 🏃 Ejecución de Pruebas

El framework cuenta con diversos scripts configurados en el `package.json` para facilitar la ejecución:

### 1. Ejecutar pruebas en modo Headless (segundo plano)
Ejecuta todas las pruebas utilizando el navegador configurado por defecto (Chromium):
```bash
npm run test
```

### 2. Ejecutar pruebas en modo Headed (con interfaz gráfica)
Ideal para ver visualmente la ejecución paso a paso:
```bash
npm run test:headed
```

### 3. Abrir la interfaz interactiva de Playwright (UI Mode)
La mejor herramienta para desarrollo, depuración y visualización interactiva de los tests:
```bash
npm run test:ui
```

---

## 📊 Reportes y Diagnóstico

### Ver Reporte HTML
Si quieres abrir y examinar el último reporte generado por las pruebas:
```bash
npm run show-report
```

### Capturas y Videos
El framework está configurado globalmente en [playwright.config.ts](file:///c:/Users/Laucha/Desktop/QA%20ema/playwright.config.ts) para recopilar evidencia de depuración:
- **Screenshots:** Se toman capturas automáticamente únicamente al fallar un test (`only-on-failure`).
- **Videos:** Se graba un video de la sesión y se conserva en caso de fallo (`retain-on-failure`).
- **Traces:** Se genera un trace zip para el visor de trazas en caso de reintento (`on-first-retry`).
