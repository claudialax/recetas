![Nuestras recetas: la lista de recetas, los recetarios y el modo cocina](portada.jpg)

# Nuestras recetas

Una aplicación web para guardar recetas en común y decidir qué cocinar. Cada persona entra con su cuenta, todas comparten el mismo recetario y funciona igual en el móvil, la tableta y el ordenador.

## Demostración

<p align="center">
  <img src="demo.gif" alt="Se abre el libro, se busca «pollo», la app elige un plato al azar y se cocina una receta paso a paso" width="300">
</p>

<p align="center"><sub>Abrir el recetario, buscar por ingrediente, pedir una sugerencia y cocinar.</sub></p>

## Un vistazo

| Recetarios | Receta | Modo cocina |
|:---:|:---:|:---:|
| <img src="captura-mesa.jpg" alt="Mesa de cocina con dos recetarios" width="250"> | <img src="captura-receta.jpg" alt="Receta de lentejas estofadas" width="250"> | <img src="captura-cocina.jpg" alt="Lentejas estofadas en modo cocina, con el primer paso hecho" width="250"> |
| Varios libros, cada uno con su nombre, su portada y sus miembros. | Resumen, ingredientes y pasos. Lo que falta va a la compra con un toque. | Los pasos se marcan al avanzar y los tiempos se convierten en temporizadores. |

## Ejemplos de uso

**«Tengo pollo en la nevera.»**
Al escribir `pollo` en el buscador aparecen solo las recetas que lo llevan. Con `pollo, limón`, las que llevan ambos.

**«No sé qué hacer de cena.»**
Se marca *Cena*, se elige el tiempo disponible y se pulsa *Elige por mí*. La app propone un plato y evita los de los últimos días.

**«Estoy en el supermercado.»**
La lista de la compra es común. Se puede abrir sin conexión, y los cambios se envían al recuperarla.

**«Quiero un libro aparte con las recetas de mi madre.»**
Se crea otro recetario, se elige el color de la portada y se invita solo a quien corresponda.

## Funciones

- Búsqueda por plato o ingredientes, y filtros por tipo, comida o cena, tiempo y favoritas.
- Registro de la última vez que se hizo cada plato.
- Control opcional de lo que hay en casa.
- Colores, letra y tema claro u oscuro para cada persona, guardados en su cuenta.
- Instalable en la pantalla de inicio del móvil.

## Tecnología

| Parte | Herramienta |
|---|---|
| Interfaz | HTML, CSS y JavaScript, sin frameworks ni compilación |
| Cuentas | Firebase Authentication |
| Datos | Cloud Firestore, con acceso limitado a los miembros de cada recetario |
| Uso sin conexión | Service worker y caché local de Firestore |
| Publicación | GitHub Pages |

Las recetas no se guardan en este repositorio. Las que aparecen en las imágenes son ejemplos.

## Derechos

© 2026 claudialax. Todos los derechos reservados. No se permite copiar, modificar ni distribuir este código sin autorización.
