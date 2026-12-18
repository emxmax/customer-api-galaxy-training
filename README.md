# Golden Path de plataforma de IA — Plantilla de API de clientes

Este repositorio ofrece un **Golden Path** reutilizable para crear un microservicio REST con prácticas de ingeniería consistentes. Está diseñado para un laboratorio práctico de Platform Engineering y desarrollo asistido por IA: los desarrolladores parten de un servicio funcional, ejecutan controles repetibles de integración continua y análisis estático, usan instrucciones de GitHub Copilot específicas del repositorio y miden la experiencia con indicadores de experiencia del desarrollador (DevEx).

> **Estado y alcance:** es una plantilla educativa inicial, no una plataforma lista para producción. La API utiliza datos de ejemplo en memoria. Antes de usarla en producción, revisa los controles de seguridad, fija las acciones de GitHub a SHA completos de confirmación e incorpora responsables, reglas del repositorio, autenticación, persistencia, observabilidad y despliegue.

## ¿Qué incluye esta plantilla?

### 1. API REST de ejemplo

El servicio utiliza **Node.js 22 o superior, TypeScript en modo estricto y Express**.

| Endpoint | Propósito | Ejemplo de respuesta |
|---|---|---|
| `GET /health` | Consulta básica del estado de la aplicación | `{"status":"ok","service":"customer-api"}` |
| `GET /customers` | Devuelve dos clientes de ejemplo guardados en memoria | `{"data":[...]}` |
| `GET /customers/:id` | Devuelve el cliente cuyo ID tiene el formato `cust-NNN` | `{"data":{"id":"cust-001","name":"Ana Pérez","email":"ana@example.com"}}` |
| Cualquier ruta desconocida | Devuelve una respuesta uniforme de recurso no encontrado | `{"error":{"code":"NOT_FOUND","message":"Resource not found"}}` |

Los IDs deben tener el formato `cust-` seguido de tres dígitos; un formato inválido devuelve `400` con el código `INVALID_ID`, y un ID válido que no existe devuelve `404`. Los datos son ilustrativos y se reinician cuando el proceso vuelve a iniciarse. No se incluyen base de datos, autenticación, autorización, escritura de datos mediante la API, limitación de solicitudes ni comprobaciones de disponibilidad listas para producción.

### 2. Controles de calidad automatizados

- **Vitest** ejecuta las pruebas automatizadas.
- **Supertest** prueba los endpoints HTTP sin necesidad de iniciar un servidor por separado.
- Las pruebas cubren el endpoint de salud, la lista de clientes y las rutas desconocidas.
- **TypeScript** compila la aplicación con verificaciones estrictas.

Comandos útiles:

```bash
npm install        # instalar dependencias
npm test           # ejecutar las pruebas una vez
npm run test:watch # ejecutar las pruebas en modo de observación
npm run build      # compilar TypeScript en dist/
npm start          # iniciar el servicio compilado
npm run dev        # iniciar el entorno de desarrollo con recarga
```

### 3. Integración continua con GitHub Actions

Flujo de trabajo: [`.github/workflows/ci.yml`](.github/workflows/ci.yml)

Se ejecuta al enviar cambios a `main`, al abrir o actualizar solicitudes de cambios (*pull requests*) y de forma manual. Prepara el repositorio, configura Node.js 22, instala dependencias, ejecuta pruebas y compila la aplicación. El flujo utiliza permisos de solo lectura para el repositorio y cancela ejecuciones redundantes de la misma referencia.

### 4. Análisis estático con CodeQL

Flujo de trabajo: [`.github/workflows/codeql.yml`](.github/workflows/codeql.yml)

Analiza JavaScript y TypeScript al enviar cambios a `main`, en solicitudes de cambios, semanalmente y de forma manual. La disponibilidad y los resultados dependen de la configuración del repositorio, los permisos y las políticas del plan o de la organización de GitHub. Un análisis correcto es una señal de seguridad, no una garantía de que la aplicación sea segura.

### 5. Guía para el desarrollo asistido por IA

Archivo: [`.github/copilot-instructions.md`](.github/copilot-instructions.md)

Incluye pautas para GitHub Copilot y otras herramientas de programación asistida por IA: mantener TypeScript en modo estricto y un diseño modular; añadir pruebas cuando cambie el comportamiento; mantener las pruebas y la compilación funcionando; proteger secretos y datos personales; explicar decisiones sensibles para la seguridad; actualizar la documentación e informar con precisión qué validaciones se realizaron. Estas pautas orientan a la IA, pero no reemplazan los controles automatizados ni la revisión humana.

