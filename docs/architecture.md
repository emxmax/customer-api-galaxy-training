# Arquitectura — customer-api

## Contexto

API REST pequeña que sirve como plantilla para demostrar un camino de desarrollo estandarizado y recomendado (*Golden Path*).

## Componentes

- `src/app.ts`: aplicación Express, rutas y datos de ejemplo en memoria.
- `src/server.ts`: punto de entrada del proceso, validación del puerto y servidor HTTP.
- `tests/app.test.ts`: pruebas de las rutas con Supertest y Vitest.
- `.github/workflows/ci.yml`: validación repetible al enviar cambios y abrir solicitudes de cambios.
- `.github/workflows/codeql.yml`: análisis estático programado y activado por cambios.
- `.github/copilot-instructions.md`: instrucciones para la asistencia de IA específicas del repositorio.

## Flujo de una solicitud

Cliente → ruta de Express → datos de ejemplo en memoria → respuesta JSON.

## Consideraciones operativas

- `GET /health` comprueba de forma básica el estado de la aplicación; no verifica la disponibilidad de todas sus dependencias.
- Los datos se almacenan en memoria y se pierden al reiniciar el proceso.
- No se incluyen autenticación, base de datos, limitación de solicitudes ni configuración de despliegue.
- Antes de usar el servicio en producción, añade registros estructurados, métricas, trazas, comprobaciones de disponibilidad y gestión de secretos.
