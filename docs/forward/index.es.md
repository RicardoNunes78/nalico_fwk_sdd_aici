# Code Forward Agents

El Team **Code Forward Agents** toma las specs producidas por el descubrimiento y conduce la evolución: desde una idea libre hasta código corriendo, siempre anclado a los artefactos del legado ya extraídos por Nalico.

Marcado por defecto en el instalador.

---

## Pipeline

```
/nalico-forward         (orquestador, detecta la etapa y sugiere el próximo skill)
        │
        ▼
/nalico-requirements
        │
        ▼
/nalico-clarify           (opcional, aclara ambigüedad)
        │
        ▼
/nalico-plan            (enfoque técnico como delta sobre el legado)
        │
        ▼
/nalico-to-do           (tareas atómicas, IDs, dependencias, paralelismo)
        │
        ▼
/nalico-audit           (opcional, cross-check requirements x roadmap x actions)
/nalico-quality         (opcional, calidad textual del requirements)
        │
        ▼
/nalico-coding          (ejecuta actions.md como código)
        │
        ▼
/nalico-add             (opcional y repetible, enmienda corta: spec primero, luego código)
        │
        ▼
/nalico-sync            (opcional, converge la entrega en _nalico_sdd/addenda/)
```

`/nalico-forward` es el punto de entrada opcional del ciclo: observa el estado actual y dice cuál es el próximo skill. Útil cuando no recuerdas dónde te detuviste.
`/nalico-principles` corre separado, gestiona principios duraderos del proyecto.
`/nalico-resume` intercambia la feature activa por una pausada.

---

## Agentes

| Agente | Stage | Función |
|--------|-------|---------|
| `nalico-forward` | orchestrator | Detecta la etapa física de la feature activa en `_nalico_forward/` y sugiere el próximo skill del ciclo. No escribe artefactos, solo enruta. |
| `nalico-requirements` | requirements | Convierte una idea libre en un `requirements.md` completo, anclado a los artefactos de la pipeline reversa. |
| `nalico-clarify` | clarify | Hasta cinco preguntas dirigidas para resolver puntos abiertos del `requirements.md` e integrar las respuestas. |
| `nalico-plan` | plan | Esboza el enfoque técnico como delta sobre el legado: roadmap, investigation, data-delta, onboarding, interfaces. |
| `nalico-to-do` | to-do | Descompone el roadmap en acciones atómicas con IDs estables, dependencias y marcador de paralelismo. |
| `nalico-audit` | audit | Auditor estrictamente lector: contradicciones y lagunas entre requirements, roadmap y actions, con severidad reportada. |
| `nalico-quality` | quality | Revisa la claridad de la escritura del `requirements.md`. No verifica tests de implementación. |
| `nalico-coding` | coding | Ejecuta `actions.md` como código real, actualiza checkboxes y deja `legacy-impact.md` y `regression-watch.md`. |
| `nalico-add` | add | Opcional y repetible, después del coding. Enmienda corta en la feature entregada: registra en `## Emendas` en `requirements.md` e implementa en el mismo paso. Rechaza lo que exija dependencia nueva, cambio de schema o contrato, superficie pública nueva, camino de auth, o lo que esté fuera del alcance de la feature activa. |
| `nalico-sync` | sync | Opcional, después del coding. Destila la feature entregada en una adenda en `_nalico_sdd/addenda/`, manteniendo la extracción representativa hasta la siguiente re-extracción. No edita los artefactos originales. |
| `nalico-principles` | principles | Crea y mantiene principios duraderos del proyecto, separados de los requisitos de cada feature. |
| `nalico-resume` | resume | Retoma una feature pausada listada en `paused-features` de `active-requirements.json`. |

---

## Dónde caen los artefactos

Cada feature vive en su propia carpeta bajo `_nalico_forward/`. La ruta exacta se lee del campo `forward_folder` en `.nalico/state.json`.

Los Code Forward Agents nunca tocan el código legado sin supervisión, ni editan los artefactos del Discovery Team. Consumen las salidas de Discovery y escriben dentro de la carpeta forward.

La única excepción es `/nalico-sync`, que escribe en `_nalico_sdd/addenda/` — una carpeta nueva, creada solo para las adendas post-entrega. Los artefactos originales de la extracción (`architecture.md`, `domain.md`, specs) quedan intactos; la adenda solo apunta a las secciones que quedaron desfasadas.