### 6. Plantillas para solicitudes de cambios e incidencias

- [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) pide documentar los cambios, las validaciones, los riesgos, la puesta en marcha y las tareas pendientes.
- [`.github/ISSUE_TEMPLATE/feature_request.md`](.github/ISSUE_TEMPLATE/feature_request.md) recoge el problema, el resultado esperado, los criterios de aceptación y las consideraciones de seguridad y operación.

### 7. Arquitectura y configuración

- [`docs/architecture.md`](docs/architecture.md) describe los componentes, el flujo de solicitudes y las limitaciones operativas.
- [`tsconfig.json`](tsconfig.json) define la compilación estricta de TypeScript y el directorio de salida.
- [`.env.example`](.env.example) documenta la variable configurable `PORT` sin incluir secretos reales.
- [`.gitignore`](.gitignore) excluye de Git las dependencias, los archivos compilados, los informes de cobertura y los archivos de entorno.

### 8. Indicadores de experiencia del desarrollador (DevEx)

Definiciones y guía de medición: [`docs/metrics.md`](docs/metrics.md). Archivos CSV para registrar resultados: [`metrics/metrics.csv`](metrics/metrics.csv) y [`metrics/metrics-data-dictionary.csv`](metrics/metrics-data-dictionary.csv).

| Indicador | Definición | Objetivo inicial sugerido para el piloto |
|---|---|---:|
| Tiempo para crear un servicio | Desde la solicitud hasta tener el repositorio y el código inicial listos | Mediana ≤ 15 min |
| Tiempo hasta la primera integración continua exitosa | Desde la creación del repositorio hasta la primera ejecución exitosa de CI después del primer envío de código | Mediana ≤ 10 min después del primer envío |
| Cumplimiento de estándares del Golden Path | Controles obligatorios aprobados / total de controles obligatorios × 100 | ≥ 90 % en el piloto; 100 % de controles obligatorios antes de producción |
| Calidad en el primer intento | Servicios cuyas pruebas y compilación pasan en la primera ejecución de CI / servicios creados × 100 | ≥ 80 % en el piloto |
| Adopción del Golden Path | Servicios nuevos elegibles creados desde la plantilla / total de servicios nuevos elegibles × 100 | ≥ 70 % cuando se estabilice el despliegue |

**Estos objetivos son hipótesis para un piloto educativo; no son resultados medidos ni referencias universales del sector.** Establece una línea base con el proceso manual actual, compara ejecuciones equivalentes, registra los intentos fallidos e informa el tamaño de la muestra y la mediana o el percentil 90 cuando sea posible. Los CSV sirven para registrar mediciones; no recopilan indicadores automáticamente.

## Estructura del repositorio

```text
.
├── .github/
│   ├── copilot-instructions.md       # pautas para la asistencia de IA
│   ├── PULL_REQUEST_TEMPLATE.md      # lista de verificación de cambios
│   ├── ISSUE_TEMPLATE/feature_request.md
│   └── workflows/
│       ├── ci.yml                    # pruebas y compilación
│       └── codeql.yml                # análisis estático de seguridad
├── docs/
│   ├── architecture.md               # arquitectura y limitaciones
│   └── metrics.md                    # definición y método de medición de indicadores
├── metrics/
│   ├── metrics.csv                   # hoja de registro de mediciones
│   └── metrics-data-dictionary.csv   # definición de campos del CSV
├── src/
│   ├── app.ts                        # aplicación Express y rutas
│   └── server.ts                     # punto de entrada del proceso
├── tests/app.test.ts                 # pruebas HTTP
├── .env.example                      # configuración de ejemplo
├── .gitignore
├── package.json                      # scripts y dependencias
├── tsconfig.json                     # configuración de TypeScript
└── README.md
```

## Ejecutar el Golden Path en local

### Requisitos previos

- Node.js 22 o superior y npm
- Git
- Opcional: VS Code y GitHub Copilot

### Instalar y validar

```bash
git clone https://github.com/aldo2510/ai-platform-golden-path.git
cd ai-platform-golden-path
npm install
npm test
npm run build
npm start
```

Por defecto, la API escucha en el puerto `3000`. Prueba los endpoints desde otra terminal:

```bash
curl http://localhost:3000/health
curl http://localhost:3000/customers
curl http://localhost:3000/customers/cust-001
```

Para desarrollar con recarga automática, ejecuta `npm run dev`. Puedes cambiar el puerto con `PORT=3001 npm run dev`.

## Usar este repositorio como plantilla de GitHub

