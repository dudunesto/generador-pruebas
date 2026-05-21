# ⚙️ Generador de Pruebas

Una aplicación web moderna y elegante para generar datos de prueba. Incluye generadores para Lorem Ipsum, emails y contraseñas, con un diseño dark mode profesional.

## 🎯 Características principales

### 📝 Generador de Lorem Ipsum
- Genera párrafos de texto Lorem Ipsum clásico
- Selecciona entre 1 y 10 párrafos
- Contador de caracteres en tiempo real
- Botón para copiar al portapapeles

### 📧 Generador de Emails de Prueba
- Genera emails aleatorios con nombres variados
- Selecciona la cantidad (1, 5, 10 o 20)
- Elige entre múltiples dominios (@example.com, @test.com, @fake.com, @mail.com)
- Contador de caracteres
- Copia todos los emails con un clic

### 🔑 Generador de Contraseñas
- Genera contraseñas seguras y aleatorias
- Selecciona la longitud (8, 12, 16, 20 o 24 caracteres)
- Personaliza caracteres incluidos:
  - ✓ Mayúsculas (A-Z)
  - ✓ Números (0-9)
  - ✓ Símbolos especiales (!@#$%^&*)
- Copia la contraseña generada al portapapeles

## 🎨 Diseño

### Tema Dark Mode
- Fondo oscuro profesional (#0f0f1a)
- Widgets translúcidos con bordes sutiles
- Gradiente púrpura-cyan para botones primarios
- Interfaz limpia y minimalista

### Responsive Design
- **Desktop (3 columnas)**: Todos los widgets lado a lado
- **Tablet (2 columnas)**: Lorem Ipsum ocupa 2 columnas, generadores debajo
- **Móvil (1 columna)**: Todos los widgets apilados verticalmente

### Scrollbars Personalizadas
- Barras de scroll con gradiente cyan-púrpura
- Diseño consistente en toda la aplicación
- Efectos hover para mejor interactividad

## 🚀 Uso

1. **Abre el archivo en tu navegador**
   - Descarga o clona el proyecto
   - Abre `index.html` en tu navegador favorito

2. **Genera datos de prueba**
   - Selecciona las opciones deseadas en cada widget
   - Haz clic en "Generar"
   - Los datos aparecerán automáticamente

3. **Copia los datos**
   - Haz clic en "Copiar"
   - Verás un popup de confirmación "✅ ¡Copiado!"
   - Los datos están listos para usar

## 📁 Estructura del proyecto

```
generador-pruebas/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos CSS (dark mode, responsive)
├── script.js           # Lógica JavaScript (generadores y eventos)
└── README.md           # Este archivo
```

### Archivos principales

| Archivo | Descripción |
|---------|-------------|
| **index.html** | Estructura de la aplicación con 3 widgets principales |
| **styles.css** | Estilos visuales, dark mode, scrollbars personalizadas, responsive |
| **script.js** | Lógica de generación, eventos, manejo del modal |

## 💻 Tecnologías utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Diseño responsive, gradientes, animaciones
- **JavaScript Vanilla** - Sin dependencias externas
- **Google Fonts** - Tipografía Inter

## 🔧 Características técnicas

### JavaScript
- Generación pseudoaleatoria de datos
- Manejo eficiente del DOM
- Clipboard API para copiar texto
- Modal reutilizable para feedback

### CSS
- CSS Grid para layout responsive
- Flexbox para componentes internos
- Custom scrollbars con webkit
- Animaciones suaves (0.3s)
- Variables de color coherentes

### Compatibilidad
- Navegadores modernos (Chrome, Firefox, Safari, Edge)
- Responsive en dispositivos móviles
- Soporte para dark mode nativo

## 📋 Requisitos

- Navegador web moderno (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Conexión a internet (para cargar Google Fonts)
- JavaScript habilitado

## 🎓 Casos de uso

- **Desarrollo y Testing**: Genera datos para pruebas de aplicaciones
- **Diseño**: Rellena wireframes con contenido realista
- **Documentación**: Crea ejemplos para manuales y tutoriales
- **Educación**: Aprende sobre generación de datos aleatorios
- **DevOps**: Prepara datasets para testing de bases de datos

## 📝 Ejemplos de salida

### Lorem Ipsum
```
Lorem ipsum dolor sit amet, consectetur adipiscing elit...
Excepteur sint occaecat cupidatat non proident, sunt...
```

### Emails
```
maria1847@test.com
carlos5632@example.com
sofia3421@fake.com
```

### Contraseñas
```
Kq9@mL2xPz#vR4wN
J7$hF1bX8!cT5gS
```

## 🎯 Mejoras futuras

- [ ] Exportar datos a CSV o JSON
- [ ] Generador de números aleatorios
- [ ] Generador de direcciones
- [ ] Generador de nombres
- [ ] Historial de últimas generaciones
- [ ] Guardado local de configuraciones
- [ ] Modo claro (Light Mode)

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso libre.

## 👨‍💻 Autor

Creado con ❤️ usando Claude Code

---

**¿Preguntas o sugerencias?** Abre un issue en el repositorio.
