# Bodega Cervantes 3D

Modelo 3D interactivo de la bodega ubicada en Pedro Montt con Cervantes y Juan Macaya (terreno de 100 × 140 m, 14.000 m²).

Es una sola página web (`index.html`), sin instalación ni compilación. Usa [three.js](https://threejs.org/) 0.160.0, que se carga desde jsDelivr.

## Cómo verlo

- **En línea:** https://alejomorales360-dev.github.io/bodega-cervantes-3d/ (se publica solo con cada cambio en `main`).
- **En tu computador:** abre `index.html` en el navegador. Necesita internet para cargar three.js y las fuentes.

## Flujo de camiones

Simulación animada en el recuadro "Flujo de camiones", arriba a la derecha del modelo. Hay **una sola grúa stacker**.

- **Camiones:** llegan por Cervantes, hacen cola y pasan el gate. Circulan por la pista **detrás del tendido**, por el lado de Pedro Montt, y salen por Juan Macaya. **Nunca pasan bajo el alero.**
- **Bloques:** junto a la muralla de Pedro Montt hay dos bloques, de hasta 4 contenedores de alto. Uno guarda los **vacíos** y el otro los **llenos**.
- **Tendido:** es la fila que se llena desde la bodega. La stacker solo lo trabaja por sus **extremos**.
- **Trabajos de la stacker:**
  1. Un camión trae un contenedor vacío: lo descarga y lo deja en el bloque de vacíos.
  2. Un contenedor de un extremo del tendido está lleno: lo levanta y lo lleva al bloque de llenos.
  3. Queda espacio en un extremo del tendido: tiende un vacío del bloque.
  4. Llega un camión de retiro: lo carga con un lleno del bloque.

  Alterna entre camiones y tendido, y dentro del tendido entre levantar y tender.
- **Grúas horquilla:** van entre los portones y el tendido, llenando los contenedores.
- **Panel:**
  - Indicadores: hora simulada, cola, contenedores en el tendido, atendidos y minutos en planta.
  - Franja del tendido: azul mientras se llena y verde cuando está lleno.
  - Ocupación de los bloques y trabajo actual de la grúa.
  - Ajustes: velocidad, camiones por hora y tiempo de llenado de un contenedor.
- **Datos:** los tiempos son supuestos e ilustrativos.

## Stock por ubicación

En el panel, la sección **Stock por ubicación** permite cargar el stock real desde un Excel (`.xlsx`, `.xls`) o un CSV. También se puede arrastrar el archivo sobre el modelo. Los paquetes se dibujan en cada ubicación según la cantidad real.

- **Columnas:** se detectan solas por el nombre de la columna; si se equivoca, se corrigen en "Columnas del archivo".
  - **Ubicación** (obligatoria): acepta formatos como A-1, A1, A01 o "A 1". Para la bodega pequeña se escribe `BP`.
  - **Cantidad de paquetes**: si no existe, cada fila cuenta como un paquete.
  - **Producto** y **tipo o familia**: definen cómo se ve el paquete (moldura blanca, pino o terciado).
  - **Largo**: en metros, centímetros o milímetros. Se ajusta a 2,4–4,8 m.
  - **Volumen (m³)** y **cliente**: si el archivo trae volumen (por ejemplo el "Informe de Stock", pestaña "Detalle de Lotes"), cada fila es un lote y los paquetes se dibujan según el volumen. El resumen se muestra por cliente.
- **Cómo se apilan:** pila por pila, desde el pasillo, hasta el número de alturas elegido (6 por defecto).
- **Ocupación:** la página muestra la ocupación estimada y puede colorear el piso de cada ubicación por ocupación (verde, amarillo o rojo). También avisa qué ubicaciones no caben y qué códigos no reconoció.
- **Detalle por ubicación:** al tocar una ubicación aparece su stock por producto.
- **Filtro por cliente:** muestra lotes, m³, % del stock y % de la capacidad de la bodega del cliente elegido. Sus ubicaciones quedan en amarillo y el resto del stock transparente.
- **Buscar lote:** escribe el número de lote (completo o parte) y el modelo marca la ubicación con una flecha. Dibuja la ruta desde el portón e indica: portón por el que entrar, fila y lado del pasillo.
- **Plantilla:** el botón "Descargar plantilla" entrega un CSV de ejemplo.
- **Informe PDF:** si hay un stock cargado, incluye el stock y la ocupación por ubicación.
- **Privacidad:** el archivo se lee en el navegador. No se sube a ningún servidor; solo queda guardado en ese navegador para la próxima visita.

## Versión sin conexión (un solo archivo)

[`offline/bodega-cervantes-3d-offline.html`](offline/bodega-cervantes-3d-offline.html) es el mismo modelo en **un solo archivo HTML** que no se conecta a internet. Lleva three.js, el lector de Excel y el generador de PDF adentro, y usa las fuentes del sistema. Sirve para equipos con políticas de seguridad restrictivas.

- **Abrir:** doble clic, en Chrome o Edge. No requiere instalar nada ni permisos.
- **Funciones:** las mismas que en la web: cargar stock, filtrar por cliente, buscar lote, capturas y PDF.
- **Compartir el stock sin nube:** con un stock cargado, el botón **Guardar copia con este stock** descarga una copia del HTML con el stock adentro.
  - Esa copia se deja en una carpeta compartida de la red o en SharePoint.
  - Quien la abra ve ese stock.
  - Para actualizar, se carga el Excel nuevo, se guarda otra copia y se reemplaza la de la carpeta.
- **Regenerar** después de cambiar `index.html`: `cd tools && npm install && npm run build`

## Stock en la nube

El stock se puede compartir con todo el equipo a través de Supabase: los administradores publican y el resto lo ve actualizado en vivo, ingresando con su cuenta. Configuración paso a paso en [SETUP-NUBE.md](SETUP-NUBE.md). Mientras `config.js` esté vacío, la página funciona sin nube y el stock queda solo en cada navegador.

## Capturas e informes

En la barra superior de la página hay dos botones:

- **Captura:** descarga un PNG en alta resolución (hasta 4K) de la vista actual. Incluye las etiquetas y cotas visibles, con la fecha y la hora al pie.
- **Informe PDF:** descarga un informe A4 apaisado de 5 páginas:
  1. Portada con la vista isométrica.
  2. Tabla de superficies, otros elementos y planta.
  3. Cuatro vistas del modelo.
  4. Detalles y las 72 ubicaciones A–F con medidas aproximadas.
  5. Supuestos y puntos por confirmar, y la selección actual si hay una.

  El PDF se genera en el navegador con jsPDF 2.5.1 (cdnjs), sin enviar datos a ningún servidor.

## Imágenes

Renders en 4K (3840 × 2160) en la carpeta `renders/`:

| Vista | Archivo |
|---|---|
| Isométrica general | `renders/1-isometrica.jpg` |
| Patio con contenedores y camiones | `renders/2-patio.jpg` |
| Interior con ubicaciones A–F | `renders/3-bodega.jpg` |
| Portones y alero | `renders/4-portones.jpg` |
| Oficinas, descanso y área verde | `renders/5-oficinas.jpg` |
| Bajo el alero (cerchas y portones) | `renders/6-alero.jpg` |
| Bodega pequeña y portones traseros | `renders/7-bodega-pequena.jpg` |
| Garita bajo el alero | `renders/8-garita-alero.jpg` |
| Muro del fondo con portones traseros | `renders/9-fondo.jpg` |
| Pasillo con los pilares del centro | `renders/10-pilares.jpg` |
| Sendero peatonal del alero a los camarines | `renders/11-sendero.jpg` |
| Estacionamiento junto a la bodega | `renders/12-estacionamiento.jpg` |
| Zona de descanso techada | `renders/13-descanso.jpg` |
| Jardín visto desde la oficina | `renders/14-jardin.jpg` |
| Pasillo junto a los camarines | `renders/15-pasillo-camarines.jpg` |
| Garita de cámaras y portón peatonal | `renders/16-garita-camaras.jpg` |

Para generar capturas en alta resolución desde el navegador, abre la página con `#hd` al final de la dirección (sombras y resolución más altas).

![Vista isométrica](renders/1-isometrica.jpg)

## Qué incluye

- **Superficies según la planilla:** bodega principal (93,8 × 61,7 m), alero en voladizo (93,8 × 13,3 m), bodega pequeña (62,5 × 8 m), sector oficinas (15 × 30 m), estacionamiento (4,2 × 62,49 m), patio delantero (92 × 48 m) y patio trasero (100 × 13,3 m).
- **Según el plano "Layout def":**
  - Muros de acero corrugado azul, 5 portones correderos hacia el alero y 5 portones traseros (1 a 4 a la bodega pequeña, 5 al patio trasero).
  - 72 ubicaciones (A-1 a F-12) con paquetes de madera de 2,4 a 4,8 m.
  - Alero en voladizo sobre cerchas de acero, con una garita de guardias en la esquina del fondo.
  - Portones vehiculares a Cervantes y a Juan Macaya, y portón peatonal a Pedro Montt.
  - Gate control con caseta y garita de guardias.
  - Baños de conductores bajo el alero.
  - Oficina, camarines, pañol y camarín de mujeres.
  - Zona de descanso, garita de cámaras y área verde.
  - Sendero peatonal y zonas seguras junto a los portones.
  - Contenedores, camiones y grúa en el patio.
- **Vistas:** general, planta, frente, isométrica (sin techo, como maqueta) e interior. Se pueden mostrar u ocultar el techo, las etiquetas, las cotas, las ubicaciones y los vehículos.
- **Búsqueda de ubicaciones:** escribes un código (por ejemplo `C-7`) o lo tocas en el minimapa, y el modelo te lleva hasta esa ubicación.

## Supuestos pendientes de confirmar

- Alturas: bodega de 10 m al alero y 12,5 m en la cumbrera, y alero a 8 m.
- Tamaños de la garita, los baños, la garita de cámaras y las zonas seguras.
- A lo largo, las zonas suman 136,3 m, frente a los 140 m de Cervantes.

## Cómo editar

Todo está en `index.html`:

- **Medidas y posiciones:** en el objeto `R`. Las coordenadas están en metros: `x` va desde Cervantes hacia Juan Macaya y `z` desde Pedro Montt hacia el fondo.
- **Textos de cada zona:** en `ZONES`.
- **Ubicaciones A–F:** en `COLS` y `ROWS`.
