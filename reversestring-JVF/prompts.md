
# Chatbot used

OpenRouter -> modelo auto (Gemini 2.5 Flash light) 
He querido probar algo diferente, asi que he usado OpenRouter, pero veo que ha usado un modelo auto, que no supe encontrar cual fue.

-------------

# Prompt used

# Instrucción

Crea una pagina web que invierta el orden de una cadena de texto

Ejemplos: 
- si se introduce AI4Devs, devuelve sveD4IA
- si se introduce Javier, devuelve reivaJ

## Stack tecnologico

Usa javascript y VanillaJS

## Diseño

- Usa un titulo conveniente, centrado 
- Usa una caja de texto para introducir el texto
- El resultado se renderiza en tiempo real debajo del cuadro de texto
- Escribe una pequeña descripcion de lo que hace la web
- En la pestaña del tab debe decir Reverse String Web. Que sera el titulo de la pagina
- Has un footer con Javier Villarroel marzo 2026
- Limita la entrada de texto a 300 caracteres

- has un diseño basado en Material design, que sea minimalista pero moderno, escoge una tipografia adecuada tipo Montserrat, y also en modo oscuro. No uses CSS extra , hay muy pocas cosas lo haremos con VanillaJS

# Outputs

Escribe 2 archivos:

index.html para la pagina y script.js para la lógica para el reverse string

la semilla de index.html es:

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reverse String</title>    
</head>
<body>
<script src="script.js"></script>
</body>
</html>

# Condiciones

Prioriza que el codigo sea legible por personas no tecnicas, comentalo adecuadamente pero brevemente y crea una pequeña documentación

-------------

