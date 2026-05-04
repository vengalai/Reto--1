const tareas = [
  { descripcion: "Hacer la tarea de matemáticas", tipo: "simple" },
  { descripcion: "Estudiar para el examen", tipo: "importante" },
  { descripcion: "Entregar proyecto final", tipo: "critica" }
];

function ejecutarTarea(tarea, callback) {
  let tiempo;

  if (tarea.tipo === "simple") {
    tiempo = 1000;
  } else if (tarea.tipo === "importante") {
    tiempo = 2000;
  } else if (tarea.tipo === "critica") {
    tiempo = 3000;
  }
 setTimeout(() => {
    setTimeout(() => {
      console.log("Tarea completada: " + tarea.descripcion);
      callback();
    }, 1000);

  }, tiempo);
}

function registroFinal() {
  console.log("Todas las tareas han sido registradas exitosamente.");
}

let tareasCompletadas = 0;

tareas.forEach((tarea) => {
  ejecutarTarea(tarea, () => {
    tareasCompletadas++;

    if (tareasCompletadas === tareas.length) {
      registroFinal();
    }
  });
});