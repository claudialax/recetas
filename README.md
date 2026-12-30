<p align="center">
  <img src="portada.jpg" alt="Tres pantallas de la app: la lista de recetas, la mesa con los recetarios y una receta en modo cocina" width="100%">
</p>

<h1 align="center">🍝 Nuestras recetas</h1>

<p align="center">
  <em>Un recetario compartido para no volver a preguntar «¿qué cenamos?»</em>
</p>

---

Nació de una duda de todas las noches: sabemos cocinar muchas cosas, pero nunca nos acordamos de ninguna. Aquí las apuntamos los dos, y la app nos ayuda a elegir.

## 🍳 Qué puede hacer

| | |
|---|---|
| 📖 **Recetarios compartidos** | Varios libros con su nombre y su portada, sobre una mesa de cocina. Cada uno se abre con su animación. |
| 🎲 **Elige por mí** | Propone un plato al azar, sin repetir lo de los últimos días. |
| 🔎 **Búsqueda y filtros** | Por ingredientes, tipo de plato, comida o cena, tiempo y favoritas. |
| 👩‍🍳 **Modo cocina** | Los pasos se marcan según avanzas, con temporizadores y la pantalla encendida. |
| 🧊 **En casa** | Apunta lo que hay en la nevera y mira qué se puede hacer con ello. |
| 🛒 **La compra** | Añade lo que falta desde cada receta, en una lista para todos. |
| 📅 **La última vez** | Recuerda cuándo hicimos cada plato y rescata los olvidados. |
| 🎨 **A tu gusto** | 16 colores, 9 letras y tema claro u oscuro, distintos para cada persona. |
| 📶 **Sin conexión** | Se abre sin internet, también en medio del súper. |

## 📱 Cómo se usa

1. Crea tu cuenta y un recetario.
2. Envía la invitación a quien quieras.
3. Añadid cada uno los platos que sabéis hacer.
4. En el móvil, añádela a la pantalla de inicio y ábrela como una app más.

## 🧁 De qué está hecha

- **HTML, CSS y JavaScript**, sin frameworks ni nada que compilar.
- **Firebase** para las cuentas y para guardar las recetas.
- **GitHub Pages** para publicarla.

Las recetas no están en este repositorio: solo las ve quien está en cada recetario.

<details>
<summary><strong>Qué hay en cada archivo</strong></summary>

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app entera: diseño y código |
| `config.js` | La conexión con el proyecto de Firebase |
| `firestore.rules` | Quién puede leer y escribir |
| `sw.js` | Hace que se abra sin conexión |
| `manifest.json` | Nombre, icono y colores al instalarla |
| `mesa-movil.webp`, `mesa-pc.webp` | La mesa de la cocina |

</details>

---

<p align="center">
  Hecha con 💜 y mucha pasta por <a href="https://github.com/claudialax">claudialax</a><br>
  <sub>© 2026 claudialax. Todos los derechos reservados. No se permite copiar, modificar ni distribuir este código sin autorización.</sub>
</p>
