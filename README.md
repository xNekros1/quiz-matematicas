# 🧮 Quiz de Matemáticas

> Aplicación web educativa para practicar **tablas de multiplicar** y **divisiones** con trucos de memorización, retroalimentación instantánea y modo oscuro.

---

## 📚 ¿Qué es este proyecto?

Este quiz está pensado para estudiantes que quieren reforzar el cálculo mental de multiplicaciones y divisiones del 1 al 10. Antes de cada quiz, el alumno puede revisar la tabla completa con su respectivo **truco de memorización**, y al responder recibe retroalimentación inmediata que le explica cómo llegar al resultado correcto.

---

## ✨ Características

- **Dos modos de juego:** Multiplicación (`×`) y División (`÷`)
- **10 tablas disponibles** (del 1 al 10)
- **Vista previa de la tabla** completa antes de comenzar el quiz
- **Trucos de memorización** para cada tabla
- **10 preguntas por tabla** con 4 opciones de respuesta (A, B, C, D)
- **Retroalimentación inmediata** — muestra si acertaste o fallaste y por qué
- **Pantalla de resultados** con puntaje, porcentaje y listado de errores
- **Seguimiento de progreso** — las tablas completadas se marcan con ✓
- **Diseño modo oscuro** con animaciones suaves

---

## 🗂️ Estructura del proyecto

```
quiz/
├── index.html      → Estructura HTML de la aplicación
├── styles.css      → Estilos visuales (tema educativo modo oscuro)
└── quiz.js         → Lógica del quiz (preguntas, respuestas, resultados)
```

---

## 🚀 ¿Cómo usar?

1. Clona o descarga el repositorio
2. Abre `index.html` en cualquier navegador moderno
3. ¡No necesita servidor ni instalación!

```bash
git clone https://github.com/tu-usuario/quiz-matematicas.git
cd quiz-matematicas
# Abre index.html en tu navegador
```

---

## 🎮 Flujo del quiz

```
Seleccionar modo (× ó ÷)
        ↓
  Elegir una tabla (1–10)
        ↓
  Ver tabla completa + truco
        ↓
   Responder 10 preguntas
        ↓
   Ver resultados y errores
        ↓
  Elegir otra tabla ↺
```

---

## 💡 Trucos incluidos

Cada tabla incluye un truco pedagógico, por ejemplo:

| Tabla | Truco |
|-------|-------|
| ×2    | Es el doble. `2×7 = 7+7 = 14` |
| ×5    | Siempre termina en 0 ó 5 |
| ×9    | `9×N = 10×N − N`. Ej: `9×7 = 70−7 = 63` |
| ×8    | Doble, doble, doble. `8×6 → 12 → 24 → 48` |
| ÷4    | Divide entre 2, luego entre 2 otra vez |
| ÷6    | Divide entre 2 y luego entre 3 |

---

## 🛠️ Tecnologías

- **HTML5** — estructura semántica
- **CSS3** — diseño responsivo con variables CSS y animaciones
- **JavaScript vanilla** — sin frameworks ni dependencias
- **Google Fonts** — Nunito + Fredoka One

---

## 📸 Vista previa

> Tema oscuro educativo con colores morados, verde para aciertos y rojo para errores.

---

## 📄 Licencia

MIT — libre para usar, modificar y compartir con fines educativos.
