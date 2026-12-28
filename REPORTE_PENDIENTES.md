# Informe Completo de Pendientes por Página — TS&P Rediseño

Este reporte consolida de manera exhaustiva todos los elementos pendientes, textos provisionales (marcados como borrador/ejemplo), placeholders de imágenes y requerimientos técnicos necesarios para que el sitio web pase de fase de **prototipo** a **producción definitiva**.

---

## 1. Semáforo de Completitud por Página

| Página | Estado | Contenido / Textos | Recursos Gráficos / Logos | Funcionalidad / Legal |
| :--- | :---: | :---: | :---: | :---: |
| **`pages/index.html`** (Inicio) | 🟡 Parcial | Validar métricas de confianza ("24/7", "100%") | Reemplazar foto Hero externa y 5 logos de clientes | Cotizador solo redirige a WhatsApp |
| **`pages/nosotros.html`** | 🔴 Incompleto | Historia, hitos, misión/visión oficiales | Foto de oficina/equipo, 4 logos de sellos/pólizas, 4 fotos de directivos | Nombres, cargos y credenciales reales del equipo |
| **`pages/servicios.html`** | 🟡 Parcial | Textos listos (resumen de 4 servicios) | 4 cajas visuales con iconos/placeholders que requieren fotos reales | Enlaces y navegación OK |
| **`pages/servicio-guardias.html`** | 🟢 Casi listo | FAQ en estado borrador (validar con operaciones) | Sin imágenes de soporte (solo iconografía SVG) | Enlaces y cotizador OK |
| **`pages/servicio-escolta.html`** | 🟢 Casi listo | FAQ en estado borrador (validar protocolos) | Sin fotos de personal/vehículos de escolta | Enlaces y cotizador OK |
| **`pages/servicio-poligrafo.html`** | 🟡 Parcial | FAQ en borrador (validar alcance legal/laboral) | Sin fotos de equipos o sesión poligráfica | Validación legal de consentimientos |
| **`pages/servicio-investigacion.html`**| 🟡 Parcial | FAQ en borrador (validar límites normativos) | Sin fotos o gráficos ilustrativos de respaldo | Revisión de alcance lícito de investigaciones |
| **`pages/sectores.html`** | 🟢 Casi listo | Descripción de 8 sectores y riesgos completa | Solo iconos SVG, sin fotografías por sector | Enlaces a servicios OK |
| **`pages/casos.html`** | 🔴 Incompleto | 3 testimonios y 2 casos de estudio son plantillas ficticias | 5 logos de clientes en blanco | Requiere autorización formal de clientes |
| **Global (`js/main.js`, `assets/` y raíz)** | 🟢 Técnico listo | Validar datos de contacto, redes y horario | Favicon, `assets/`, OG cover y 404 creados; faltan fotos reales | Política LOPDP base, formulario dual y cabeceras HTTP listos |

---

## 2. Detalle de Pendientes Página por Página

### 2.1. `pages/index.html` (Página de Inicio)
- [ ] **Foto del Hero (Principal):**
  - Actualmente carga una imagen externa alojada en WordPress (`https://tspseguridadprivada.com/wp-content/uploads/2023/06/...`).
  - *Acción requerida:* Descargar o reemplazar por una fotografía propia de alta resolución en formato WebP en una carpeta local (`assets/hero.webp`).
- [ ] **Validación de Cifras y Estadísticas:**
  - El bloque de estadísticas muestra: `4 Líneas especializadas`, `24/7 Atención y respuesta`, `100% Confidencialidad`, `Estudio previo`.
  - *Acción requerida:* Confirmar con la dirección de TS&P si la línea telefónica atiende emergencias 24/7 en tiempo real y si estas afirmaciones son respaldables contractualmente.
- [ ] **Sección "Empresas que confían en nosotros" (Logos de Clientes):**
  - Contiene 5 cajas grises con el texto placeholder `Logo cliente`.
  - *Acción requerida:* Solicitar autorización escrita a clientes de TS&P para usar su marca e insertar sus logotipos vectoriales (SVG o PNG transparente).
