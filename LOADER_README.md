# 🎬 Automotive Photography Portfolio - 3D Loader

## 🚗 Loader 3D Único

Este proyecto incluye un **loader 3D interactivo** creado con **Three.js** y **React Three Fiber** que combina elementos de fotografía y automovilismo.

### ✨ Características del Loader

#### 🎨 Diseño Visual
- **Rueda de coche realista** en 3D con:
  - Neumático texturizado en charcoal (#3A3531)
  - Rin metálico en tonos beige pastel
  - 5 rayos cromados
  - Centro con acabado brillante
  - Tuercas decorativas realistas
  
- **Cámara vintage 3D** que orbita alrededor de la rueda:
  - Cuerpo en beige (#B5A286)
  - Lente frontal con cristal reflectante
  - Visor superior tipo réflex
  - Botón disparador
  - Flash/hot shoe
  - Detalles vintage (correa, líneas decorativas)
  - Luz indicadora que simula disparo fotográfico

#### 🎭 Animaciones
- **Rueda**: Rotación constante (simula movimiento del coche)
- **Rin**: Rotación independiente para efecto dinámico
- **Cámara**: Órbita suave alrededor de la rueda
- **Lente**: Pequeña rotación continua
- **Luz**: Pulso sutil que simula disparo fotográfico
- **Barra de progreso**: Animación fluida con GSAP

#### 🎨 Paleta de Colores
- Beige pastel (#B5A286, #C9B89A, #D4C5B0)
- Charcoal (#3A3531)
- Metálicos con roughness/metalness ajustados
- Iluminación cálida tipo estudio fotográfico

### 📦 Dependencias
```json
{
  "three": "latest",
  "@react-three/fiber": "latest",
  "@react-three/drei": "latest",
  "gsap": "latest"
}
```

### 🛠️ Componentes

#### `Loader.tsx`
- Componente principal del loader
- Gestión de progreso de carga (0-100%)
- Animación de salida con GSAP
- UI overlay con tipografía retro

#### `Scene3D.tsx`
- Canvas de Three.js
- Configuración de luces (ambiente, direccional, spot, point)
- Environment preset "studio"
- Suspense para carga progresiva

#### `CarWheel.tsx`
- Geometría de rueda completa
- Neumático (torus)
- Rin con rayos radiales
- Tuercas decorativas
- Sombra proyectada

#### `VintageCamera.tsx`
- Cámara réflex vintage
- Cuerpo con múltiples meshes
- Lente con cristal reflectante
- Sistema de órbita suave
- Look-at dinámico hacia el centro

### 🚀 Uso

El loader se muestra automáticamente al cargar la página:
1. Aparece la escena 3D con la rueda y cámara
2. La barra de progreso se llena gradualmente
3. Al llegar al 100%, el loader desaparece con fade out
4. La página principal se revela

### ⚡ Performance
- Renderizado con `powerPreference: "high-performance"`
- Anti-aliasing activado
- Shadow maps optimizados (1024x1024)
- Geometrías eficientes con LOD apropiado
- Dynamic import para evitar problemas SSR

### 🎯 Concepto
El loader representa la esencia del portfolio:
- **Rueda de coche** = Automovilismo
- **Cámara vintage** = Fotografía clásica
- **Órbita** = Captura de diferentes ángulos
- **Colores beige** = Estética retro refinada

---

**Autor**: Portfolio de Fotografía Automotriz  
**Tech Stack**: Next.js 16 + React Three Fiber + GSAP + TypeScript
