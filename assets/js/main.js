// Calculadora de Promedio Ponderado

// Mostrar instrucciones al usuario
alert("CALCULADORA DE PROMEDIO PONDERADO\n\n" +
      "Este programa calcula el promedio de curso con las siguientes ponderaciones:\n\n" +
      "• Nota 1: 25%\n" +
      "• Nota 2: 35%\n" +
      "• Nota 3: 40%\n\n" +
      "A continuación ingresará la cantidad de alumnos y sus notas.");

// Solicitar la cantidad de alumnos
var cantidadAlumnos = prompt("Ingrese la cantidad de alumnos:");
cantidadAlumnos = parseFloat(cantidadAlumnos);

// Validar que sea un número válido
if (isNaN(cantidadAlumnos) || cantidadAlumnos <= 0) {
    alert("Debe ingresar un número válido de alumnos.");
} else {
    // Mostrar encabezado en la página
    document.write("<h2>Resultados de Promedios Ponderados</h2>");
    document.write("<p><strong>Cantidad de alumnos:</strong> " + cantidadAlumnos + "</p>");
    document.write("<p><em>Ponderaciones: Nota 1 (25%), Nota 2 (35%), Nota 3 (40%)</em></p>");
    document.write("<hr>");
    
    // Procesar cada alumno
    for (var i = 1; i <= cantidadAlumnos; i++) {
        // Solicitar las 3 notas
        var nota1 = parseFloat(prompt("Alumno " + i + " - Ingrese la Nota 1 (25%):"));
        var nota2 = parseFloat(prompt("Alumno " + i + " - Ingrese la Nota 2 (35%):"));
        var nota3 = parseFloat(prompt("Alumno " + i + " - Ingrese la Nota 3 (40%):"));
        
        // Calcular el promedio ponderado
        var promedioPonderado = (nota1 * 0.25) + (nota2 * 0.35) + (nota3 * 0.40);
        
        // Redondear a 2 decimales
        promedioPonderado = promedioPonderado.toFixed(2);
        
        // Mostrar en consola
        console.log("Alumno " + i + ":");
        console.log("  Nota 1: " + nota1);
        console.log("  Nota 2: " + nota2);
        console.log("  Nota 3: " + nota3);
        console.log("  Promedio Ponderado: " + promedioPonderado);
        
        // Mostrar en la página
        document.write("<div class='alumno'>");
        document.write("<h3>Alumno " + i + "</h3>");
        document.write("<p><strong>Nota 1 (25%):</strong> " + nota1 + "</p>");
        document.write("<p><strong>Nota 2 (35%):</strong> " + nota2 + "</p>");
        document.write("<p><strong>Nota 3 (40%):</strong> " + nota3 + "</p>");
        document.write("<p class='promedio'><strong>Promedio Ponderado:</strong> " + promedioPonderado + "</p>");
        document.write("</div>");
    }
    
    document.write("<hr>");
    document.write("<p class='footer'>Cálculo completado para " + cantidadAlumnos + " alumno(s)</p>");
}
