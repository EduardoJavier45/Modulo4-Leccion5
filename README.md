# Calculadora de Promedio Ponderado - Módulo 4 Lección 5

## Curso
**DESARROLLO DE APLICACIONES FRONT-END TRAINEE V2.0**  
Código: RTD-24-01-06-0021-1

## Descripción
Aplicación web que calcula el promedio ponderado de las notas de múltiples alumnos, permitiendo ingresar la cantidad de estudiantes y sus 3 notas con ponderaciones específicas.

## Funcionalidades

- Muestra instrucciones claras al usuario mediante `alert()`
- Solicita la cantidad de alumnos
- Para cada alumno, solicita 3 notas
- Calcula el promedio ponderado con ponderaciones específicas
- Muestra resultados individuales en pantalla
- Registra datos en la consola del navegador

## Ponderaciones

| Nota | Ponderación |
|------|-------------|
| Nota 1 | 25% |
| Nota 2 | 35% |
| Nota 3 | 40% |

## Fórmula del Promedio Ponderado

```
Promedio = (Nota1 × 0.25) + (Nota2 × 0.35) + (Nota3 × 0.40)
```

## Conceptos Utilizados

- `alert()` - Mostrar instrucciones al usuario
- `prompt()` - Entrada de datos
- `parseFloat()` - Conversión de cadenas a números flotantes
- `isNaN()` - Validación de números
- Variables (`var`)
- Bucle `for` - Iteración para múltiples alumnos
- Operadores aritméticos (multiplicación, suma)
- `toFixed()` - Redondeo de decimales
- `document.write()` - Salida en HTML
- `console.log()` - Salida en consola

## Validaciones

- Verifica que la cantidad de alumnos sea un número válido
- Verifica que sea mayor a 0
- Convierte todas las entradas a tipo flotante con `parseFloat()`

## Estructura del Proyecto

```
Modulo4-Leccion5/
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── media/
├── index.html
└── README.md
```

## Uso

1. Abrir `index.html` en el navegador
2. Leer las instrucciones en el cuadro de alerta
3. Ingresar la cantidad de alumnos
4. Para cada alumno, ingresar las 3 notas
5. Ver los resultados en la página web
