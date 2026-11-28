"use strict";
const $ = (selector) => document.querySelector(selector);
const texto = (selector, value) => {
  const el = $(selector);
  if (el) el.textContent = value ?? "";
};
const elemento = (tag, className, content) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (content !== undefined) el.textContent = String(content);
  return el;
};
const URL_SEGURAS = new Set(["https:", "http:", "mailto:"]);

function enlaceSeguro(valor) {
  if (typeof valor !== "string" || !valor.trim()) {
    return null;
  }

  try {
    const url = new URL(valor.trim(), window.location.href);

    if (!URL_SEGURAS.has(url.protocol)) {
      return null;
    }

    if (url.username || url.password) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}
function enlaceExternoSeguro(valor) {
  if (typeof valor !== "string") {
    return null;
  }

  if (!/^https?:\/\//i.test(valor.trim())) {
    return null;
  }

  return enlaceSeguro(valor);
}

function emailSeguro(valor) {
  if (typeof valor !== "string") {
    return null;
  }

  const email = valor.trim();

  const formatoValido = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
    email,
  );

  return formatoValido ? enlaceSeguro(`mailto:${email}`) : null;
}
function lista(selector, items, render) {
  const root = $(selector);
  root.replaceChildren();
  (Array.isArray(items) ? items : []).forEach((item) =>
    root.append(render(item)),
  );
}
function renderizar(datos) {
  document.title = `${datos.nombre || "Portfolio"} | ${datos.profesion || "Profesional"}`;
  $('meta[name="description"]').content =
    datos.descripcion || "Portfolio profesional";
  if (/^#[0-9a-fA-F]{6}$/.test(datos.color || ""))
    document.documentElement.style.setProperty("--accent", datos.color);
  texto("#marca", datos.nombre || "Portfolio");
  texto("#etiqueta", datos.etiqueta);
  texto("#nombre", datos.nombre);
  texto("#profesion", datos.profesion);
  texto("#descripcion", datos.descripcion);
  texto("#ubicacion", datos.ubicacion);
  texto("#biografia", datos.biografia);
  texto("#mensaje-contacto", datos.mensaje_contacto);
  texto("#pie-nombre", datos.nombre);
  texto("#iniciales", datos.iniciales || "CV");

  // Fotografía profesional con respaldo de iniciales
  const retrato = $("#retrato");
  const iniciales = datos.iniciales || "CV";

  retrato.replaceChildren(elemento("span", "", iniciales));

  if (datos.foto) {
    const src = enlaceSeguro(datos.foto);

    if (src && /^https?:$/.test(new URL(src).protocol)) {
      const imagen = document.createElement("img");

      imagen.alt = `Fotografía de ${datos.nombre}`;
      imagen.loading = "eager";
      imagen.decoding = "async";

      imagen.addEventListener(
        "load",
        () => {
          retrato.replaceChildren(imagen);
        },
        { once: true },
      );

      imagen.src = src;
    }
  }

  // Frase destacada configurable
  texto(".floating-note strong", datos.frase_destacada || "genera confianza.");

  // Aviso opcional de demostración y créditos GM.DEV.

  const avisoDemo =
    typeof datos.aviso_demostracion === "string"
      ? datos.aviso_demostracion.trim()
      : "";

  const mostrarCreditos = datos.mostrar_creditos === true;

  texto("#texto-aviso-demo", avisoDemo);

  $("#texto-aviso-demo").hidden = !avisoDemo;
  $("#creditos-gmdev").hidden = !mostrarCreditos;

  $("#aviso-demo").hidden = !avisoDemo && !mostrarCreditos;

  if (datos.cv) {
    const cv = enlaceSeguro(datos.cv);
    if (cv && /^https?:$/.test(new URL(cv).protocol)) $("#enlace-cv").href = cv;
    else $("#enlace-cv").hidden = true;
  } else $("#enlace-cv").hidden = true;
  lista("#lista-experiencia", datos.experiencia, (item) => {
    const art = elemento("article", "timeline-item");
    art.append(elemento("span", "period", item.periodo));
    const body = elemento("div");
    body.append(
      elemento("h3", "", item.cargo),
      elemento("span", "meta", item.organizacion),
      elemento("p", "", item.descripcion),
    );
    art.append(body);
    return art;
  });
  lista("#lista-formacion", datos.formacion, (item) => {
    const art = elemento("article", "card");
    art.append(
      elemento("small", "", item.tipo),
      elemento("h3", "", item.titulo),
      elemento("p", "", item.institucion),
    );
    return art;
  });
  lista("#lista-habilidades", datos.habilidades, (item) =>
    elemento("span", "chip", item),
  );

  lista("#lista-proyectos", datos.proyectos, (item) => {
    const art = elemento("article", "card project-card");

    // Imagen opcional del proyecto
    if (item.imagen) {
      const src = enlaceSeguro(item.imagen);

      if (src && /^https?:$/.test(new URL(src).protocol)) {
        const img = document.createElement("img");

        img.src = src;
        img.alt = `Imagen del proyecto ${item.titulo}`;
        img.loading = "lazy";
        img.className = "project-image";

        // Si falla la carga, no mostrar imagen rota.
        img.addEventListener("error", () => img.remove());

        art.append(img);
      }
    }

    art.append(
      elemento("small", "", item.categoria),
      elemento("h3", "", item.titulo),
      elemento("p", "", item.descripcion),
    );

    if (item.url) {
      const href = enlaceExternoSeguro(item.url);

      if (href && /^https?:$/.test(new URL(href).protocol)) {
        const enlace = elemento("a", "", "Ver proyecto ↗");

        enlace.href = href;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";

        art.append(enlace);
      }
    }

    return art;
  });

  const contacto = datos.contacto || {};
  const formas = [
    ["Enviar email", emailSeguro(contacto.email)],
    [
      "WhatsApp",
      /^\d{8,15}$/.test(contacto.whatsapp || "")
        ? `https://wa.me/${contacto.whatsapp}`
        : null,
    ],
    ["LinkedIn", enlaceExternoSeguro(contacto.linkedin)],
    ["Sitio web", enlaceExternoSeguro(contacto.sitio)],
  ];
  const root = $("#lista-contacto");
  root.replaceChildren();
  formas.forEach(([titulo, url]) => {
    const href = url ? enlaceSeguro(url) : null;
    if (!href) return;
    const a = elemento("a", "", `${titulo} ↗`);
    a.href = href;
    if (!href.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    root.append(a);
  });

  const opciones = datos.secciones || {};

  for (const id of ["experiencia", "formacion", "habilidades", "proyectos"]) {
    const seccion = document.getElementById(id);
    const enlace = document.querySelector(`#navegacion a[href="#${id}"]`);

    const elementos = datos[id];

    const visible =
      opciones[id] !== false &&
      Array.isArray(elementos) &&
      elementos.length > 0;

    if (seccion) {
      seccion.hidden = !visible;
    }

    if (enlace) {
      enlace.hidden = !visible;
    }
  }

  // Numerar unicamente las secciones visibles.
  let numero = 1;

  document.querySelectorAll("main .section").forEach((seccion) => {
    if (seccion.hidden) return;

    const etiqueta = seccion.querySelector(".eyebrow");

    if (!etiqueta) return;

    const titulo = etiqueta.textContent.replace(/^\d+\s*\/\s*/, "");
    etiqueta.textContent = `${String(numero).padStart(2, "0")} / ${titulo}`;

    numero++;
  });
}
async function iniciar() {
  texto("#anio", new Date().getFullYear());
  const temaGuardado = localStorage.getItem("portfolio-tema");
  const tema =
    temaGuardado === "dark" || temaGuardado === "light"
      ? temaGuardado
      : matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  document.documentElement.dataset.theme = tema;
  $("#cambiar-tema").textContent = tema === "dark" ? "☀" : "☾";
  $("#cambiar-tema").addEventListener("click", () => {
    const nuevo =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nuevo;
    localStorage.setItem("portfolio-tema", nuevo);
    $("#cambiar-tema").textContent = nuevo === "dark" ? "☀" : "☾";
  });
  $("#menu-toggle").addEventListener("click", () => {
    const abierto = $("#navegacion").classList.toggle("open");
    $("#menu-toggle").setAttribute("aria-expanded", String(abierto));
  });
  document.querySelectorAll("nav a").forEach((a) =>
    a.addEventListener("click", () => {
      $("#navegacion").classList.remove("open");
      $("#menu-toggle").setAttribute("aria-expanded", "false");
    }),
  );
  try {
    const respuesta = await fetch("config/profesional.json", {
      cache: "no-cache",
    });
    if (!respuesta.ok) throw Error(`HTTP ${respuesta.status}`);
    renderizar(await respuesta.json());
  } catch (err) {
    console.error("Error cargando portfolio:", err);
    $("#error").hidden = false;
  }
}
iniciar();
