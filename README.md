# 🚀 Crypto Tracker Pro

Un dashboard financiero moderno y responsivo para el seguimiento y comparativa de criptomonedas, construido con React, Vite y TypeScript. Diseñado con una estética *fintech* oscura (inspirada en Binance/Coinbase) para entregar una experiencia de usuario fluida y profesional.

---

## 🎯 El Problema que Resuelve
En un mercado de criptomonedas altamente volátil, los inversores y entusiastas necesitan acceder a datos históricos y actuales de forma rápida y clara. Muchas plataformas existentes son excesivamente complejas, pesadas, o tienen una curva de aprendizaje alta. **Crypto Tracker Pro** ofrece una vista centralizada, ultrarrápida y libre de ruido visual, permitiendo analizar tendencias de precios y comparar activos líderes en cuestión de clics.

---

## ✨ Funcionalidades Principales

- 📈 **Gráficos Interactivos Avanzados:** Visualización de tendencias de precios utilizando áreas de gradiente y *tooltips* financieros personalizados.
- ⚖️ **Comparativa Multi-Eje:** Capacidad de comparar simultáneamente la criptomoneda seleccionada con BTC o ETH usando un sistema de doble eje Y para mantener las proporciones correctas.
- ⏱️ **Selector de Periodos Dinámicos:** Consulta ágil del historial de 1 día, 7 días o 30 días.
- 📊 **Panel de KPIs:** Tarjetas de métricas calculadas en tiempo real, incluyendo Precio Actual, Variación Porcentual del periodo, Máximos, Mínimos y Volumen (24h).
- 🎨 **UI/UX Fintech Premium:** Modo oscuro por defecto, bordes suaves, colores de acento vibrantes y estados de carga animados (*skeletons*).
- 🛡️ **Manejo Robusto de Errores:** Interfaces amigables (*Empty States* / *Error States*) para lidiar con caídas de red o los límites de peticiones (Rate-Limits) de la API pública.

---

## 🛠️ Tecnologías Utilizadas

- **Core:** [React 18](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler:** [Vite](https://vitejs.dev/) (Rendimiento ultrarrápido)
- **Gráficos:** [Recharts](https://recharts.org/) (Componentes SVG de alto rendimiento)
- **Peticiones HTTP:** [Axios](https://axios-http.com/)
- **Iconografía:** [Lucide React](https://lucide.dev/)
- **Estilos:** CSS3 Puro (Variables CSS, Flexbox, CSS Grid) sin depender de librerías externas.
- **Fuente de Datos:** [API Pública de CoinGecko](https://www.coingecko.com/es/api)

---

## 🏗️ Arquitectura del Proyecto

El proyecto sigue una estructura limpia, modular y fácil de mantener:

```text
src/
├── components/          # Componentes presentacionales y reutilizables
│   ├── CryptoSelector.tsx
│   ├── PeriodSelector.tsx
│   ├── PriceChart.tsx   # Gráfico memoizado para alto rendimiento
│   ├── StatCard.tsx
│   └── States.tsx       # Skeletons, Error y Empty states
├── hooks/
│   └── useCoinData.ts   # Hook central para orquestación, cálculo de KPIs y llamadas asíncronas
├── services/
│   └── api.ts           # Capa de red / abstracción de CoinGecko
├── types/
│   └── crypto.ts        # Interfaces estrictas de TypeScript
├── App.tsx              # Ensamblador principal de la vista
└── index.css            # Sistema de diseño, tokens de color y animaciones
```

---

## 🚀 Cómo ejecutarlo en local

### Prerrequisitos
Asegúrate de tener instalado [Node.js](https://nodejs.org/) (v16 o superior).

### Instalación
1. Clona o descarga el repositorio y navega a la carpeta del proyecto:
   ```bash
   cd crypto-dashboard
   ```
2. Instala las dependencias necesarias:
   ```bash
   npm install
   ```
3. Levanta el servidor de desarrollo local:
   ```bash
   npm run dev
   ```
4. Abre tu navegador en la URL indicada por la terminal (usualmente `http://localhost:5173`).

---

## 🔮 Mejoras Futuras
Aunque el MVP es 100% funcional, el proyecto está preparado para escalar con las siguientes mejoras:
1. **WebSockets:** Sustituir el *polling* de la API REST por una conexión WSS con un exchange como Binance para tener actualizaciones de precios en *tiempo real*.
2. **Gestión de Portafolio:** Permitir al usuario introducir sus tenencias reales y calcular su balance en la plataforma.
3. **Indicadores Técnicos:** Añadir sobre el gráfico medias móviles (SMA/EMA), RSI o Volumen en formato de barras usando Recharts.
4. **Caché y Persistencia:** Utilizar React Query o SWR para cachear las respuestas de CoinGecko y mejorar la sensación de velocidad al cambiar entre pestañas.

---

## 🤖 El rol de Antigravity (IA) durante el Desarrollo

Este proyecto fue desarrollado en modalidad de **Pair Programming interactivo** junto con **Antigravity**, el agente de IA avanzado. El uso de la IA aportó valor en:

- **Estructuración Rápida:** Generación del andamiaje (scaffolding) de React, Vite y TS directamente sobre el sistema de archivos del usuario.
- **Solución de Lógica Compleja:** Implementación del hook `useCoinData.ts` con peticiones en paralelo (`Promise.all`) y alineación de *timestamps* para la comparativa de múltiples criptomonedas.
- **Diseño UI/UX Autónomo:** Creación y refactorización masiva de estilos (`index.css`), pasando de un estilo genérico a una estética Fintech premium (inspirada en Binance) de forma instantánea.
- **Optimización de Rendimiento:** Aplicación proactiva de memoización (`React.memo`) y manejo correcto de dependencias de `useEffect`.
