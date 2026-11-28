
# Portfolio CV Pro

**Producto digital de GM.DEV | v1.0.0**

Plantilla estática, profesional, responsive y configurable
para currículums digitales, portfolios y perfiles laborales.

## Público objetivo

- Profesionales titulados.
- Trabajadores de oficio.
- Trabajadores independientes.
- Estudiantes.
- Personas que buscan empleo.
- Emprendedores.

## Características

- Identidad profesional configurable mediante JSON.
- Fotografía opcional con alternativa de iniciales.
- Experiencia laboral, formación y habilidades.
- Proyectos con imágenes opcionales.
- Currículum PDF descargable.
- Secciones y navegación dinámicas.
- Numeración automática de secciones visibles.
- Modo claro y oscuro con persistencia local.
- Diseño responsive.
- Contacto configurable.
- Validación de protocolos y enlaces.
- Imágenes optimizadas en WebP.
- Aviso de demostración y créditos configurables.

## Tecnologías

- HTML5.
- CSS3.
- JavaScript vanilla.
- JSON.
- Git y GitHub Pages.

No requiere backend, base de datos ni dependencias
de producción externas.

## Ejecución local

Requisitos de desarrollo:

- Python 3.
- Node.js.
- Git.
- Navegador moderno.

Desde el directorio del proyecto:

```bash
python -m http.server 5501 --bind 127.0.0.1
```

Ingresar a http://127.0.0.1:5501/

No abrir index.html mediante file:// porque la carga
del archivo JSON requiere un servidor HTTP.

## Personalización

Editar config/profesional.json para definir:

- Identidad, profesión u oficio.
- Descripción y biografía.
- Fotografía y color principal.
- Trayectoria laboral y formación.
- Habilidades y proyectos.
- Canales de contacto.
- Currículum descargable.
- Visibilidad de secciones.
- Aviso de demostración y créditos.

Las secciones vacías o deshabilitadas se ocultan
automáticamente junto con sus enlaces de navegación.

Las fotografías y el CV son opcionales.

## Validaciones

```bash
node tests/validar-config.mjs
node --check assets/js/app.js
git diff --check HEAD
```

Complementar con pruebas manuales de navegación,
responsive, accesibilidad, enlaces y descarga del CV.

## Demostración comercial

El perfil de Adrián Méndez, arquitecto, constituye
una identidad ficticia creada para demostrar el producto.

La trayectoria, instituciones y proyectos presentados
son ejemplos demostrativos.

El correo example.com no corresponde a un canal
real de atención.

## Privacidad

La configuración JSON y los recursos publicados
son accesibles públicamente.

No almacenar credenciales, información confidencial
ni datos personales sin autorización.

Cada sitio de cliente debe contar con su propia
configuración y publicación independiente.

## Publicación

La aplicación puede publicarse mediante GitHub Pages
utilizando una rama previamente revisada.

Antes de publicar:

1. Validar el contenido.
2. Revisar recursos e historial Git.
3. Ejecutar las pruebas de aceptación.
4. Consolidar la versión.
5. Configurar GitHub Pages.
6. Verificar la URL HTTPS y todos los recursos.

## Estructura

- index.html: estructura de la página.
- assets/css/: estilos.
- assets/js/: lógica de presentación.
- assets/img/: recursos gráficos.
- assets/cv.pdf: CV demostrativo.
- config/: configuración profesional.
- docs/: documentación técnica.
- tests/: validaciones.

## Desarrollo

Producto desarrollado por GM.DEV.

https://jgmdevelopers.github.io/
