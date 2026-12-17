# Instrucciones del repositorio para GitHub Copilot

## Arquitectura
- Utiliza TypeScript en modo estricto.
- Mantén separadas la configuración HTTP, la lógica de negocio y el acceso a datos.
- Prefiere módulos pequeños, cohesionados y con tipos explícitos.
- No añadas una base de datos, un framework o una dependencia salvo que la tarea lo requiera.

## Calidad
- Añade o actualiza pruebas para cada cambio de comportamiento.
- Cuando corresponda, incluye casos positivos, negativos y de límites.
- Mantén exitosos `npm test` y `npm run build`.
- Utiliza respuestas de error consistentes y códigos de estado HTTP apropiados.

## Seguridad
- Nunca incluyas, imprimas ni confirmes en el repositorio credenciales, tokens, datos personales o secretos.
- Valida las entradas no confiables y evita la ejecución dinámica insegura.
- No desactives ni eludas controles de seguridad para hacer que un flujo pase.
- Explica las decisiones que afecten la seguridad y solicita revisión humana cuando sea necesario.

## Documentación
- Actualiza README.md cuando cambien comandos, endpoints, configuración o comportamiento.
- Actualiza docs/architecture.md si hay cambios importantes en la arquitectura.
- Documenta las variables de entorno en `.env.example`; nunca pongas allí valores reales.

## Solicitudes de cambios
- Resume el problema, la solución, las pruebas realizadas, los riesgos y las tareas pendientes.
- No afirmes que las pruebas pasaron si realmente no se ejecutaron.
