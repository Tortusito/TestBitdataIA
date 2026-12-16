# TestBitdataIA · WyForce Study

Plataforma estática en **Astro 5** (sin base de datos) para practicar **Tipo Test** y **Flashcards 3D** del Curso de Especialización en Inteligencia Artificial y Big Data.

**Denada chicos · Power By Wyforce**

## Comandos

```bash
npm run dev      # Servidor de desarrollo en localhost:4321
npm run check    # Verificación TypeScript y Astro
npm run build    # Compila web/dist y sincroniza ./dist para Vercel
```

## Cómo añadir nuevos temas o trimestres (2.º / 3.er Trimestre)

1. Exporta o recibe el HTML/JSON del test o flashcards.
2. Ejecuta el importador automático:

```bash
npm run import -- "/ruta/al/archivo.html" --subject pia --trimester t2 --label "2.º Trimestre" --kind test
npm run import -- "/ruta/al/flashcards.html" --subject pia --trimester t2 --label "2.º Trimestre" --kind flashcards
```

Astro detecta automáticamente cualquier nuevo archivo `web/src/data/banks/<asignatura>/<trimestre>.json`, lo valida con Zod en tiempo de compilación y actualiza las rutas estáticas.

## Despliegue en Vercel

El repositorio incluye `vercel.json` en la raíz (y en `web/`) apuntando a salida estática (`dist/`). Importa el repositorio directamente en Vercel sin variables de entorno ni bases de datos.