- [ ] **Formulario de Cotización:**
  - Actualmente arma un mensaje de texto y abre `wa.me/593983393462`.
  - *Acción requerida:* Evaluar si se requiere recepción paralela por correo electrónico corporativo (`info@tspseguridadprivada.com`) o almacenamiento en una base de datos/CRM.

---

### 2.2. `pages/nosotros.html` (Quiénes Somos)
- [ ] **Historia de la Empresa:**
  - Aparece la etiqueta `<span class="sample-badge">Completar</span>`: *"Aquí conviene añadir el año de fundación, hitos y la historia real de la empresa."*
  - *Acción requerida:* Redactar la reseña histórica auténtica: año de inicio, fundadores, trayectoria y principales logros.
- [ ] **Imagen Principal de Identidad:**
  - Placeholder visual: `<span class="visual-label">Foto del equipo / oficina · reemplazar</span>`.
  - *Acción requerida:* Proveer fotografía de la fachada de la oficina (Edificio Banco de Guayaquil), recepción o personal en formación.
- [ ] **Misión, Visión y Valores:**
  - Aparece la etiqueta `<span class="sample-badge">Borrador</span>`: *"Textos propuestos; ajustar a la misión y visión oficiales de TS&P."*
  - *Acción requerida:* Reemplazar los textos provisionales por los postulados corporativos formales aprobados por Gerencia.
- [ ] **Cumplimiento y Credenciales (Legal):**
  - Cartel de advertencia: *"Indicar únicamente los permisos y certificaciones que TS&P tenga vigentes, con número y entidad emisora."*
  - Cuatro cajas vacías: `Permiso / sello`, `Certificación`, `Certificación`, `Póliza`.
  - *Acción requerida:* Indicar los números de registro (Ministerio de Gobierno / COSP, certificaciones BASC/ISO si aplican, y aseguradora de la póliza de responsabilidad civil).
- [ ] **Equipo Directivo / Operativo:**
  - Cuatro tarjetas con iniciales genéricas (`GG`, `OP`, `PO`, `IN`) y texto `Nombre y cargo` / `Nombre y certificación`.
  - *Acción requerida:* Decidir si se expondrán directivos reales (con nombres, fotos profesionales y perfiles) o si por razones de seguridad personal en Ecuador se prefiere omitir identidades y enfocar el apartado en el perfil técnico del personal operativo.

---

### 2.3. `pages/servicios.html` (Resumen General de Servicios)
- [ ] **Recursos Visuales de las 4 Líneas:**
  - Existen 4 bloques de presentación de servicios (Guardias, Escolta, Polígrafo, Investigaciones) que utilizan cajas con mallas de líneas grises e iconos SVG genéricos.
  - *Acción requerida:* Sustituir las cajas placeholder por fotografías reales de alta calidad:
    1. Guardias de seguridad uniformados en un puesto de control.
    2. Escoltas en operativo o vehículo de seguridad.
    3. Equipo de polígrafo computarizado y sensor de evaluación.
    4. Analista de investigación o verificación documental.

---

### 2.4. `pages/servicio-guardias.html` (Guardias de Seguridad)
- [ ] **Preguntas Frecuentes (FAQ):**
  - Contiene `<span class="sample-badge">Borrador</span> Validar respuestas con el equipo de TS&P antes de publicar.`
  - Preguntas incluidas: cálculo de guardias, turnos nocturnos/feriados, esquemas de reemplazo ante ausencias y cobertura por eventos.
  - *Acción requerida:* Revisar con el Jefe de Operaciones que los procedimientos de sustitución inmediata y supervisión coincidan exactamente con la capacidad operativa real.

---

### 2.5. `pages/servicio-escolta.html` (Escolta y Protección)
- [ ] **Preguntas Frecuentes (FAQ):**
  - Marcadas con `<span class="sample-badge">Borrador</span>`.
  - Respuestas sobre: criterios de contratación, modalidad permanente vs. temporal, y nivel de discreción/visibilidad.
  - *Acción requerida:* Validar términos legales sobre porte de armas, licencias vigentes de escoltas y protocolos de protección a ejecutivos en Ecuador.

---

