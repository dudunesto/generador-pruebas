# Documentación Técnica - Generador de Pruebas

## Arquitectura General

La aplicación es una SPA (Single Page Application) vanilla sin dependencias externas. Utiliza un patrón modular donde cada widget es independiente pero comparte utilidades comunes.

```
┌─────────────────────────────────────┐
│         index.html                  │
│    (Estructura + Semántica)         │
└────────────┬────────────────────────┘
             │
   ┌─────────┴──────────┐
   │                    │
┌──▼─────────────────┐  │
│   styles.css       │  │
│  (Presentación)    │  │
└────────────────────┘  │
                        │
                   ┌────▼──────────────┐
                   │   script.js        │
                   │  (Comportamiento)  │
                   └───────────────────┘
```

## Descripción de Archivos

### 1. index.html

**Rol**: Define la estructura del DOM

**Componentes principales**:
- `.container` - Contenedor principal con flexbox
- `.app-title` - Título con gradiente
- `.app-grid` - Grid de 3 columnas
- `.widget` - 3 widgets independientes (Lorem, Emails, Contraseñas)
- `#modal` - Modal global para feedback

**Estructura de cada widget**:
```html
<div class="widget">
  <h2>Título con emoji</h2>
  <div class="controls">
    <label>Etiqueta</label>
    <select>Opciones</select>
  </div>
  <button class="btn-generate">Generar</button>
  <textarea/input>Resultado</textarea/input>
  <div class="counter-container">Contador</div>
  <button class="btn-copy">Copiar</button>
</div>
```

**Google Fonts**: Importa la fuente "Inter" en pesos 300-700

---

### 2. styles.css

**Rol**: Presentación visual y responsividad

**Paleta de colores**:
| Elemento | Color | Uso |
|----------|-------|-----|
| Fondo body | #0f0f1a | Fondo principal oscuro |
| Widgets | #1a1a2e | Tarjetas principales |
| Bordes | #2d2d44 | Separación sutil |
| Texto principal | #ffffff | Textos visibles |
| Texto secundario | #b0b0c0 | Labels |
| Acento primario | #7b2ff7 | Botones, checkboxes |
| Acento secundario | #00d4ff | Botones, focus |
| Sombras | rgba(0,0,0,0.5-0.8) | Profundidad |

**Componentes principales**:

#### `.app-grid`
```css
display: grid;
grid-template-columns: 1fr 1fr 1fr;
gap: 24px;
```
- 3 columnas en desktop
- 2 columnas en tablet (900px)
- 1 columna en móvil (600px)

#### `.widget`
```css
background: #1a1a2e;
border: 1px solid #2d2d44;
border-radius: 16px;
box-shadow: 0 10px 40px rgba(0,0,0,0.5);
```
- Tarjetas con sombra profunda
- Efecto hover: borde púrpura, sombra expandida
- Transición suave (0.3s)

#### `.btn-generate`
```css
background: linear-gradient(135deg, #7b2ff7 0%, #00d4ff 100%);
padding: 14px;
border-radius: 8px;
transition: all 0.3s;
```
- Gradiente púrpura-cyan
- Hover: sube 2px con sombra expandida
- Active: sin movimiento

#### `.btn-copy`
```css
background: transparent;
border: 1px solid #2d2d44;
color: #e0e0f0;
```
- Botón secundario transparente
- Hover: fondo púrpura semi-transparente, borde brillante

#### Scrollbars personalizadas
```css
::-webkit-scrollbar { width: 12px; }
::-webkit-scrollbar-thumb {
    background: linear-gradient(135deg, #7b2ff7 0%, #00d4ff 100%);
}
```
- Gradiente en la barra de scroll
- 12px en página, 10px en textareas
- Radio 6-8px

**Media Queries**:
- `900px`: 2 columnas, Lorem Ipsum ocupa 2 columnas
- `600px`: 1 columna, todos apilados, paddings reducidos

---

### 3. script.js

**Rol**: Lógica de generación y manejo de eventos

**Datos estáticos**:

```javascript
loremParagraphs[]    // 10 párrafos Lorem Ipsum clásicos
emailNames[]         // 50 nombres variados para emails
pwdLowercase         // "abcdefghijklmnopqrstuvwxyz"
pwdUppercase         // "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
pwdNumbers           // "0123456789"
pwdSymbols           // "!@#$%^&*()_+-=[]{}|;:,.<>?"
```

**Referencias DOM**:

Todas declaradas como `const` al nivel superior para fácil acceso:

```javascript
// Lorem Ipsum
generateBtn, copyBtn, paragraphsSelect, output, charCounter

// Emails
generateEmailBtn, copyEmailBtn, emailCountSelect, 
emailDomainSelect, emailOutput, emailCounter

// Contraseñas
generatePasswordBtn, copyPasswordBtn, passwordLengthSelect,
pwdUppercaseCheckbox, pwdNumbersCheckbox, pwdSymbolsCheckbox,
passwordOutput

// Modal
modal, modalMessage
```

**Funciones utilitarias**:

