function procesarMensajes(mensajes) {
  return new Promise((resolve, reject) => {
    const largos = [];
    const medios = [];
    const cortos = [];
    const errores = [];

    const ids = new Set();
    const idsDuplicados = new Set();

    // Detectar duplicados
    for (const msg of mensajes) {
      if (ids.has(msg.id)) {
        idsDuplicados.add(msg.id);
      } else {
        ids.add(msg.id);
      }
    }

    for (const msg of mensajes) {
      const { id, texto } = msg;

      // Si es duplicado → error
      if (idsDuplicados.has(id)) {
        errores.push(msg);
        continue;
      }

      const longitud = texto.length;

      if (longitud > 20) {
        largos.push(msg);
      } else if (longitud >= 10) {
        medios.push(msg);
      } else {
        cortos.push(msg);
      }
    }

    const resultado = { largos, medios, cortos, errores };

    // Condición de promesa
    if (largos.length >= 2 && errores.length <= 1) {
      resolve(resultado);
    } else {
      reject(resultado);
    }
  });
}