---
slug: /contribute
title: "Cómo enviar un PR a CS Grad: del fork a la publicación"
sidebar_label: "Cómo enviar un PR"
description: "El proceso completo para enviar un PR a CS Grad: hacer fork del repositorio, crear una rama, previsualizar en local, qué comprobaciones ejecutar, cómo redactar el PR y cómo se publica el sitio automáticamente tras el merge."
---

# Cómo enviar un PR a CS Grad

Las guías de programas, los documentos útiles y el código del sitio de CS Grad están en el [repositorio de GitHub csms-apply/csgrad](https://github.com/csms-apply/csgrad). Puedes enviar un Pull Request (PR) para completar la guía de un programa, corregir información desactualizada o arreglar problemas del sitio.

:::tip ¿Solo quieres enviar tus resultados de admisión?
Los resultados de admisión (DP) no se envían por PR: basta con llenar el formulario en el sitio. Consulta [Cómo enviar un DP](/datapoints-submission-guide).
:::

## Qué contenido conviene enviar por PR

| Lo que quieres hacer | Dónde se cambia |
| --- | --- |
| Modificar o agregar la guía de un programa | Las carpetas por nivel dentro de `docs/` (`SSS`, `SS`, `S`, `A+`, `A`, `A-`, `B+`, `B`, `B-`, `C+`); un archivo `.md` por programa |
| Modificar o agregar un "documento útil" | `docs/useful_docs/` |
| Agregar imágenes | `static/img/`; en el documento se referencian como `/img/nombre-del-archivo` |
| Arreglar funciones o estilos del sitio | `src/` (las páginas están en `src/pages/`) |

Si solo vas a cambiar unas pocas palabras, no hace falta montar el entorno en local: abre el archivo en GitHub y haz clic en el botón del lápiz, arriba a la derecha. GitHub hará el fork y creará el PR por ti.

## Paso 1: haz fork del repositorio

1. Abre el [repositorio del proyecto CS Grad](https://github.com/csms-apply/csgrad) y haz clic en Fork, arriba a la derecha

![Botón Fork del repositorio de CS Grad en GitHub](/img/en/fork.png)

2. Haz clic en Create fork para copiar el proyecto a tu propia cuenta

![Formulario de GitHub para crear el fork de CS Grad](/img/en/createfork.png)

## Paso 2: clona el repositorio y crea una rama

Sustituye `<tu-usuario>` por tu nombre de usuario de GitHub:

```bash
git clone https://github.com/<tu-usuario>/csgrad.git
cd csgrad
git checkout -b docs/update-cmu-mscs
```

El nombre de la rama es libre, siempre que deje ver qué se cambió; por ejemplo, `docs/update-cmu-mscs` o `fix/tracker-typo`. No trabajes directamente sobre `main`.

## Paso 3: previsualiza en local

Necesitas Node.js 20, o bien 22 o superior (el CI usa Node.js 24).

```bash
npm ci
npm start
```

El navegador abrirá `http://localhost:3000`, y la página se recargará sola cada vez que guardes un archivo.

## Paso 4: modifica el contenido

### Cómo escribir la guía de un programa

Cada archivo de programa empieza con un bloque de front matter, seguido del texto. Para agregar un programa, toma como modelo los archivos que ya existen en la carpeta del mismo nivel:

```md
---
slug: mit-cse
title: "Guía de admisión de MIT CSE: cursos y experiencia en el programa"
sidebar_label: "MIT CSE"
description: "Una o dos frases que resuman el programa; aparecen en los resultados de búsqueda."
---

# MIT CSE

## Panorama del programa

## Nivel de admisión y casos

## Resultados laborales

## Paso al PhD
```

Algunos requisitos:

- Escribe hechos y, en lo posible, indica la fuente (enlace al sitio oficial, informe de empleo, tu propia experiencia). Para datos que cambian, como el número de admitidos, la matrícula o las fechas límite, guíate por lo que diga hoy el sitio oficial.
- En los casos de admisión o de búsqueda de empleo, no incluyas información que permita identificar a una persona concreta (nombre, número de estudiante, datos de contacto, etc.).
- El `slug` determina la URL de la página. No cambies el `slug` de una página existente, porque los enlaces antiguos dejarían de funcionar.

### Después de cambiar el contenido en chino, regenera la versión en chino tradicional

La versión del sitio en chino tradicional se genera automáticamente a partir del contenido en chino simplificado. Siempre que cambies archivos de `docs/` o textos en chino de las páginas, ejecuta:

```bash
npm run generate:traditional
```

Después incluye en tu commit los cambios generados en `i18n/zh-Hant/`. Si no los incluyes, el CI fallará.

Las traducciones al inglés, japonés, coreano, vietnamita y español están en `i18n/<idioma>/` (la de español, en `i18n/es/`). Puedes actualizarlas en el mismo PR o cambiar solo el chino y dejar que los mantenedores completen los demás idiomas; basta con indicarlo en el PR.

## Paso 5: revisa antes de enviar

El CI ejecuta la compilación y las pruebas completas en cada PR, así que en local no hace falta correrlo todo: elige según lo que hayas cambiado.

| Qué cambiaste | Qué ejecutar en local |
| --- | --- |
| `docs/` o textos en chino | `npm run generate:traditional` y luego `npm run test:traditional` |
| Agregaste, renombraste o moviste archivos de programas | `npm run test:catalog` |
| Páginas o componentes (`src/`) | Mira en el navegador la página modificada y luego ejecuta `npm run test:ux` |
| Dependencias de `package.json` | `npm run test:dependencies` y `npm run audit:dependencies` |

Si quieres hacer una verificación completa en local, ejecuta `npm run build`. Ten en cuenta que el CI exige que la compilación **no produzca ningún warning** (por ejemplo, enlaces rotos); cualquier warning cuenta como fallo.

## Paso 6: haz commit y abre el PR

```bash
git add .
git commit -m "Actualiza la fecha límite de CMU MSCS para Fall 2027"
git push origin docs/update-cmu-mscs
```

Luego abre la página de tu fork. GitHub te mostrará el aviso Compare & pull request: haz clic y confirma que el destino es la rama `main` de `csms-apply/csgrad`.

Redacta el PR así:

- **Título**: una frase que diga con claridad qué cambiaste, por ejemplo "Actualiza la fecha límite de CMU MSCS para Fall 2027".
- **Descripción**: qué cambiaste, por qué y de dónde viene la información (enlace al sitio oficial o experiencia propia). Si cambiaste una página, adjunta una captura de pantalla.
- **Un PR, un solo asunto**: si modificas tres programas que no tienen relación entre sí, abre tres PR. Así la revisión es más rápida y ninguno bloquea a los otros.

## Qué pasa después del PR

1. **Comprobaciones automáticas del CI**: el PR activa las comprobaciones del workflow `Deploy Docusaurus`, que incluyen la auditoría de seguridad de dependencias, las pruebas del catálogo de programas y de enlaces antiguos, la compilación sin warnings, las pruebas del contenido en chino tradicional y las comprobaciones de SEO. Si es tu primera contribución, puede que el CI no empiece hasta que un mantenedor lo apruebe.
2. **Revisión de los mantenedores**: si hay algo que corregir, te dejarán un comentario en el PR. Sigue haciendo commits en la misma rama y el PR se actualizará solo.
3. **Merge y publicación**: una vez hecho el merge a `main`, el CI se ejecuta de nuevo y, si pasa, el sitio se despliega automáticamente en [csgrad.com](https://csgrad.com/); normalmente los cambios se ven en pocos minutos. Si el CI falla, en línea se mantiene la versión anterior y nada se rompe.

## Licencia

Al enviar un PR aceptas publicar tu contribución bajo las licencias actuales del repositorio:

- Código del sitio (`src/`, `plugins/`, `scripts/` y los archivos de configuración de la raíz): MIT
- Contenido de las guías e imágenes (`docs/`, `i18n/`, `research/`, `static/`): CC BY-NC-SA 4.0

## Si tienes problemas

Puedes preguntar en [GitHub Issues](https://github.com/csms-apply/csgrad/issues), en [Discord](https://discord.gg/g9x4WCX2xz) o en el grupo de QQ (1039432843).
