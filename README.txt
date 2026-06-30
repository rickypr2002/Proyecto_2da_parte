# Enjambre Abismal – P2: Sistema Multiagente Autónomo

Proyecto desarrollado para la materia de **Seminario de Tecnologías de la Información**, implementado con **Three.js** y JavaScript ES Modules.

El proyecto integra un entorno tridimensional interactivo con un sistema de múltiples agentes autónomos que representan criaturas bioluminiscentes capaces de desplazarse de forma independiente dentro del mundo virtual.

---

# Integrantes

- Carlos Ricardo Perez Richards
- Iker Adán González Vega
- Vicente García Alfaro

---

# Demo

## GitHub Pages

https://rickypr2002.github.io/Proyecto_2da_parte/

# Repositorio

https://github.com/rickypr2002/Proyecto_2da_parte


# Estructura del proyecto

```
Proyecto/
│
├── index.html
├── style.css
├── World.js
├── Agent.js
├── main.js
└── README.md
```

---

# Descripción de módulos

## World.js

Contiene la configuración del entorno 3D.

Incluye:

- Renderer WebGL.
- Cámara PerspectiveCamera.
- OrbitControls.
- Sistema de iluminación.
- Entorno del mundo.
- Partículas ambientales.
- Bucle principal de renderizado.

---

## Agent.js

Implementa el agente autónomo.

Características:

- Modelo jerárquico de criatura bioluminiscente.
- Animación mediante funciones trigonométricas.
- Movimiento autónomo.
- Cambio de dirección.
- Wrap-around dentro del mundo.

---

## main.js

Archivo principal del proyecto.

Responsabilidades:

- Crear el mundo.
- Instanciar múltiples agentes.
- Configurar el HUD.
- Actualizar el contador de FPS.
- Administrar el ciclo de actualización de los agentes.
- Inicializar la simulación.

---

# Funcionalidades

- Mundo 3D interactivo.
- Enjambre de agentes autónomos.
- Movimiento independiente.
- Cámara orbital.
- HUD con estadísticas.
- Control de velocidad.
- Pausa y reanudación.
- Escena renderizada en tiempo real.

---

# Tecnologías utilizadas

- JavaScript ES6 Modules
- Three.js
- HTML5
- CSS3
- GitHub Pages

---

# Instrucciones de uso

1. Abrir la demo mediante GitHub Pages.
2. Utilizar el mouse para mover la cámara.
3. Ajustar la velocidad mediante el control correspondiente.
4. Observar el comportamiento del enjambre.

---

# Objetivo

Desarrollar un sistema gráfico tridimensional basado en Three.js que implemente un entorno virtual y un conjunto de agentes autónomos con movimiento independiente, aplicando una arquitectura modular y buenas prácticas de programación.