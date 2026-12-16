# TestBitdataIA · Victoria FP Study

Plataforma web estática (**Astro 5 + TypeScript**) para practicar los **Tipo Test** y **Flashcards 3D** del **Curso de Especialización en Inteligencia Artificial y Big Data** (Victoria FP · Sanlúcar de Barrameda).

Diseñada con la identidad visual de **Victoria FP** en modo claro y oscuro, sin base de datos ni dependencias de red externas, optimizada para funcionar a **60/120 FPS** y desplegarse con un clic en **Vercel**.

---

## Características principales

- **5 asignaturas del curso** con soporte multi-trimestre (`1.er`, `2.º` y `3.er Trimestre`) y descubrimiento automático de bancos JSON validados con **Zod**.
- **Motor Tipo Test configurable**:
  - Selección libre de trimestres, unidades (`UD1`, `UD2`, `UD3`) y resultados de aprendizaje (`RA`).
  - Límite de preguntas (`10`, `20`, `30`, `45`, `60` o `Todas`) con reparto equilibrado opcional entre temas.
  - **3 modos de corrección**:
    1. *Instantánea al tocar*: valida y muestra la explicación al instante.
    2. *Comprobar una a una*: permite elegir opción y validar manualmente con **«Comprobar pregunta»**.
    3. *Examen completo*: responde todo el test con navegación libre por rejilla y bandera de revisión, corrigiendo al finalizar.
  - Penalización configurable (`3 fallos = -1 acierto`), barajado de preguntas/opciones, temporizador y repaso de falladas.
- **Flashcards 3D interactivas**:
  - Giro 3D CSS por hardware, filtro por temas y estado (*Me la sé*, *Tengo dudas*, *No me la sé*).
  - Atajos de teclado: `Espacio` girar · `←` / `→` navegar · `1` / `2` / `3` valorar.
- **Resultados descargables**:
  - Impresión / exportación a **PDF** (`@media print`), **Informe `.txt`**, **Excel `.csv`** (UTF-8 BOM) y **`.json`**, todos con marca de agua `Denada chicos · Power By Wyforce`.
- **Privacidad y rendimiento**:
  - **100 % sin base de datos**: todo el progreso se guarda localmente en `localStorage`.
  - **Cero CDNs externas**: tipografías locales (`@fontsource/inter`, `@fontsource/jetbrains-mono`), scroll inercial (`lenis`), cabeceras CSP/HSTS estrictas en `vercel.json`, `robots.txt`, `sitemap-index.xml`, `.well-known/security.txt` y página `404` personalizada.

---

## Banco actual de contenidos

| Código | Asignatura | Preguntas Test | Flashcards 3D | Estado |
| :--- | :--- | :---: | :---: | :--- |
| `PIA` | Programación de Inteligencia Artificial | 126 | 90 | 1.er Trimestre completo |
| `SAA` | Sistemas de Aprendizaje Automático | 110 | 60 | T1 activo · T2/T3 listos |
| `MIA` | Modelos de Inteligencia Artificial | 90 | 80 | T1 activo · T2/T3 listos |
| `BDA` | Big Data Aplicado | 167 | 90 | T1 activo · T2/T3 listos |
| `SBD` | Sistemas de Big Data | 115 | 36 | T1 activo · T2/T3 listos |
| **Total** | **5 módulos × 3 trimestres** | **608** | **356** | **964 ítems validados** |

---

## Requisitos y ejecución en local

Requiere **Node.js >= 20**.

```bash
# 1. Clonar repositorio
git clone https://github.com/Tortusito/TestBitdataIA.git
cd TestBitdataIA

# 2. Instalar dependencias (raíz y workspace web/)
npm install

# 3. Levantar servidor de desarrollo (localhost:4321)
npm run dev

# 4. Verificar tipos (Astro + TypeScript) y compilar producción
npm run check
npm run build
```

---

## Cómo añadir nuevos temas o trimestres (2.º / 3.er Trimestre)

El catálogo (`web/src/data/catalog.ts`) detecta automáticamente cualquier archivo `.json` añadido bajo `web/src/data/banks/<asignatura>/<trimestre>.json` y lo valida con Zod durante la compilación.

Puedes usar el script CLI incluido para extraer bancos desde archivos `.html` (que contengan `const BANK = [...]` o `const ALL = [...]`) o `.json`:

```bash
# Importar cuestionario tipo test
npm run import -- "/ruta/al/test.html" --subject sistemas-big-data --trimester t1 --label "1.er Trimestre" --kind test

# Importar mazo de flashcards
npm run import -- "/ruta/al/flashcards.html" --subject sistemas-big-data --trimester t1 --label "1.er Trimestre" --kind flashcards
```

Slugs válidos de asignaturas: `pia`, `saa`, `mia`, `big-data-aplicado`, `sistemas-big-data`.

---

## Despliegue en Vercel

1. Importa este repositorio en [Vercel](https://vercel.com/new).
2. Deja la configuración por defecto: `vercel.json` en la raíz ejecuta `npm run build` y publica el directorio estático `dist/`.
3. No requiere variables de entorno ni bases de datos.

---

## Estructura del proyecto

```text
TestBitdataIA/
├── package.json                 # Scripts raíz (dev, check, build, import)
├── vercel.json                  # Reglas de build estático y cabeceras OWASP/CSP
└── web/
    ├── astro.config.mjs         # Astro 5 static + @astrojs/sitemap
    ├── scripts/
    │   └── import-html.mjs      # CLI importador desde HTML/JSON
    ├── public/                  # Favicon SVG, manifest y headers estáticos
    └── src/
        ├── components/          # Header, Footer, ThemeToggle, Preloader, TestEngine, FlashcardsEngine
        ├── config/              # site.ts (navegación, Moodle, URLs) y schemas.ts (JSON-LD)
        ├── data/banks/          # Bancos JSON por asignatura y trimestre
        ├── layouts/             # BaseLayout.astro (Lenis, View Transitions, SEO, tema)
        ├── lib/                 # schemas-data.ts (validación Zod)
        ├── pages/               # Rutas dinámicas por asignatura, 404, robots.txt, security.txt y legales
        └── styles/              # global.css (tokens Victoria FP claro/oscuro y animaciones 60/120 FPS)
```

---

**Denada chicos · Power By Wyforce**