### 2.6. `pages/servicio-poligrafo.html` (Evaluación de Confianza)
- [ ] **Preguntas Frecuentes y Alcance Legal:**
  - Marcadas con `<span class="sample-badge">Borrador</span> Validar respuestas y alcances legales con TS&P antes de publicar.`
  - Preguntas sobre: voluntariedad de la prueba, duración de la sesión, validez jurídica del informe y destinatario del reporte.
  - *Acción requerida:* Asesoría legal/técnica con el poligrafista para asegurar que se mencione el cumplimiento del consentimiento informado y la normativa laboral ecuatoriana (Código de Trabajo).

---

### 2.7. `pages/servicio-investigacion.html` (Investigaciones Privadas)
- [ ] **Preguntas Frecuentes y Límites Normativos:**
  - Marcadas con `<span class="sample-badge">Borrador</span> Validar respuestas y alcances legales con TS&P antes de publicar.`
  - Texto clave: *"Solo aceptamos aquellos casos que puedan resolverse por medios lícitos."*
  - *Acción requerida:* Delimitar con precisión qué tipos de investigación corporativa o personal ofrece TS&P para evitar comprometer la imagen de la empresa en actividades restringidas por la legislación penal ecuatoriana.

---

### 2.8. `pages/sectores.html` (Sectores que Protegemos)
- [ ] **Enlace a Casos de Éxito o Galería:**
  - El contenido redactado para los 8 sectores (Empresas, Residencial, Financiero, Comercio, Eventos, Salud, Construcción, Personas) está completo conceptualmente.
  - *Oportunidad de mejora:* Actualmente solo muestra tarjetas de texto y etiquetas. Se beneficiaría de vincular directamente testimonios o ejemplos de clientes de cada rubro una vez que se tengan testimonios reales.

---

### 2.9. `pages/casos.html` (Casos y Testimonios)
- [ ] **Alerta General del Sitio:**
  - Aviso explícito en el diseño: *"Contenido de ejemplo. Los testimonios y casos de esta página son plantillas para mostrar el diseño. Reemplázalos con testimonios reales y autorizados por los clientes antes de publicar. No inventar cifras ni citas."*
- [ ] **Testimonios de Clientes:**
  - Los 3 testimonios son plantillas genéricas (`Nombre del cliente`, `Cargo · Empresa`, iniciales `AB`, `CD`, `EF`).
  - *Acción requerida:* Conseguir 3 declaraciones reales. Si los clientes solicitan reserva por motivos de seguridad, usar formatos anónimos permitidos (ej. *"Administración Conjunto Residencial, Cumbayá"* o *"Gerencia de Operaciones de Empresa Retail, Quito"*).
- [ ] **Casos de Estudio con Métricas:**
  - Casos actuales: *"Vigilancia de bodega"* y *"Selección de personal de confianza"*.
  - Las métricas están marcadas como `— Métrica real 1`, `— Métrica real 2`.
  - Los textos de reto, acción y resultado son instrucciones de redacción para el redactor.
  - *Acción requerida:* Redactar historias reales con métricas medibles (ej. *"0 incidentes en 18 meses"*, *"reducción del 95% en discrepancias de inventario"*).
- [ ] **Logos de Clientes:**
  - 5 slots vacíos que requieren archivos de imagen de clientes reales autorizados.

---

## 3. Pendientes Técnicos, de Marca y Legales

### 3.1. Configuración de Contacto en `js/main.js`
- [ ] Confirmar la exactitud de los siguientes datos precargados:
  - **Teléfono fijo:** `02 2 558 424` (formato internacional: `+59322558424`)
  - **WhatsApp corporativo:** `098 339 3462` (`593983393462`)
  - **Correo electrónico:** `info@tspseguridadprivada.com`
  - **Dirección física:** `Reina Victoria y Av. Colón, esquina. Edif. Banco de Guayaquil, Of. 1003, Quito, Ecuador`
  - **Horario de atención:** `Atención 24/7 · Oficina: lunes a viernes`

### 3.2. Identidad Visual y Recursos Gráficos
- [x] **Favicon:** Creado `assets/favicon.svg` y enlazado en todas las páginas HTML (incluyendo `index.html` y `404.html`).
- [x] **Carpeta de Recursos Multimedia:** Creada la carpeta `assets/` con `favicon.svg`, `og-cover.png` (1200×630 px) y guía `assets/README.md`.
- [ ] **Fotografías reales:** Reemplazar la foto externa del Hero y los placeholders visuales de `nosotros.html` y `servicios.html` por fotografías propias en `assets/`.

