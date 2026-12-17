# Golden Path — indicadores de experiencia del desarrollador (DevEx)

## Principio de medición

Registra una línea base del proceso manual o existente y luego registra los mismos eventos para los servicios creados desde el Golden Path. Compara tipos de servicios equivalentes e informa el tamaño de la muestra, la mediana y el percentil 90 (p90) cuando sea posible. Los objetivos siguientes son hipótesis iniciales para un piloto educativo, no referencias universales del sector.

## Definición de indicadores clave (KPI)

| Indicador | Definición / fórmula | Fuente de datos | Objetivo inicial (piloto) |
|---|---|---|---|
| Tiempo para crear un servicio | `repository_ready_at - request_started_at`, en minutos. Se considera “listo” cuando el repositorio existe y contiene el código inicial y el README. | Registro de laboratorio con marcas de tiempo / eventos del repositorio | Mediana ≤ 15 min |
| Tiempo hasta la primera CI exitosa | `first_successful_ci_at - repository_created_at`, en minutos | Ejecuciones de GitHub Actions | Mediana ≤ 10 min después del primer envío |
| Cumplimiento de estándares del Golden Path | `required_controls_passed / required_controls_total * 100` por repositorio; informar el promedio y la cantidad de repositorios con 100 % | Lista de verificación o controles de políticas automatizados | ≥ 90 % en el piloto; 100 % de controles obligatorios antes de producción |
| Calidad inicial / éxito al primer intento | `servicios con pruebas Y compilación correctas en la primera ejecución de CI / servicios creados * 100` | Primera ejecución de CI de cada repositorio generado | ≥ 80 % en el piloto |
| Adopción del Golden Path | `servicios nuevos elegibles creados desde la plantilla / todos los servicios nuevos elegibles * 100` durante el periodo | Uso de la plantilla / catálogo de servicios | ≥ 70 % cuando se estabilice el despliegue |

## Reglas de medición

1. Acordar las definiciones de los eventos de inicio y fin antes del laboratorio.
2. Registrar todos los intentos, incluidos los fallidos; no omitir ejecuciones sin éxito.
3. Aplicar las mismas reglas de inclusión a la línea base y al Golden Path.
4. Separar el tiempo de trabajo humano del tiempo transcurrido si hay esperas por revisiones o ejecutores.
5. Informar el tamaño de la muestra (`n`) y la mediana; evitar conclusiones contundentes con muestras pequeñas.
6. No recopilar código fuente, instrucciones enviadas a la IA ni datos personales para calcular estos indicadores.

## Protocolo del piloto

- Si el tamaño de la clase lo permite, realizar al menos 3 creaciones manuales y 3 con la plantilla.
- Registrar los cinco indicadores en `metrics/metrics.csv`.
- Comparar la línea base con el Golden Path y explicar las ventajas y desventajas observadas.
- Si no existe automatización para un indicador, registrarlo manualmente e indicar el método de recopilación.

## Otros indicadores sugeridos

- Tiempo de ciclo de una solicitud de cambios: desde que se abre hasta que se integra.
- Tasa de fallos de CI: ejecuciones de CI fallidas / total de ejecuciones de CI.
- Frecuencia de despliegue y tasa de fallos de cambios, una vez incorporado el despliegue.
- Satisfacción del desarrollador: encuesta breve y anónima de 1 a 5.

## Importante

Los flujos incluidos validan las pruebas y la compilación y ejecutan CodeQL. Que el flujo termine correctamente no certifica que el servicio esté listo para producción. El cumplimiento de estándares debe basarse en controles explícitos, versionados y respaldados por las reglas de la organización.
