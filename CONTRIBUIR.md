# Guía de Contribución

¡Gracias por tu interés en contribuir al Generador de Pruebas! Esta guía te ayudará a entender cómo puedes aportar mejoras al proyecto.

## 📋 Antes de empezar

1. Haz un fork del repositorio
2. Clona tu fork en tu máquina local
3. Crea una rama nueva para tu feature: `git checkout -b feature/tu-feature`

## 🔧 Tipos de contribuciones

### 1. Nuevas funcionalidades
- Nuevos generadores (números, direcciones, nombres, etc.)
- Exportación de datos (CSV, JSON)
- Modo claro (Light Mode)
- Historial de generaciones

**Pasos**:
1. Abre un issue describiendo la feature
2. Espera feedback
3. Implementa en tu rama
4. Haz commit con mensajes descriptivos
5. Abre un Pull Request

### 2. Reportar bugs
Incluye:
- Descripción clara del problema
- Pasos para reproducir
- Comportamiento esperado vs. actual
- Tu navegador y SO

### 3. Mejoras de código
- Refactoring
- Optimización de performance
- Mejor accesibilidad
- Mejora de documentación

## 📝 Estándares de código

### JavaScript
```javascript
// ✅ Bien: nombres claros, funciones pequeñas
function generateCustomData(options) {
  const result = [];
  for (let i = 0; i < options.count; i++) {
    result.push(createItem(options));
  }
  return result;
}

// ❌ Mal: nombres confusos, lógica compleja
function gen(o) {
  let r = [];
  for (let i = 0; i < o.c; i++) r.push(Math.random());
  return r;
}
```

### CSS
```css
/* ✅ Bien: nombres BEM, variables */
.widget {
  background: var(--bg-widget);
  border-radius: 16px;
}

.widget__title {
  color: var(--text-primary);
}

/* ❌ Mal: nombres genéricos, valores hardcodeados */
.w { background: #1a1a2e; }
.title { color: #fff; }
```

### HTML
```html
<!-- ✅ Bien: semántica clara, accessibility -->
<button id="generateBtn" class="btn-generate" aria-label="Generar Lorem Ipsum">
  Generar
</button>

<!-- ❌ Mal: divs, atributos inútiles -->
<div onclick="generate()" class="btn">Generar</div>
```

## 🎨 Guías de estilo

### Colores
Mantén la paleta dark mode existente:
- Fondo: `#0f0f1a`
- Widget: `#1a1a2e`
- Primario: `#7b2ff7`
- Secundario: `#00d4ff`

### Tipografía
- Fuente: Inter (Google Fonts)
- Títulos: 600-700 weight
- Texto: 400-500 weight

### Espaciado
- Padding widgets: 30px (desktop), 20px (móvil)
- Gap grid: 24px (desktop), 15px (móvil)
- Margin entre elementos: 15px

## 🚀 Proceso de Pull Request

1. **Commit messages claros**:
   ```
   feat: agregar generador de números aleatorios
   fix: corregir scrollbar en Safari
   docs: actualizar README con ejemplos
   style: mejorar contraste de texto
   ```

2. **Descripción del PR**:
   ```
   ## Descripción
   Brevemente, ¿qué cambios haces?

   ## Tipo de cambio
   - [ ] Nueva feature
   - [ ] Bug fix
   - [ ] Mejora de código
   - [ ] Documentación

   ## Checklist
   - [ ] Mi código sigue el estilo del proyecto
   - [ ] He probado en móvil y desktop
   - [ ] He actualizado la documentación
   - [ ] Sin console.logs o código comentado
   ```

3. **Testing**:
   - Prueba en Chrome, Firefox y Safari
   - Prueba en móvil (375px), tablet (900px) y desktop
   - Verifica que los scrollbars se ven bien
   - Comprueba que el modal funciona

## 📚 Estructura de carpetas sugerida (futuro)

```
src/
├── components/
│   ├── Widget.js
│   ├── Modal.js
│   └── Button.js
├── generators/
│   ├── lorem.js
│   ├── emails.js
│   ├── passwords.js
│   └── numbers.js (nuevo)
├── styles/
│   ├── main.css
│   ├── components.css
│   ├── responsive.css
│   └── scrollbars.css
└── utils/
    ├── dom.js
    ├── random.js
    └── clipboard.js
```

## ✅ Checklist antes de hacer commit

- [ ] El código sigue los estándares del proyecto
- [ ] He probado todas las funcionalidades
- [ ] No hay console.logs o código commented
- [ ] Las variables tienen nombres descriptivos
- [ ] El código es DRY (Don't Repeat Yourself)
- [ ] He actualizado la documentación relevante
- [ ] He probado en al menos 2 navegadores
- [ ] El responsive design funciona

## 🐛 Reporte de bugs

Usa el siguiente template:

```markdown
## Descripción del bug
[Descripción clara del problema]

## Pasos para reproducir
1. [Primer paso]
2. [Segundo paso]
3. [...]

## Comportamiento actual
[Lo que sucede]

## Comportamiento esperado
[Lo que debería suceder]

## Información técnica
- Navegador: [Chrome/Firefox/Safari/Edge]
- SO: [Windows/Mac/Linux]
- Resolución: [1920x1080, 375x667, etc]

## Capturas de pantalla (si aplica)
[Pegue imágenes aquí]
```

## 📧 Preguntas o dudas

Si tienes preguntas:
1. Revisa la documentación existente
2. Busca issues similares
3. Abre una discusión en el repositorio

## 🎉 ¡Gracias!

Cada contribución, grande o pequeña, ayuda a mejorar este proyecto. ¡Apreciamos tu tiempo y esfuerzo!

---

**Última actualización**: 2024
**Licencia**: Open Source