### 3.3. Cumplimiento Legal (Protección de Datos Personales - Ecuador)
- [x] **Página base de Política de Privacidad (LOPDP):** Creada `pages/politica-privacidad.html`, enlazada desde el pie de página global y vinculada a la casilla obligatoria de consentimiento en el formulario de cotización (`pages/index.html`).
- [ ] **Validación legal final:** Completar razón social exacta y RUC en `pages/politica-privacidad.html` y obtener aprobación del área legal.

### 3.4. SEO, Redes Sociales, Formularios y Seguridad
- [x] **Metaetiquetas Open Graph (OG) y Twitter Cards:** Implementadas en todas las páginas junto con `canonical`, `robots.txt`, `sitemap.xml` y página personalizada `404.html`.
- [x] **Soporte técnico para Redes Sociales y Contactos Centralizados:** `js/main.js` ahora hidrata todos los enlaces `data-contact` / `data-site-text` en todas las páginas e incluye íconos y renderizado automático de `SITE.socials` (solo falta pegar las URLs oficiales cuando Gerencia las entregue).
- [x] **Formulario de Cotización Dual + Anti-bot:** Agregado campo de correo electrónico, casilla LOPDP obligatoria, honeypot anti-spam, botón de envío por correo (`mailto:` o `SITE.formEndpoint` si se conecta un backend/Formspree) y eliminación de la etiqueta de prototipo en el footer.
- [x] **Cabeceras de Seguridad HTTP:** Agregados `_headers` (Netlify / Cloudflare Pages) y `.htaccess` (Apache / cPanel) con `CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` y `Permissions-Policy`.
- [ ] **Datos pendientes de Gerencia:** Confirmar teléfonos, correos definitivos, URLs de redes sociales, horarios y credenciales/testimonios reales.

---

## 4. Matriz de Priorización para Publicación

```mermaid
quadrantChart
    title Matriz de Prioridad de Pendientes
    x-axis "Bajo Esfuerzo" --> "Alto Esfuerzo"
    y-axis "Bajo Impacto" --> "Alto Impacto"
    quadrant-1 "Estratégico (Planificar)"
    quadrant-2 "Urgente (Hacer ya)"
    quadrant-3 "Secundario (Postergar)"
    quadrant-4 "Operativo (Delegar)"
    "Validar teléfonos y WhatsApp": [0.15, 0.95]
    "Favicon y Open Graph": [0.25, 0.70]
    "Foto Hero local (no URL WP)": [0.20, 0.85]
    "Validar FAQs de servicios": [0.40, 0.75]
    "Permisos y credenciales reales": [0.55, 0.90]
    "Misión y visión oficiales": [0.50, 0.80]
    "Fotos reales de servicios y oficina": [0.70, 0.85]
    "Logos autorizados de clientes": [0.80, 0.90]
    "Testimonios y casos reales": [0.85, 0.80]
    "Política de Privacidad LOPDP": [0.45, 0.65]
    "Backend / Envío por Correo Cotización": [0.65, 0.50]
```

### Plan en 3 Fases Sugerido:
1. **Fase 1 — Bloqueantes Críticos (Antes de cualquier demo pública):**
   - Confirmar datos de contacto de `js/main.js`.
   - Reemplazar la foto de Hero externa por una imagen local.
   - Insertar el Favicon institucional.
   - Retirar los badges amarillos de "Borrador" / "Ejemplo" una vez validadas las preguntas frecuentes.
2. **Fase 2 — Contenido Institucional y Legal:**
   - Redactar historia, misión y visión definitivas.
   - Completar números de permisos, licencias ministeriales y pólizas de seguro en `nosotros.html`.
   - Añadir aviso o enlace de Política de Privacidad para el formulario.
3. **Fase 3 — Social Proof (Validación y Clientes):**
   - Recopilar cartas de autorización para logos de clientes.
   - Reemplazar los casos y testimonios ficticios por referencias reales (públicas o anonimizadas).
   - Sustituir los placeholders gráficos de servicios y equipo por fotografías profesionales de alta resolución.