1. Abre **Settings** (Configuración) del repositorio.
2. Activa **Template repository** (Repositorio de plantilla).
3. Para crear un servicio, pulsa **Use this template** (Usar esta plantilla) y crea un repositorio nuevo.
4. Actualiza el nombre del servicio, las rutas de la API, los responsables, la documentación y las pruebas.
5. Configura la protección de ramas o las reglas de la organización para exigir solicitudes de cambios, revisiones y controles de CI exitosos.
6. Verifica los permisos de GitHub Actions y la disponibilidad de CodeQL según las políticas de tu organización.
7. Añade los controles de seguridad, observabilidad, despliegue y ejecución necesarios para producción.

## Laboratorio práctico: crear un microservicio desde el Golden Path usando GitHub Copilot

### Objetivo

Crear un microservicio nuevo a partir de esta plantilla, personalizarlo con **GitHub Copilot**, añadir una funcionalidad con pruebas automatizadas y validar el resultado mediante GitHub Actions y CodeQL. Al final, cada participante tendrá un repositorio propio y podrá explicar cómo el Golden Path reduce tareas repetitivas sin reemplazar la revisión del desarrollador.

**Duración sugerida:** 90–120 minutos.  
**Modalidad:** individual o en parejas.  
**Requisitos:** cuenta de GitHub, acceso a GitHub Copilot, Node.js 22 o superior, Git y un editor como VS Code.

### Fase 1. Crear un repositorio desde la plantilla (10 min)

