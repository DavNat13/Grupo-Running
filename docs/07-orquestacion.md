# Orquestación

Cómo se reparte el trabajo entre los modelos y los agentes, y cómo pasa una tarea de principio a fin.

## Roles

| Rol | Modelo | Responsabilidad | Cuándo entra |
|---|---|---|---|
| Orquestador | GPT-6 Astra | Lee la fase, divide en tareas, asigna agente y modelo, revisa resultados, decide el siguiente paso | Siempre, al inicio de cada fase y en cada tarea |
| Implementador | DeepSeek V4.1 Flash Free | Escribe código, pruebas y documentación de cada tarea | Tareas de rutina |
| Apoyo | GPT-6 Sol | Resuelve lo difícil: diagnóstico de fallas, decisiones de arquitectura, prompts | Solo cuando Astra lo pide o cuando DeepSeek falla dos veces seguidas |
| Revisor | Agente code-reviewer | Revisa cada PR contra las reglas de oro | En cada PR |
| Humano | David | Aprueba fases, merges y decisiones de producto | Antes de cerrar cada fase |

## Ciclo de una tarea

1. **Asignar.** Astra toma una tarea de `06-fases.md`, confirma que sus dependencias están cerradas y la pasa con el formato de traspaso.
2. **Rama.** Se crea `feat/F<fase>-<número>-<descripción corta>` desde la rama principal.
3. **Implementar.** DeepSeek hace el cambio con los skills indicados. Si toca base de datos, usa migraciones.
4. **Verificar.** Corre lint, tipos y pruebas locales. Si algo falla, intenta una vez; si vuelve a fallar, escala a Sol.
5. **PR.** Se abre el PR con la plantilla: tarea, cambios, pruebas, criterios cumplidos, criterios no verificados.
6. **Revisar.** code-reviewer revisa contra las reglas de oro. Los hallazgos vuelven al implementador.
7. **CI.** Debe quedar en verde.
8. **Aprobar.** David revisa y aprueba el merge.
9. **Cerrar.** Astra marca la tarea como hecha y anota la decisión en `09-bitacora.md`.

## Formato de traspaso

Cada vez que una tarea cambia de manos, el traspaso incluye:

```
Tarea: F5-02 Acción de votar
Objetivo: ...
Archivos a tocar: src/server/votes.ts, src/schemas/voto.ts, tests/unit/votes.test.ts
Archivos prohibidos: src/app/**, supabase/**
Reglas que aplican: 1, 3, 9, 10
Skills: separation-of-concerns, error-handling, early-return-pattern
Criterios de cierre: ...
Lo que ya se intentó: ...
```

## Seguridad en el ciclo

En el paso 6 (revisión), code-reviewer y security-auditor revisan cada PR contra `docs/10-infraestructura-seguridad.md`. Un hallazgo de seguridad bloquea el merge hasta corregirse. Astra incluye la sección "Seguridad" en el traspaso de cada tarea.

## Escalamiento

- Dos fallos seguidos del mismo test: se pasa a Sol con el error completo y el archivo involucrado. Sol usa root-cause-tracing antes de proponer cambios.
- Una decisión de producto que no está en `01-requisitos.md`: se detiene la tarea y se consulta a David.
- Una regla de oro que choca con la tarea: se detiene y se consulta. Nunca se salta una regla.

## Paralelismo

- Dentro de una fase, dos tareas pueden correr a la vez si no tocan los mismos archivos.
- Nunca dos fases a la vez.
- Dos implementadores no escriben en el mismo archivo.

## Control de costo

- Las tareas de rutina van siempre a DeepSeek.
- Astra mantiene resúmenes cortos de cada tarea en lugar de arrastrar conversaciones largas.
- Sol se usa por excepción. Si se usa más de tres veces en una fase, se anota en la bitácora para revisar el plan.

## Qué hacer cuando un modelo no está disponible

- Si DeepSeek no responde, Astra puede tomar la tarea de rutina con menos detalle y se anota en el PR.
- Si Astra no responde, la fase se pausa; no se cambia de orquestador a mitad de fase.
- Nunca se usa un modelo para aprobar lo que él mismo escribió.