#### `updateCounter(textarea, counterElement)`
Actualiza el contador de caracteres en tiempo real.
```javascript
const count = textarea.value.length;
counterElement.textContent = count + ' caracteres';
```

#### `showModal(message)`
Muestra el modal con un mensaje durante 1.5 segundos.
```javascript
modal.classList.add('show');
setTimeout(() => modal.classList.remove('show'), 1500);
```

#### `copyToClipboard(text, message)`
Usa Clipboard API para copiar al portapapeles.
```javascript
navigator.clipboard.writeText(text).then(() => {
    showModal(message);
});
```

#### `getRandomNumber(min, max)`
Genera un entero aleatorio inclusivo.
```javascript
return Math.floor(Math.random() * (max - min + 1)) + min;
```

#### `getRandomChar(str)`
Extrae un carácter aleatorio de un string.
```javascript
return str.charAt(Math.floor(Math.random() * str.length));
```

**Lógica por widget**:

#### Lorem Ipsum
1. Usuario selecciona cantidad (1-10)
2. `generateBtn.click()` → `generateBtn` event listener
3. Toma los primeros N párrafos: `slice(0, count)`
4. Une con `\n\n` (párrafos separados)
5. Inserta en `output.value`
6. Llama `updateCounter()`

#### Emails
1. Usuario selecciona cantidad y dominio
2. `generateEmailBtn.click()` → event listener
3. Función `generateEmails()`:
   - Loop N veces
   - Nombre aleatorio de `emailNames[]`
   - Número random 1000-9999
   - Concatena: `${nombre}${numero}@${dominio}`
4. Inserta en `emailOutput.value` unidos por `\n`
5. Llama `updateCounter()`

#### Contraseñas
1. Usuario selecciona longitud
2. Verifica qué checkboxes están activos
3. Construye `charset` concatenando los sets seleccionados
4. Función `generatePassword()`:
   - Loop N veces (longitud seleccionada)
   - Elige carácter aleatorio del charset
   - Concatena a la contraseña final
5. Inserta en `passwordOutput.value`

**Event Listeners**:

Cada widget tiene:
- `generateBtn.click()` - Ejecuta generación
- `copyBtn.click()` - Copia y muestra modal
- `input.addEventListener()` (opcional) - Actualiza contador en tiempo real

El modal se cierra automáticamente tras 1.5s o haciendo click en el overlay.

---

## Flujo de datos

```
Usuario interactúa
        ↓
Event Listener captura evento
        ↓
Función generadora ejecuta
        ↓
Resultado se inserta en el DOM
        ↓
updateCounter() actualiza contador
        ↓
showModal() muestra feedback (en copia)
```

---

## Optimizaciones y mejores prácticas

✅ **Sin dependencias externas**: HTML/CSS/JS puro
✅ **DOM references al tope**: Evita queries repetidas
✅ **Transiciones suaves**: 0.3s para mejor UX
✅ **Responsive design**: Mobile-first compatible
✅ **Accesibilidad**: Semántica HTML correcta
✅ **Performance**: Generación instantánea (~1ms)
✅ **Seguridad**: No usa eval(), no inyección SQL

---

## Extensiones futuras sugeridas

### 1. Generador de números
```javascript
function generateNumbers() {
  const min = parseInt(minInput.value);
  const max = parseInt(maxInput.value);
  const count = parseInt(countSelect.value);
  // Generar N números entre min-max
}
```

### 2. Exportar a CSV
```javascript
function exportCSV(data, filename) {
  const csv = data.join('\n');
  const blob = new Blob([csv], {type: 'text/csv'});
  const url = URL.createObjectURL(blob);
  // Crear descarga
}
```

### 3. Generador de direcciones
```javascript
const addresses = {
  streets: ["Calle", "Avenida", "Paseo", ...],
  cities: ["Madrid", "Barcelona", "Valencia", ...],
  countries: ["España", "México", "Colombia", ...]
};
```

### 4. Historial local
```javascript
localStorage.setItem('generador_history', 
  JSON.stringify(lastGenerated));
```

---

## Testing y debugging

### Puntos de prueba
- [ ] Generar 1 párrafo Lorem
- [ ] Generar 20 emails
- [ ] Generar contraseña de 24 caracteres con todos los tipos
- [ ] Copiar y verificar modal
- [ ] Resize a 900px y verificar grid
- [ ] Resize a 600px y verificar apilamiento
- [ ] Contador de caracteres en 0 y máximo

### Console logs útiles
```javascript
console.log('generación:', resultado);
console.log('clipboard:', navigator.clipboard);
console.log('widget hover:', element.classList);
```

---

## Notas de mantenimiento

- Los datos estáticos (loremParagraphs, emailNames) pueden moverse a un archivo `.json`
- La fuente Inter se carga desde CDN (considerar auto-hosting en producción)
- Los colores están hardcoded (considerar CSS variables `--primary: #7b2ff7`)
- El diseño responsive usa breakpoints 900px y 600px (estándar pero ajustable)
