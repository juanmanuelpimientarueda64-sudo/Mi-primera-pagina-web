# Mejoras del Proyecto "Personas Importantes"

## Estructura

Antes: `proyecto_2_personas_importantes.html` (todo en un archivo)

Después: `index/` con 3 archivos separados:
```
index/
├── index.html    (estructura HTML)
├── styles.css    (todos los estilos)
└── script.js     (toda la lógica interactiva)
```

## Nuevas funcionalidades

### 1. Modo oscuro/claro
- **Dónde**: `index.html:11` (botón toggle), `styles.css:28-38` (variables CSS del tema oscuro), `script.js:47-59`
- **Cómo**: Un botón en la esquina superior derecha alterna entre tema claro y oscuro. Cambia las variables CSS en `:root` / `[data-theme="dark"]` y persiste la preferencia en localStorage.

### 2. Efecto máquina de escribir
- **Dónde**: `index.html:33-36` (HTML del título), `script.js:62-72`
- **Cómo**: Al cargar la página, el título "Personas Importantes" se escribe letra por letra con un intervalo de 80ms.

### 3. Partículas de fondo animadas
- **Dónde**: `index.html:32` (contenedor), `styles.css:89-103` (estilo y animación), `script.js:75-88`
- **Cómo**: 30 partículas circulares se generan con JS y flotan hacia arriba con diferentes velocidades y tamaños.

### 4. Galería de personas con modal
- **Dónde**: `index.html:52-56` (galería), `styles.css:168-288` (estilos), `script.js:1-34` (datos), `script.js:95-155` (lógica)
- **Cómo**: Array con 6 personas (Mamá, Papá, Hermanos, Abuelos, Amigos, Tú) que se renderizan como tarjetas. Al hacer clic se abre un modal con el mensaje completo.

### 5. Corazones flotantes
- **Dónde**: `styles.css:338-349` (animación), `script.js:172-186`
- **Cómo**: Al hacer clic en "Los quiero", se generan 8 corazones con emojis aleatorios que flotan hacia arriba y se desvanecen.

### 6. Efecto confeti
- **Dónde**: `index.html:91` (canvas), `styles.css:352-357` (z-index), `script.js:189-249`
- **Cómo**: Sistema de partículas en canvas. Cada clic lanza 40-60 piezas de confeti colorido que caen con física básica (gravedad, rotación, opacidad).

### 7. Contador de clicks
- **Dónde**: `index.html:81` (HTML del contador), `script.js:160-168`
- **Cómo**: Variable `clickCount` que incrementa con cada clic y se muestra en el DOM.

### 8. Botón volver arriba
- **Dónde**: `index.html:95` (botón), `styles.css:360-384` (estilos), `script.js:252-262`
- **Cómo**: Aparece al hacer scroll > 400px. Al hacer clic, scroll suave hasta el inicio.

### 9. Ripple effect
- **Dónde**: `styles.css:140-148` (animación), `script.js:265-276`
- **Cómo**: Al hacer clic en tarjetas, se crea un `<span>` circular que escala desde el punto de clic y se desvanece en 0.6s.

### 10. Scroll indicator
- **Dónde**: `index.html:38-42` (HTML), `styles.css:107-123` (animación), `script.js:91-93`
- **Cómo**: Flecha animada al final del hero. Al hacer clic, navega suavemente al contenido.

## Cómo abrirlo

Abrir `index/index.html` en cualquier navegador moderno.

## Personalizar

Para cambiar las personas de la galería, editar el array `personas` en `script.js:1-34`.
