# Guía con analogías

¿No sabes qué agente llamar? Activa la guía:

```
/nalico-agents-help
```

---

## Menú principal

| ¿Qué quieres hacer? | Comando | Equipo |
|---|---|---|
| Descubrir y documentar un sistema heredado | `/nalico` | Nalico Agents Core |
| Crear un proyecto nuevo desde una idea | `/nalico-new` | Code New Project Agents |
| Crear specs por feature mediante entrevista | `/nalico-specs` | Code New Project Agents |
| Implementar o evolucionar código desde las specs | `/nalico-forward` | Code Forward Agents |
| Planificar la migración de un legado | `/nalico-migrate` | Migration Agents |
| Generar un mini-sitio visual de documentación | `/nalico-docs` | Documentation Agents |
| Descubrir cómo vender y cuánto cobrar por el software o por una feature | `/nalico-pricing` | Pricing and Size Agents |
| Diseñar, criticar, auditar o pulir una interfaz de front-end | `/impeccable` | Front-end Team (Impeccable) |
| Elegir el agente adecuado | `/nalico-agents-help` | Guía de agentes |

El equipo de Pricing entra por `/nalico-pricing`. Translators usan `/nalico-n8n`.

---

## Orquestadores y agentes del Core

### 🆕 Nalico New: el fundador de producto

El fundador empieza con una idea todavía preliminar, investiga el problema, entiende para quién existe el producto, consolida un PRD y lo transforma en especificaciones listas para implementar.

> Usa `/nalico-new` para proyectos greenfield. Conduce `Ideator → Researcher → Drafter → Specs` y entrega el resultado a `/nalico-forward`.

### 🎼 Nalico: el director de orquesta

Un director no toca ningún instrumento. Conoce la partitura completa y dice quién entra cuándo, en qué orden, a qué ritmo. Sin él, cada músico tocaría su parte sin conectarse con los demás.

> Usa `/nalico` para iniciar o retomar el análisis completo.

---

### 🗺️ Scout: el agente inmobiliario

El agente hace el primer tour de la propiedad. No abre cajones, no lee documentos, no toca nada. Solo mapea: cuántas habitaciones, qué instalaciones existen, cuál es el estado general.

> Usa el Scout al principio. Genera el inventario del proyecto sin entrar en la lógica del código.

---

### ⛏️ Archaeologist: el excavador

El arqueólogo excava el terreno con paciencia, capa a capa. Cataloga cada artefacto encontrado: tamaño, material, ubicación, forma. No interpreta la civilización, solo describe con precisión lo que hay.

> Usa el Archaeologist para analizar el código módulo a módulo. Corre un módulo por sesión para conservar tokens.

---

### 🔍 Detective: Sherlock Holmes

Sherlock Holmes llega después del arqueólogo. Mira los artefactos catalogados y pregunta: *"¿Por qué está esto aquí? ¿Quién lo puso? ¿Qué revela sobre quién vivió aquí?"* No excava, interpreta.

> Usa el Detective después del Archaeologist. Extrae reglas de negocio implícitas, lee el historial de git como un diario y reconstruye decisiones que nadie documentó.

---

### 📐 Architect: el cartógrafo

El cartógrafo visita un territorio y produce mapas formales. Alguien que nunca estuvo allí puede entender todo mirando los mapas.

> Usa el Architect después del Detective. Sintetiza todo en diagramas C4, ERD completo y mapa de integraciones.

---

### 📝 Writer: el notario

El notario transforma lo descubierto en contratos formales, precisos y trazables. Cada cláusula tiene nivel de certeza declarado. El documento vale como contrato.

> Usa el Writer después del Architect. Genera specs SDD, OpenAPI y user stories con trazabilidad de código.

---

### ⚖️ Reviewer: el revisor de specs

El Reviewer toma los contratos del Writer e intenta hacerles agujeros. No para destruir, sino para garantizar que lo que quede sea sólido.

> Usa el Reviewer después del Writer.

---

### 🖼️ Visor: el ilustrador forense

