import fs from "node:fs";
import path from "node:path";

let total = 0;
let aprobadas = 0;

function revisar(directorio) {
  for (const archivo of fs.readdirSync(directorio)) {
    const ruta = path.join(directorio, archivo);

    if (fs.statSync(ruta).isDirectory()) {
      revisar(ruta);
      continue;
    }

    if (!ruta.toLowerCase().endsWith(".webp")) {
      continue;
    }

    total++;

    const datos = fs.readFileSync(ruta);

    const formatoValido =
      datos.length >= 12 &&
      datos.toString("ascii", 0, 4) === "RIFF" &&
      datos.toString("ascii", 8, 12) === "WEBP";

    if (!formatoValido) {
      console.log("FAIL", ruta, "Formato inválido");
      process.exitCode = 1;
      continue;
    }

    const bloques = [];
    let posicion = 12;
    let estructuraValida = datos.readUInt32LE(4) + 8 === datos.length;

    while (posicion + 8 <= datos.length) {
      const tipo = datos.toString("ascii", posicion, posicion + 4);

      const peso = datos.readUInt32LE(posicion + 4);
      const siguiente = posicion + 8 + peso + (peso % 2);

      if (siguiente > datos.length) {
        estructuraValida = false;
        break;
      }

      bloques.push(tipo);
      posicion = siguiente;
    }

    const metadatos = bloques.filter(
      (tipo) => tipo === "EXIF" || tipo === "XMP ",
    );

    if (
      !estructuraValida ||
      posicion !== datos.length ||
      metadatos.length > 0
    ) {
      console.log("REVISAR", ruta, bloques.join(", "));
      process.exitCode = 1;
      continue;
    }

    aprobadas++;

    console.log("PASS", ruta, bloques.join(", "));
  }
}

revisar("assets/img");

if (total === 0) {
  process.exitCode = 1;
}

console.log(`\nResultado: ${aprobadas}/${total} PASS`);
