# 📊 algorithmVisualizer

Visualizador interactivo de algoritmos de ordenamiento simples. Observa paso a paso cómo se comparan y se intercambian los elementos hasta dejar la lista ordenada.

**Demo en vivo:** [algorithmvisualizer-sigma.vercel.app](https://algorithmvisualizer-sigma.vercel.app/)

## 📋 Tabla de contenidos

- [Características](#-características)
- [Algoritmos](#-algoritmos)
- [Tecnologías](#️-tecnologías)
- [Requisitos](#-requisitos)
- [Instalación y ejecución](#-instalación-y-ejecución)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Qué aprendí](#-qué-aprendí)
- [Contribuciones](#-contribuciones)
- [Autor](#-autor)

## ✨ Características

- Animación paso a paso de cada comparación e intercambio.
- Generación de listas aleatorias para practicar con distintos datos.
- Efecto de confeti al terminar la ordenación.
- Interfaz con Tailwind CSS, pensada para escritorio y móvil.

## 🧮 Algoritmos

| Algoritmo | Complejidad promedio | Estado |
| --- | --- | --- |
| Bubble Sort (ordenamiento burbuja) | O(n²) | Implementado |
| Selection Sort (ordenamiento por selección) | O(n²) | Próximamente |
| Insertion Sort (ordenamiento por inserción) | O(n²) | Próximamente |

## 🛠️ Tecnologías

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/) como servidor de desarrollo y herramienta de build
- [Tailwind CSS](https://tailwindcss.com/) para los estilos
- JavaScript (ES6+)
- [Vercel](https://vercel.com/) para el despliegue

## 📦 Requisitos

- [Node.js](https://nodejs.org/) 18 o superior
- npm (incluido con Node.js)
- Git (opcional, para clonar el repositorio)

## 🚀 Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/SalvaZum/algorithmVisualizer.git
   cd algorithmVisualizer
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Levanta el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre en el navegador la URL que muestra la terminal (normalmente `http://localhost:5173`).

## 📁 Estructura del proyecto

```text
algorithmVisualizer/
├── src/                   # Código fuente de React (componentes, lógica de ordenamiento)
├── index.html             # Punto de entrada de la aplicación
├── vite.config.js         # Configuración de Vite
├── eslint.config.js       # Reglas de ESLint
├── package.json           # Dependencias y scripts
├── package-lock.json
├── .gitignore
└── README.md
```

## 🎓 Qué aprendí

- Cómo funcionan los algoritmos de ordenamiento simples y cuál es su costo.
- Manejo de estado y animaciones en React para mostrar procesos paso a paso.
- Diseño de interfaces con Tailwind CSS.
- Flujo completo de desarrollo: de Vite a un despliegue en Vercel.

## 🤝 Contribuciones

Las contribuciones son bienvenidas.

1. Haz un fork del proyecto.
2. Crea una rama para tu cambio: `git checkout -b feature/mi-mejora`.
3. Haz commit de tus cambios: `git commit -m "Descripción del cambio"`.
4. Sube la rama: `git push origin feature/mi-mejora`.
5. Abre un Pull Request.

¿Tienes una idea o encontraste un error? Abre un [Issue](https://github.com/SalvaZum/algorithmVisualizer/issues).

## 👤 Autor

**Salvador Zumstein** ([@SalvaZum](https://github.com/SalvaZum))

---

Si te resulta útil para entender los algoritmos de ordenamiento, déjame una estrella. ¡Gracias!