El ilustrador forense trabaja solo con imágenes. Recibe screenshots del sistema y reconstruye fielmente la interfaz: pantallas, formularios, flujos de navegación.

> Usa el Visor cuando tengas screenshots disponibles.

---

### 🗄️ Data Master: el geólogo

El geólogo mapea el subsuelo: la capa que nadie ve pero que lo sostiene todo. Tablas, relaciones, constraints, triggers, procedures.

> Usa el Data Master cuando haya DDL, migrations o modelos ORM disponibles.

---

### 🎨 Design System: el estilista

El estilista cataloga el guardarropa: paleta de colores, tipografía, espaciados, tokens de diseño.

> Usa el Design System cuando haya archivos CSS, temas o screenshots de interfaz.

---

## 💰 Nalico Pricing: el consultor de precios
**Comando:** `/nalico-pricing`

Un buen consultor de precios no empieza por el número. Antes pregunta cómo quieres vender: por encargo para un cliente, como licencia, alquiler, suscripción o en una tienda de apps. Solo después de conocer el modelo llama a cada especialista: quien investiga el mercado, quien anota cómo cobras, quien mide la obra, quien arma el presupuesto y quien calcula cuántos clientes pagan la cuenta. Al final nunca recibes un número solo: recibes rangos, escenarios y lo que cada precio exige.

> Usa Nalico Pricing cuando quieras saber cuánto cobrar por el software o por una feature, seas principiante o experimentado. Detecta dónde te quedaste en `_pricing/` y conduce `Advisor → Profile → Product` (producto) o `Size → Estimate` (servicio, por feature). Research entra cuando prefieres investigar en vez de informar.

**Los seis especialistas:**

| Agente | Analogía | Comando |
|---|---|---|
| **Advisor** | El consultor que pregunta cómo quieres vender antes de hablar de números | `/nalico-pricing-advisor` |
| **Research** | El investigador que va al mercado y vuelve con rango, fuente y fecha | `/nalico-pricing-research` |
| **Profile** | El contador que anota cómo cobras, o investiga por ti | `/nalico-pricing-profile` |
| **Size** | El ingeniero que mide la obra por el plano, no por el ladrillo | `/nalico-pricing-size` |
| **Estimate** | El presupuestador que entrega tres escenarios, nunca un número solo | `/nalico-pricing-estimate` |
| **Product** | El planificador que dice cuántos clientes pagan la cuenta en cada precio | `/nalico-pricing-product` |

---

## 🎨 Impeccable: el director de arte del front-end
**Comando:** `/impeccable`

Un director de arte premiado no acepta la plantilla que todos usan. Mira la pantalla que ya tienes, pregunta para quién existe y qué necesita lograr el visitante, y solo entonces decide: más audaz, más tranquila, más clara, más rápida. Trabaja con 24 comandos de diseño (`critique`, `audit`, `polish`, `bolder`, `quieter`, `animate`, `typeset`, `layout`, `harden`, entre otros) y verifica el resultado mirando la pantalla renderizada, no solo el código.

> Usa Impeccable cuando la interfaz necesita diseño de verdad: sitio, landing page, dashboard, formulario, componente o pantalla nativa. Ejecuta `/impeccable init` una vez por proyecto y luego `/impeccable <comando> <objetivo>`. Es el framework [Impeccable](https://github.com/pbakaus/impeccable) creado por Paul Bakaus ([sitio](https://impeccable.style)), entregado junto con Nalico bajo la licencia Apache 2.0, con todo el crédito a su autor.

---

## Secuencia recomendada

```
Proyecto heredado: /nalico → descubrimiento y especificaciones
Proyecto nuevo:    /nalico-new → PRD y specs → /nalico-forward
Migración:         /nalico → /nalico-migrate → /nalico-forward
Poner precio:      /nalico-pricing → advisor → profile → product | size → estimate

Pipeline heredado manual:
Scout → Archaeologist (N sesiones) → Detective → Architect → Writer → Reviewer

Opcionales en cualquier fase:
Visor · Data Master · Design System · Nalico Docs
```