1. Abre el repositorio [ai-platform-golden-path](https://github.com/aldo2510/ai-platform-golden-path).
2. Si aparece la opción **Use this template** (Usar esta plantilla), selecciónala y luego elige **Create a new repository** (Crear un repositorio nuevo).
3. Si no aparece esa opción, el propietario del repositorio debe activar **Settings → General → Template repository**. Como alternativa para el laboratorio, puedes usar **Fork** o clonar el repositorio y publicar una copia propia.
4. Crea un repositorio con un nombre como `customer-api-<tu-equipo>`. Elige si será público o privado según las reglas del curso.
5. Clona tu nuevo repositorio y entra en la carpeta:

```bash
git clone https://github.com/<tu-usuario>/customer-api-<tu-equipo>.git
cd customer-api-<tu-equipo>
npm install
npm test
npm run build
```

**Punto de control:** las pruebas y la compilación deben pasar antes de modificar el código. Si fallan, revisa la salida y resuelve el problema antes de continuar.

### Fase 2. Abrir el proyecto y orientar a Copilot (10 min)

1. Abre la carpeta del repositorio en VS Code.
2. Verifica que GitHub Copilot esté habilitado y que el archivo `.github/copilot-instructions.md` esté presente.
3. Abre el archivo de instrucciones y revisa sus reglas de arquitectura, calidad, seguridad y documentación.
4. Abre Copilot Chat y envíale este prompt:

```text
Analiza este repositorio y explícame su arquitectura, sus endpoints, cómo se ejecutan las pruebas y cómo funciona el flujo de CI.
No modifiques archivos todavía. Señala también las limitaciones de seguridad y qué no debería considerarse listo para producción.
```

Lee y evalúa la respuesta de Copilot. No aceptes recomendaciones automáticamente: contrástalas con el código y la documentación del repositorio.

### Fase 3. Añadir una funcionalidad con Copilot (25 min)

El reto consiste en añadir `GET /customers/:id`, que devuelve un cliente por su identificador.

Copia este prompt en Copilot Chat:

```text
Quiero implementar GET /customers/:id en esta API TypeScript/Express.
Primero inspecciona el código y propón un plan breve, sin editar archivos.
Requisitos:
- Si el cliente existe, devuelve HTTP 200 y el cliente en JSON.
- Si el identificador tiene un formato inválido, devuelve HTTP 400 con el formato de error coherente con el proyecto.
- Si el identificador es válido pero el cliente no existe, devuelve HTTP 404.
- Añade pruebas automatizadas para los tres casos.
- Conserva TypeScript en modo estricto y evita dependencias nuevas si no son necesarias.
- Actualiza el README con el endpoint.
- No agregues datos personales reales ni secretos.
Después de mostrar el plan, espera mi aprobación antes de modificar archivos.
```

Cuando Copilot presente el plan:

1. Revisa si contempla ruta, validación, respuestas HTTP, pruebas y documentación.
2. Aprueba o ajusta el plan y pide que implemente los cambios.
3. Revisa cada archivo modificado y el diff; asegúrate de entender la solución.
4. Ejecuta las pruebas y la compilación:

```bash
npm test
npm run build
```

Si algo falla, comparte con Copilot el error exacto y pídele que explique la causa y proponga una corrección. Revisa la corrección antes de aceptarla.

### Fase 4. Trabajar con Git y abrir una solicitud de cambios (15 min)

Crea una rama para el cambio, guarda los archivos y publica la rama:

```bash
git checkout -b feat/customer-by-id
git status
git diff
git add .
git commit -m "feat: agregar consulta de cliente por id"
git push -u origin feat/customer-by-id
```

Abre una **Pull Request** hacia `main`. Usa la plantilla del repositorio para documentar:

- Qué problema resuelve el cambio.
- Qué archivos y comportamientos se modificaron.
- Qué pruebas ejecutaste y cuáles fueron sus resultados.
- Qué riesgos o limitaciones identificaste.

No declares que una prueba pasó si no la ejecutaste. Verifica que GitHub Actions ejecute CI y revisa los registros si falla. Si el repositorio exige ramas protegidas, sigue las reglas configuradas.

### Fase 5. Revisar calidad y seguridad (15 min)

1. Confirma que las pruebas cubren éxito, identificador inválido y cliente inexistente.
2. Revisa el resultado de CI: instalación de dependencias, pruebas y compilación.
3. Inspecciona los resultados de CodeQL, si está disponible para tu repositorio y plan.
4. Pide a Copilot una revisión enfocada en posibles errores de validación, filtración de datos, manejo de errores y pruebas faltantes.
5. Contrasta sus observaciones con el código. Copilot puede equivocarse y CodeQL no detecta todas las vulnerabilidades.

**Criterio de aceptación:** el cambio está documentado, las pruebas y la compilación pasan, la solicitud de cambios tiene una descripción clara y no se han incorporado secretos ni datos personales reales.

### Fase 6. Medir el valor del Golden Path (15 min)

Registra los tiempos y resultados en [`metrics/metrics.csv`](metrics/metrics.csv). Para que la comparación tenga sentido, define los mismos eventos de inicio y fin para el proceso manual y el basado en plantilla.

Como mínimo, registra:

- Tiempo desde que comienzas hasta que el repositorio y el código inicial están listos.
- Tiempo desde la creación del repositorio hasta la primera ejecución exitosa de CI.
- Si las pruebas y la compilación pasaron en el primer intento.
- Cantidad de controles obligatorios aprobados sobre el total revisado.
- Si el servicio se creó desde la plantilla.

No inventes mediciones ni uses los objetivos sugeridos como si fueran resultados reales. Si solo hay una persona o una ejecución, indícalo como muestra pequeña.

### Entregables del participante

- [ ] Repositorio nuevo creado a partir del Golden Path o mediante el método alternativo acordado.
- [ ] Funcionalidad `GET /customers/:id` implementada con GitHub Copilot.
- [ ] Pruebas automatizadas para los casos de éxito, entrada inválida y cliente inexistente.
- [ ] Compilación y pruebas locales ejecutadas.
- [ ] Pull Request con resumen, validaciones y riesgos.
- [ ] Resultado de CI revisado y resultado de CodeQL inspeccionado cuando esté disponible.
- [ ] Indicadores DevEx registrados con datos reales y limitaciones documentadas.

### Preguntas para la discusión

1. ¿Qué tareas repetitivas evitó el Golden Path?
2. ¿Qué instrucciones de Copilot ayudaron a mantener la calidad y cuáles fueron insuficientes?
3. ¿Qué errores o supuestos de la IA tuvo que detectar el desarrollador?
4. ¿Qué controles son automáticos y cuáles siguen dependiendo de revisión humana?
5. ¿Qué datos adicionales hacen falta para afirmar que el Golden Path mejora el tiempo de entrega o la calidad?

## Limitaciones conocidas y lista de preparación para producción

Esta plantilla se mantiene intencionalmente sencilla. Antes de usarla en producción, considera añadir persistencia y validación de datos; autenticación, autorización, limitación de solicitudes y modelado de amenazas; registros estructurados, métricas, trazas, comprobaciones de salud y alertas; análisis de dependencias, secretos, contenedores e infraestructura; acciones de GitHub fijadas a SHA completos y controles de cadena de suministro; protección de ramas, CODEOWNERS, revisiones y privilegios mínimos; entornos de despliegue, aprobaciones, reversión y estrategia de liberación; además de manuales operativos, objetivos de nivel de servicio (SLO) y responsables del servicio.

Que la compilación, las pruebas o el análisis de CodeQL finalicen correctamente no certifica por sí solo que el servicio esté listo para producción.

## Licencia

Esta plantilla no incluye una licencia. Añade la licencia aprobada para tu proyecto antes de redistribuirla.
