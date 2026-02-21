# Investigación de Mercado: Ecosistema Argentino de Pagos con Pix

> **Fecha de investigación:** Febrero 2026
> **Propósito:** Documento de referencia interna que informa el futuro PRD del proyecto "pago-con-pix"
> **Alcance:** Herramientas de consumidor + fuentes de datos financieros del ecosistema argentino en torno al sistema de pagos brasileño Pix

---

## Tabla de Contenidos

1. [Contexto: Pix para Viajeros Argentinos](#1-contexto-pix-para-viajeros-argentinos)
2. [Mecánica de Tipos de Cambio](#2-mecánica-de-tipos-de-cambio)
3. [Herramientas y Servicios Existentes](#3-herramientas-y-servicios-existentes)
4. [Análisis de Brechas y Oportunidades](#4-análisis-de-brechas-y-oportunidades)
5. [Tamaño de Mercado y Potencial](#5-tamaño-de-mercado-y-potencial)
6. [Hallazgos Clave e Implicaciones para el Producto](#6-hallazgos-clave-e-implicaciones-para-el-producto)
7. [Fuentes Citadas](#7-fuentes-citadas)

---

## 1. Contexto: Pix para Viajeros Argentinos

### 1.1 Qué es Pix

Pix es el sistema de pagos instantáneos del Banco Central de Brasil (BCB), lanzado en noviembre de 2020. Permite transferencias de dinero las 24 horas, los 7 días de la semana, entre personas, comercios y gobierno, sin costo para personas físicas. Opera mediante:

- **Claves Pix**: identificadores vinculados a una cuenta bancaria (CPF, CNPJ, teléfono, email, o clave aleatoria)
- **QR codes estáticos y dinámicos**: los comercios los muestran en pantalla o en papel
- **Liquidación instantánea**: el dinero acredita en segundos

La adopción en Brasil es masiva: más de 160 millones de usuarios registrados. Prácticamente todos los comercios brasileños — desde cadenas de supermercados hasta vendedores ambulantes — aceptan Pix. Muchos ofrecen **descuentos exclusivos de 5 a 15%** a quienes pagan con Pix, ya que evita las comisiones de las procesadoras de tarjetas.

### 1.2 Por qué le interesa a los argentinos

Millones de argentinos viajan a Brasil cada verano (diciembre–febrero). Para ellos, Pix ofrece tres ventajas concretas:

1. **Ahorro vs. tarjeta de crédito**: pagar con tarjeta argentina en Brasil implica el tipo de cambio oficial más impuestos (antes el "Impuesto PAIS", ahora una retención de Ganancias en el caso de los bancos). Pix via billeteras fintech permite acceder a un tipo de cambio cercano al MEP, significativamente más favorable.
2. **Ahorro vs. efectivo**: cambiar pesos en casas de cambio también tiene spread; Pix es competitivo incluso frente al efectivo en muchos escenarios.
3. **Comodidad**: escanear un QR es más rápido que contar billetes, y evita el riesgo de robo de efectivo.

### 1.3 Cómo funciona el pago con Pix desde Argentina

El viajero argentino **no necesita una cuenta bancaria brasileña** para pagar con Pix. El flujo típico es:

```
ARS (pesos argentinos)
    → Billetera fintech argentina (DolarApp, Lemon, Cocos, etc.)
        → Conversión interna a USDT (stablecoin)
            → Conversión a BRL (reales brasileños)
                → Pago Pix al comercio brasileño
```

Este proceso ocurre de forma transparente: el usuario ve el monto en ARS que se debita y el comercio recibe BRL. La conversión cripto es interna y el usuario no interactúa con criptomonedas directamente.

**Infraestructura subyacente:** La mayor parte de este flujo está habilitada por **KamiPay** (kamipay.io), una empresa fintech que provee la infraestructura blockchain que conecta las billeteras argentinas con el sistema Pix brasileño. Sus partners incluyen Lemon, Bybit, Belo, Cocos, DolarApp y Takenos.

### 1.4 Panorama Regulatorio

#### Brasil (BCB)

- **Resolución BCB 493 (agosto 2025)**: Modifica la Resolución BCB 1, fortalece la gobernanza del Pix y refuerza el Mecanismo Especial de Devolución (MED) para casos de fraude.
- **Pix Internacional**: No está habilitado como estándar abierto de pagos transfronterizos. El BCB explora integración con el proyecto Nexus del BIS para futura conectividad internacional, pero sin fecha confirmada.
- **DREX (Real Digital)**: Moneda digital del banco central brasileño, en proceso de lanzamiento en 2026. Se espera integración con Pix.
- **Nuevas funcionalidades en roadmap**: Pix por proximidad (NFC/tap), Pix en cuotas, Pix como garantía.

#### Argentina (BCRA)

- **Zona gris regulatoria**: El BCRA no ha regulado formalmente los pagos con Pix desde Argentina. Las fintechs operan mediante rieles cripto (ARS→USDT→BRL) que eluden los controles cambiarios tradicionales.
- **Bancos bloqueados**: Los bancos tradicionales no pueden ofrecer Pix competitivo debido a una retención del Impuesto a las Ganancias sobre transacciones bancarias en moneda extranjera, que persiste tras la eliminación del Impuesto PAIS. Esto los hace inviables frente a las fintechs.
- **MODO como excepción**: MODO (consorcio de más de 37 bancos argentinos) logró ofrecer Pix mediante el "QR Mercosur", enrutando a través de COELSA y el Mercado Único y Libre de Cambios (MULC).

#### Iniciativa bilateral: COELSA / QR Mercosur

**COELSA** (Compensadora Electrónica S.A.) impulsa el estándar "QR Mercosur" para habilitar pagos QR transfronterizos entre Argentina, Brasil, Uruguay, Paraguay y Chile. Estado actual (febrero 2026):

- **Fase 1 activa**: Argentina–Brasil y Argentina–Uruguay
- Se registraron más de 10.000 operaciones transfronterizas en los primeros días de 2026
- **Expansión planificada** a Paraguay y Chile durante 2026

---

## 2. Mecánica de Tipos de Cambio

### 2.1 Los tipos de cambio que importan

Argentina tiene un sistema cambiario complejo con múltiples cotizaciones simultáneas. Para los pagos con Pix, los relevantes son:

| Tipo | Descripción | Relevancia para Pix |
|------|-------------|---------------------|
| **Dólar Oficial** | Cotización del BCRA, acceso restringido | Poco relevante; no accesible para pagos turísticos |
| **Dólar Blue** | Mercado informal (paralelo) | Referencia cultural; el "precio de la calle" |
| **Dólar MEP** | Dólar Bolsa; obtenido via compra/venta de bonos en bolsa | Referencia clave: las billeteras fintechs se acercan a esta cotización |
| **Dólar CCL** | Contado con Liquidación; similar al MEP pero offshore | Similar al MEP; ligeramente más alto |
| **Dólar Tarjeta** | Oficial + impuestos (antes PAIS + Ganancias) | Históricamente desfavorable; base de comparación |

**Conclusión práctica:** Las billeteras fintechs que ofrecen Pix aplican tipos de cambio cercanos al **MEP**, lo que las hace significativamente más convenientes que pagar con tarjeta bancaria tradicional.

**Cotizaciones de referencia (20 de febrero de 2026):**
- Dólar Oficial: ~$1.360 compra / $1.410 venta
- Dólar Blue: ~$1.415 compra / $1.435 venta
- Dólar MEP: ~$1.408 compra / $1.412 venta
- Dólar CCL: ~$1.450 compra / $1.451 venta

### 2.2 Cómo convierten las billeteras

La cadena de conversión interna de la mayoría de las billeteras es:

```
ARS → USDT (al tipo MEP o similar)
USDT → BRL (al tipo de mercado cripto/internacional)
```

El tipo efectivo ARS/BRL que el usuario recibe depende de:
1. A qué tipo compran los ARS (más cercano al MEP = mejor para el usuario)
2. El spread que aplican en cada conversión
3. Comisiones explícitas o implícitas

### 2.3 Comparativa de tasas por billetera

Datos de principios de enero 2026 (fuente: ComparaPix.ar / El Economista). Tasa expresada en **ARS por R$1**:

| Billetera | ARS/R$1 | Diferencia vs. mejor |
|-----------|---------|----------------------|
| DolarApp | $283,93 | referencia (mejor) |
| Cocos | $284,26 | +0,1% |
| Global66 | $284,90 | +0,3% |
| Satoshi Tango | $286,07 | +0,8% |
| Mercado Pago | $287,01 | +1,1% |
| Astropay | $287,48 | +1,2% |
| Wayni | $288,50 | +1,6% |
| Decrypto | $291,00 | +2,5% |
| Prex | $291,25 | +2,6% |
| Fiwind | $293,72 | +3,4% |
| Belo | $295,99 | +4,2% |
| Brubank | $296,65 | +4,5% |

**Spread total** entre la más barata y la más cara: ~4,5%. En un viaje de $300 USD equivalentes, esto representa una diferencia de ~$13,50 USD.

### 2.4 Fuentes de datos de cotización

| Fuente | URL | Tipo de dato | Confiabilidad |
|--------|-----|--------------|---------------|
| Dolarito.ar | dolarito.ar/cotizacion/real-hoy | Real brasileño en tiempo real (oficial, blue, tarjeta) + conversor | Alta |
| DolarHoy.com | dolarhoy.com | Dólar blue, oficial, MEP, CCL | Alta |
| Ámbito Financiero | ambito.com/contenidos/dolar.html | Panel cambiario en tiempo real | Alta |
| El Cronista | cronista.com/MercadosOnline/dolar.html | Panel cambiario en tiempo real | Alta |
| FinanzasArgy.com | finanzasargy.com | Cotizaciones en tiempo real: dólar, euro, real, commodities | Media-Alta |
| DolarHistorico.com | dolarhistorico.com | Histórico del dólar blue | Alta (histórico) |
| CriptoYa API | criptoya.com/api | API pública con cotizaciones y tasas Pix por billetera | Alta (programática) |

### 2.5 Estacionalidad y Volumen Fuera de Temporada

El uso de Pix por argentinos tiene un patrón estacional marcado, pero con base creciente durante todo el año:

| Período | Volumen estimado | Driver principal |
|---------|-----------------|-----------------|
| **Temporada alta (dic–feb)** | USD ~8M/día (pico) | Turismo de verano, carnaval |
| **Carnaval (feb–mar)** | ~60–70% del pico estival | Viajes específicamente al carnaval de Río, Salvador, Florianópolis |
| **Vacaciones de invierno (jul)** | ~25–35% del pico | Segunda temporada turística; Bariloche vs. Brasil es la competencia |
| **Semana Santa (mar–abr)** | ~15–20% del pico | Escapadas cortas; Fernando de Noronha, Búzios |
| **Resto del año** | ~10–15% del pico | Viajeros de negocios, expats, estudiantes, compras online |

**Implicaciones para un producto nuevo:**
- Una app con foco exclusivo en turismo tendrá tráfico muy concentrado en 3–4 meses. Necesita casos de uso off-season (compras en sitios brasileños, remesas, pagos B2B) para sostener retención y relevancia anual.
- El pico de búsquedas de información ("cómo pagar con Pix en Brasil") ocurre **2–4 semanas antes de cada temporada alta**, no durante el viaje. El contenido SEO debe estar posicionado antes de noviembre y antes de junio.
- El carnaval 2025 ya fue récord; el 2026 se anticipa aún mayor — validando el crecimiento interanual sostenido.

---

## 3. Herramientas y Servicios Existentes

### 3.1 Plataformas de Comparación Dedicadas a Pix

#### ComparaPix.ar
- **URL:** comparapix.ar
- **Descripción:** Comparador de tasas ARS/BRL en tiempo real específicamente para Pix. Los usuarios ingresan el monto en BRL y la herramienta muestra qué billeteras ofrecen la mejor tasa, ordenadas de menor a mayor costo.
- **Proveedores rastreados:** DolarApp, Cocos, Global66, Satoshi Tango, Mercado Pago, Astropay, Wayni, Belo, Brubank y otros (~10–12)
- **Sub-páginas:** calculadora, cotizaciones en tiempo real, cotización por proveedor
- **Fortalezas:** propósito único y claro, datos en tiempo real, UX simple
- **Debilidades:** sin contenido educativo, sin historial, sin alertas de estafas
- **Confiabilidad:** Alta — herramienta dedicada, datos en tiempo real

#### CriptoYa.com/pix
- **URL:** criptoya.com/pix
- **Descripción:** Sección Pix dentro del comparador de criptomonedas CriptoYa. Compara tasas BRL/ARS con gráficos históricos.
- **API pública:** criptoya.com/api (incluye endpoint Pix)
- **Fortalezas:** API pública disponible para desarrolladores, historial gráfico, marca reconocida en el ecosistema cripto argentino
- **Debilidades:** contexto cripto puede alejar a usuarios no técnicos, foco en cripto limita el scope educativo
- **Confiabilidad:** Alta — CriptoYa es referencia establecida

#### El Economista — Rankings diarios
- **URL:** eleconomista.com.ar (artículos recurrentes)
- **Descripción:** Rankings publicados con frecuencia diaria/semanal sobre qué billetera ofrece mejor tipo de cambio para Pix. Ejemplos: octubre 2025, enero 2026, febrero 2026.
- **Fortalezas:** autoridad editorial, contexto periodístico
- **Debilidades:** requiere buscar el artículo; no es una herramienta interactiva
- **Confiabilidad:** Alta — medio financiero establecido

### 3.2 Billeteras Fintech con Integración Pix

#### Tier 1 — Crypto-nativas (generalmente mejores tasas)

Estas billeteras tienen ADN cripto y fueron las primeras en ofrecer Pix desde Argentina. Típicamente ofrecen las mejores tasas porque operan con spreads más ajustados en la conversión USDT/BRL.

| Billetera | URL | Notas clave |
|-----------|-----|-------------|
| **DolarApp** | dolarapp.com | Consistentemente mejor tasa ARS/BRL según comparadores |
| **Cocos** | cocoscapital.com | La más elegida por viajeros argentinos según encuestas (KamiPay Monitor) |
| **Lemon** | lemon.me | Afirma 30% de ahorro vs. tarjetas en pesos, 38% con USDT; blog educativo activo |
| **Belo** | belo.app | También soporta el flujo inverso (brasileños pagando en Argentina) |
| **Takenos** | takenos.com | Uno de los primeros integradores de Pix |
| **Satoshi Tango** | satoshitango.com/global/qr-payments | Pagos QR Pix desde cripto |
| **Fiwind** | fiwind.io | Cuentas en dólares + integración Pix |
| **Decrypto** | decrypto.la | Exchange cripto con Pix |
| **Plus** | plus.ar | Billetera Pix-habilitada |

#### Tier 2 — Fintechs mainstream

Billeteras con base masiva de usuarios que incorporaron Pix como feature.

| Billetera | URL | Notas clave |
|-----------|-----|-------------|
| **Mercado Pago** | mercadopago.com.ar | Base de usuarios más grande de Argentina; sin costo adicional para Pix |
| **Ualá** | uala.com.ar | Alta adopción, especialmente en segmentos jóvenes |
| **Prex** | prexcard.com.ar/pix-brasil | Página dedicada a Pix Brasil |
| **Astropay** | astropay.com | Billetera digital con Pix |
| **Wayni** | wayni.com | Pix-habilitada |
| **Global66** | global66.com | Transferencias internacionales + Pix; blog educativo en español |
| **Caipi** | — | Pix-habilitada |

#### Tier 3 — Billeteras bancarias (nuevas en el espacio)

Los bancos tradicionales llevan desventaja por la retención de Ganancias, pero algunos encontraron caminos alternativos.

| Billetera | Notas clave |
|-----------|-------------|
| **MODO** | Consorcio de 37+ bancos argentinos. Incorporó Pix vía QR Mercosur (ruta COELSA/MULC). Más costoso que fintechs pero de mayor confianza para clientes bancarios tradicionales. |
| **Brubank** | Banco digital, Pix habilitado pero con tasas menos competitivas |
| **Personal Pay** | Billetera de Telecom Argentina, incorporó Pix |
| **Banco Galicia, Macro, Supervielle** | Anunciaron o están en proceso de incorporar Pix |

### 3.3 Infraestructura Subyacente

#### KamiPay
- **URL:** kamipay.io
- **Rol:** Proveedor de infraestructura blockchain que conecta Pix con billeteras argentinas usando tecnología blockchain. Es el "plomero" invisible detrás de muchas integraciones.
- **Partners:** Lemon, Bybit, Belo, Cocos, DolarApp, Takenos
- **Dato relevante:** KamiPay produce el **"KamiPay Monitor"**, una encuesta a más de 6.200 viajeros argentinos en Brasil que genera las estadísticas de adopción más citadas por los medios.
- **Confiabilidad:** Alta — infraestructura real, datos propios de mercado

### 3.4 Fuentes de Información: Medios y Blogs

#### Medios principales (alta autoridad editorial)

| Medio | Ejemplos de cobertura reciente | Frecuencia |
|-------|-------------------------------|------------|
| **Infobae** | "Reales, tarjeta y Pix: cómo conviene pagar en Brasil durante el verano 2026" (dic 2025); "Boom de pagos con Pix: guía para gastar con pesos argentinos y criptomonedas" (dic 2025); "Pagar con Pix en Brasil: cuáles son las billeteras que ofrecen un tipo de cambio más favorable" (ene 2026); "6 consejos para evitar el golpe da maquininha y otras estafas comunes" (ene 2026) | Alta — varias notas por semana en temporada alta |
| **La Nación** | "Vacaciones en Brasil: cómo usar PIX si sos argentino" (ene 2025); "De la tarjeta a Pix: una guía para pagar las vacaciones" (dic 2025) | Media-Alta |
| **iProfesional** | "Guía paso a paso para turistas argentinos 2026"; "Viajar a Brasil 2026: cómo usar Pix desde Argentina para pagar sin tarjeta" | Alta en temporada |
| **El Cronista** | Rankings de cambio, cobertura del QR Mercosur | Media |
| **iProup** | "QR Mercosur: pagos en pesos desde MODO o Mercado Pago en el exterior"; "Pix: pagos argentinos en Brasil verano 2026, récord histórico" | Alta en temporada |

#### Blogs de fintechs y servicios financieros

| Blog | URL | Enfoque |
|------|-----|---------|
| **Saldo.com.ar** | blog.saldo.com.ar | Guías educativas sobre Pix; la plataforma también acepta Pix |
| **Global66** | global66.com/blog | "Pix Brasil para extranjeros: guía 2025" — muy completo |
| **Lemon** | blog.lemon.me | Comparativas y tutoriales con foco en su propia plataforma |
| **Wise** | wise.com/ar/blog | "Cómo recibir pagos Pix en Argentina" (2026) |
| **PresupuestoFamiliar.com.ar** | presupuestofamiliar.com.ar | Finanzas personales; guía práctica Pix |

#### Blogs de viajes

| Blog | URL | Notas |
|------|-----|-------|
| **Chetoba.com.ar** | chetoba.com.ar/pagar-en-brasil-con-pix | Guías prácticas de viaje; "Pagar con Lemon en Brasil usando Pix" |
| **Sir Chandler** | sirchandler.com.ar | "PIX vs Tarjetas en Brasil: los números para comparar" — análisis con datos reales |
| **BrasilTurismo.com.ar** | brasilturismo.com.ar | Sitio dedicado a viajeros argentinos a Brasil; guía completa de Pix |
| **Assist-365** | assist-365.com/blog/ar | Empresa de asistencia al viajero con guías de Pix |

### 3.5 Aceptación de Pix en Argentina (lado comercio)

Algunos proveedores permiten que comercios argentinos **acepten** Pix de turistas brasileños:

| Proveedor | URL | Notas |
|-----------|-----|-------|
| **Fiserv / Clover** | ar.clover.com/pagos-con-pix | Terminales POS Clover en Argentina aceptan Pix de brasileños. Crecimiento >35.000% desde el lanzamiento |
| **Mercado Pago (comercios)** | vendedores.mercadolibre.com.ar | Los comercios con Mercado Pago pueden cobrar Pix a clientes brasileños |
| **EsBienSimple.com** | esbiensimple.com/pix | Integrado con Belo; comercios reciben USDT (comisión 1,5%), liquidación en segundos |

### 3.6 Puentes Cripto y P2P

| Plataforma | Notas |
|------------|-------|
| **Opera MiniPay** | Función "pay like a local": gasta USDT directamente en Pix o Mercado Pago. 12,6M wallets activadas; $153M en transacciones stablecoin (dic 2025). Integración vía Noah para la conversión. |
| **Binance P2P** | Soporta pares BRL/ARS con Pix como método de pago en el lado brasileño |
| **P2P.me** | Plataforma P2P argentina con soporte Pix |

### 3.7 Obtener una Clave Pix Propia (para casos avanzados)

Aunque la mayoría de los viajeros no lo necesita, es técnicamente posible que un argentino tenga su propia clave Pix:

1. **Obtener un CPF** (Cadastro de Pessoa Física): se puede tramitar en consulados brasileños en Argentina o al ingresar a Brasil
2. **Abrir una cuenta bancaria brasileña**: algunos bancos como Banco Rendimento o Santander CDE tienen cuentas para no residentes (CDE = Conta de Domiciliado no Exterior)
3. **Registrar clave Pix**: desde la app del banco, usando CPF, email, teléfono o clave aleatoria

Fuentes: guías en residencia-en-brasil-para-argentinos.com y remesas.com/blog

### 3.8 Landscape de Seguridad y Estafas

La seguridad es una de las mayores brechas informativas del ecosistema actual. Ninguna herramienta de comparación integra alertas de seguridad en su flujo principal.

#### Estafas documentadas dirigidas a turistas argentinos

| Estafa | Descripción | Frecuencia reportada |
|--------|-------------|---------------------|
| **"Golpe da maquininha"** | El comercio muestra un QR falso o maquininha adulterada; el pago va a otra cuenta. El turista no lo detecta hasta revisar el comprobante. | Alta — Infobae dedicó artículo específico (ene 2026) |
| **QR adulterado en papel** | Se pega un QR falso sobre el QR original del comercio. Común en locales con QR impreso en papel o pantallas externas. | Media-Alta — afecta especialmente a vendedores ambulantes |
| **Phishing de billeteras** | Links falsos que imitan DolarApp, Lemon o Cocos para robar credenciales. Circulan por WhatsApp y Telegram. | Media |
| **Cambistas P2P fraudulentos** | En grupos de Facebook/Telegram, personas ofrecen cambio ARS/BRL por fuera de las apps con tasas "mejores". El estafador recibe el pago y desaparece. | Media |
| **Comercios que rechazan la devolución del Pix** | Si el turista pagó de más o hubo error, algunos comercios niegan la devolución alegando que "Pix no tiene devolución" (falso — existe el Mecanismo Especial de Devolución del BCB). | Baja-Media |
| **Apps clónicas** | Aplicaciones que imitan el diseño de billeteras legítimas, disponibles en tiendas de terceros o APKs. | Baja pero creciente |

#### Medidas de protección que las apps no comunican bien

- Verificar siempre el nombre del beneficiario antes de confirmar el pago (aparece en la pantalla de confirmación)
- El comprobante Pix tiene un ID único (End-to-End ID / E2EID) que sirve para rastrear la transacción
- El Mecanismo Especial de Devolución (MED) del BCB permite recuperar fondos en casos de fraude si se reporta en las primeras 80 minutos
- Las billeteras argentinas no tienen SLA claro de soporte para fraudes ocurridos en Brasil — laguna legal relevante

**Oportunidad:** Una sección de seguridad activa y contextualizada (no solo un artículo estático) dentro de una app de comparación tiene alto valor diferencial y ningún competidor directo la ofrece actualmente.

---

## 4. Análisis de Brechas y Oportunidades

### 4.1 Qué está bien cubierto

El ecosistema actual cubre razonablemente bien:

- **Comparación de tasas en tiempo real**: ComparaPix.ar y CriptoYa lo hacen con data en vivo
- **Guías paso a paso**: Infobae, La Nación, iProfesional publican guías actualizadas cada temporada
- **Oferta de billeteras**: más de 15 opciones con distintos perfiles de usuario
- **Cobertura mediática**: altísima durante la temporada estival; el tema es noticia recurrente
- **Rankings periódicos**: El Economista publica comparativas frecuentes

### 4.2 Qué falta o está fragmentado

| Brecha | Descripción | Impacto potencial |
|--------|-------------|-------------------|
| **Hub centralizado independiente** | La información está dispersa: comparadores sin contenido, medios con contenido pero sin herramienta interactiva. No hay un solo lugar que combine ambos. | Alto |
| **Explicación simple del tipo de cambio** | Los medios y herramientas asumen cierto conocimiento financiero. No existe una explicación accesible de "por qué una billetera es mejor que otra" para usuarios sin formación financiera. | Alto |
| **Contenido de seguridad integrado** | Las advertencias sobre estafas (ej: "golpe da maquininha") aparecen en artículos separados. Ningún comparador las muestra al momento de elegir billetera o iniciar un pago. | Alto |
| **Historial accesible de spreads** | No hay un repositorio histórico público de cómo han variado los spreads entre billeteras. CriptoYa tiene algo, pero no de forma prominente. | Medio |
| **Contexto regulatorio simple** | La zona gris regulatoria (ARS→USDT→BRL) no se explica en términos simples. Los usuarios no saben por qué los bancos son más caros o qué pasaría si BCRA regula el espacio. | Medio |
| **Comparación en escenarios reales** | No existe una herramienta que calcule "¿cuánto me conviene Pix vs. efectivo vs. tarjeta para este monto específico de viaje?" incluyendo todos los costos implícitos. | Alto |
| **Notificaciones / alertas de cambio de tasas** | Ninguna herramienta notifica al usuario cuando las tasas cambian significativamente o cuando una billetera mejora o empeora su oferta. | Medio |
| **Guía para merchants** | La aceptación de Pix en Argentina por comercios está poco documentada en un solo lugar. | Bajo-Medio |

### 4.3 Estadísticas clave del mercado

Datos del **KamiPay Monitor** (encuesta a 6.200+ viajeros) y otras fuentes:

- **61%** de los argentinos que viajan a Brasil usan Pix — ya superó al efectivo (49%) y a las tarjetas (45,7%)
- **80,6%** de los usuarios de Pix lo usa para al menos la mitad de su consumo en Brasil
- **40,5%** planea usarlo para prácticamente todos sus gastos de viaje
- Los argentinos gastaron el equivalente a **USD 8 millones por día** vía Pix en Brasil durante el pico de la temporada
- La temporada verano 2025/2026 registró un **récord histórico** de uso de Pix por argentinos

### 4.4 Análisis de Saturación Competitiva

Para entender el grado real de saturación del mercado, es útil evaluar a cada actor en las dimensiones que más importan para un nuevo producto de información/comparación:

**Escala:** 1 (débil) → 5 (excelente)

| Actor | Datos en tiempo real | Contenido educativo | Seguridad / alertas | Historial de tasas | UX mobile-first | Independencia / sin sesgo | Alertas activas |
|-------|---------------------|--------------------|--------------------|-------------------|----------------|--------------------------|-----------------|
| **ComparaPix.ar** | 5 | 1 | 1 | 1 | 3 | 5 | 1 |
| **CriptoYa/pix** | 4 | 2 | 1 | 3 | 3 | 5 | 1 |
| **El Economista** | 2 | 3 | 1 | 2 | 2 | 4 | 1 |
| **Infobae / La Nación** | 1 | 4 | 3 | 1 | 3 | 4 | 1 |
| **Blogs de fintechs** | 2 | 4 | 2 | 1 | 3 | 1 | 1 |
| **Blogs de viajes** | 1 | 4 | 3 | 1 | 3 | 4 | 1 |
| **Apps de billeteras** | 4 | 2 | 2 | 1 | 5 | 1 | 2 |
| **Hipotética nueva app** | 5 | 5 | 5 | 5 | 5 | 5 | 5 |

**Lectura del mapa de saturación:**

- El único actor con datos en tiempo real + independencia es ComparaPix.ar, pero su score educativo, de seguridad e historial es mínimo.
- Los medios educan bien pero no tienen herramientas. Sus artículos tienen vida útil corta (quedan desactualizados a los pocos días).
- Las billeteras tienen los mejores datos operativos pero el sesgo más alto (nunca mostrarán que su tasa es peor que la de la competencia).
- **El cuadrante vacío es: datos en tiempo real + educación + seguridad + historial + neutralidad.** Ningún actor ocupa ese espacio hoy.

#### Barreras de entrada para un nuevo competidor

| Barrera | Nivel | Detalle |
|---------|-------|---------|
| Datos de tasas | **Baja** | API pública de CriptoYa. Scraping de ComparaPix es posible. Las billeteras no tienen APIs propias cerradas para tasas. |
| Contenido educativo | **Baja-Media** | Requiere tiempo editorial pero no tecnología avanzada. La calidad del contenido existente es mediocre fuera de medios grandes. |
| Confianza de usuarios | **Media** | Hay que construir autoridad. El nombre de dominio, el diseño y la consistencia importan. |
| Posicionamiento SEO | **Media** | El espacio está competido por medios grandes en keywords genéricas ("pix argentina"), pero hay long-tail poco disputado. |
| Infraestructura técnica | **Baja** | No se necesita licencia financiera, procesamiento de pagos ni integración con bancos. Es una app de información. |
| Monetización sostenible | **Media-Alta** | El mercado es grande pero los modelos de monetización directa son limitados (ver sección 4.6). |

**Conclusión:** las barreras son bajas en lo técnico pero medias en lo editorial y en la construcción de autoridad. El riesgo principal no es que sea difícil de construir, sino que sea difícil de monetizar y retener usuarios fuera de temporada.

### 4.5 Segmentación de Usuarios

El universo de usuarios potenciales no es homogéneo. Definir segmentos permite priorizar features y tono de contenido:

#### Segmento A — El Turista Ocasional (mayoría del mercado)
- **Quién:** Viaja a Brasil 1 vez por año, en temporada alta (diciembre–febrero o carnaval). Edad 25–50. Nivel financiero medio-alto.
- **Nivel de conocimiento:** Sabe que Pix existe pero no entiende por qué una billetera es más barata que otra. Puede confundir MEP con blue.
- **Comportamiento:** Busca información en Google 2–3 semanas antes del viaje, pregunta en grupos de WhatsApp o Facebook, sigue la recomendación de conocidos.
- **Necesidad principal:** "¿Con qué billetera pierdo menos plata?" — respuesta rápida, confiable, en términos simples.
- **Pain point:** Inseguridad ante la variedad de opciones. Miedo a usar la billetera equivocada o a ser estafado.
- **Valor que busca en una app:** Simplicidad + confianza + una sola recomendación clara.

#### Segmento B — El Viajero Frecuente o Power User (nicho de alto valor)
- **Quién:** Viaja a Brasil múltiples veces por año (negocios, familia, estudio). Monitorea tasas activamente. Puede tener 2–3 billeteras instaladas.
- **Nivel de conocimiento:** Entiende la diferencia entre MEP y blue. Sabe que el spread cambia durante el día.
- **Comportamiento:** Compara tasas antes de cada operación. Lee rankings del Economista. Usa CriptoYa API o ComparaPix.ar directamente.
- **Necesidad principal:** Historial de spreads, alertas cuando una billetera mejora su tasa, comparación contextualizada.
- **Pain point:** Ninguna herramienta le avisa proactivamente. Tiene que verificar manualmente varias veces por día.
- **Valor que busca en una app:** Alertas + historial + API o datos exportables.

#### Segmento C — El No-Técnico Ansioso (segmento desatendido)
- **Quién:** Primera vez que viaja a Brasil o primera vez usando Pix. Mayor de 45 años o con baja alfabetización financiera digital. Fuerte en ciudades del interior.
- **Nivel de conocimiento:** No sabe qué es Pix. Escuchó que "con una app se ahorra plata" pero no sabe cómo. Desconfía de "las criptos".
- **Comportamiento:** Pregunta en grupos de Facebook. Lee guías completas de Infobae. Llama a un familiar antes de instalar una app.
- **Necesidad principal:** Explicación desde cero, paso a paso, en lenguaje no financiero.
- **Pain point:** Toda la información asume conocimiento previo. Los tutoriales son demasiado técnicos.
- **Valor que busca en una app:** Onboarding educativo, guía paso a paso, garantía de seguridad explícita.

#### Segmento D — El Comerciante Argentino (nicho emergente)
- **Quién:** Dueño de negocio turístico en destinos con alta presencia brasileña (Bariloche, Mendoza, Buenos Aires, Iguazú). Quiere cobrar Pix a turistas brasileños.
- **Necesidad principal:** Cómo habilitar Pix en su negocio, qué proveedor es más conveniente, qué comisión cobra cada uno.
- **Pain point:** La información sobre aceptación de Pix en Argentina para comercios está muy dispersa y desactualizada.
- **Valor que busca:** Guía de implementación + comparativa de proveedores (Fiserv/Clover vs. Mercado Pago vs. EsBienSimple).

#### Segmento E — El Argentino en Brasil (residente/expat)
- **Quién:** Argentino viviendo en Brasil de forma temporal o permanente. Estudiante, nómade digital, expatriado.
- **Necesidad principal:** Mantenerse al día con las mejores opciones para enviar/recibir dinero entre Argentina y Brasil. No es turismo sino operatoria recurrente.
- **Comportamiento:** Muy activo en comunidades de Telegram/Discord de expats. Busca soluciones permanentes, no para un viaje puntual.
- **Valor que busca:** Contenido orientado a la operatoria continua, no solo al "viaje de verano".

### 4.6 Modelos de Monetización del Ecosistema Actual

Entender cómo ganan dinero los actores existentes es clave para identificar qué es viable para un nuevo player:

| Actor | Modelo de monetización | ¿Sostenible? |
|-------|----------------------|--------------|
| **ComparaPix.ar** | Aparentemente gratuito y sin publicidad visible. Posiblemente afiliado (comisión por referral a billeteras). | Incierto — no hay transparencia |
| **CriptoYa** | Publicidad display + afiliados + API premium (hipotético). Ingresos diversificados por volumen de tráfico. | Sí — modelo establecido |
| **El Economista / Infobae** | Publicidad digital, suscripciones. Los artículos de Pix son contenido editorial, no producto. | Sí — negocio independiente |
| **Blogs de fintechs** | Marketing de contenido — el blog sirve para adquirir usuarios para la billetera. No monetizan el contenido directamente. | N/A — es costo de adquisición |
| **Billeteras (DolarApp, etc.)** | Spread en la conversión ARS/BRL. Posible comisión por volumen. Algunos cobran fee fijo por operación. | Sí — negocio principal |
| **KamiPay** | Infraestructura B2B — cobran a las billeteras por procesar los pagos. | Sí — modelo B2B estable |

#### Modelos posibles para una nueva app de información

| Modelo | Potencial | Riesgos | Viabilidad inicial |
|--------|-----------|---------|-------------------|
| **Afiliados / referral a billeteras** | Medio — si hay acuerdos con DolarApp, Cocos, etc., cada usuario que descarga la app vía link puede generar comisión. | Compromete la independencia percibida. | Alta — no requiere escala masiva para arrancar. |
| **Publicidad display** | Bajo en MVP — requiere volumen de tráfico alto para ser relevante. | Degrada la UX. | Baja al inicio. |
| **Suscripción premium** | Medio — alertas en tiempo real, historial avanzado, API personal podrían justificar $2–5 USD/mes. | El usuario argentino es sensible al precio. Temporada alta = 3 meses. | Media — requiere retención off-season. |
| **Datos B2B** | Alto a largo plazo — las billeteras, medios y fintechs necesitan datos de comportamiento. | Requiere volumen y metodología de datos confiable. | Baja al inicio. |
| **Contenido patrocinado / branded** | Medio — guías co-producidas con billeteras, etiquetadas como patrocinadas. | Requiere base de audiencia previa. | Media. |

**Conclusión:** el modelo más viable para una fase inicial es **afiliados/referral** combinado con **suscripción premium por alertas**, preservando la independencia editorial con transparencia sobre los acuerdos comerciales.

### 4.7 Canales de Distribución y Adquisición de Usuarios

La distribución es el factor más subestimado en un mercado con alta demanda estacional:

#### Canales orgánicos (bajo costo, alto tiempo)

| Canal | Potencial | Notas |
|-------|-----------|-------|
| **SEO en español** | Alto | Keywords como "pagar con pix argentina", "mejor billetera pix 2026", "comparar tasas pix" tienen intención alta y competencia media. Los medios grandes posicionan en keywords genéricas pero no en long-tail específico ("pix sin tarjeta", "dolarapp vs cocos pix"). |
| **Comunidades de viajeros** | Alto | Grupos de Facebook ("Viajeros a Brasil", "Argentinos en Brasil"), subreddits (r/argentina), Telegram. La recomendación en estas comunidades es el canal de adquisición principal del Turista Ocasional. |
| **X / Twitter financiero** | Medio | Cuentas como @dolartito, @eleconomistaok tienen audiencias que consumen contenido de tipos de cambio. |
| **TikTok / Reels** | Alto | El formato "cuánto ahorrás usando DolarApp en lugar de tu tarjeta" tiene altísima viralidad en temporada alta. Los creadores de contenido financiero en TikTok argentino tienen audiencias de 100K–1M. |
| **YouTube** | Medio | Tutoriales paso a paso ("cómo usar Pix por primera vez") capturan al Segmento C (no-técnico ansioso). Baja competencia en este formato específico. |

#### Canales pagos o de partnerships

| Canal | Potencial | Notas |
|-------|-----------|-------|
| **Google Ads (búsqueda)** | Alto en temporada | CPC estimado bajo (mercado nicho en español). Muy rentable si el modelo de afiliados convierte. |
| **Partnership con blogs de viajes** | Alto | Chetoba, BrasilTurismo, Assist-365 ya tienen audiencia calificada. Un widget de comparación embebido en esos blogs captura usuarios en el momento justo de planificación del viaje. |
| **Co-marketing con billeteras** | Medio | Las billeteras quieren más usuarios. Una app independiente que las referencia y tiene acuerdo de afiliados es un canal de adquisición para ellas también. |
| **Medios financieros** | Medio-Alto | Menciones o integraciones con El Economista, iProfesional o incluso Infobae son posibles si la herramienta tiene datos exclusivos o un ángulo noticioso. |

**Insight clave:** el pico de búsquedas e intención ocurre **noviembre–diciembre** (planificación del verano) y **enero** (viajeros que ya están en Brasil o acaban de regresar). Una app que no está posicionada SEO y con comunidad activa antes de noviembre pierde la temporada más importante.

### 4.8 Casos de Uso Más Allá del Turismo Estacional

Para evitar la estacionalidad extrema, un producto viable necesita relevancia fuera de diciembre–febrero:

| Caso de uso | Volumen estimado | Madurez del segmento |
|-------------|-----------------|---------------------|
| **Compras en e-commerce brasileño** (Shopee BR, Mercado Libre BR, Shein BR) | Medio-Alto — las plataformas brasileñas son más baratas por tipo de cambio y oferta | Emergente — pocos artículos cubren esto |
| **Argentinos estudiando en Brasil** | Bajo pero recurrente — universidades brasileñas tienen programas de intercambio | Nicho desatendido |
| **Nómades digitales y trabajadores remotos con clientes en Brasil** | Medio — cobrar en BRL y convertir a ARS/USDT via Pix es un caso real | Creciente post-pandemia |
| **Pagos a proveedores brasileños (PyMEs)** | Medio — pequeñas empresas argentinas con proveedores en Brasil | Completamente ignorado por herramientas actuales |
| **Remesas familiares Argentina-Brasil** | Bajo-Medio — comunidades brasileñas en Argentina (principalmente en Buenos Aires y Mendoza) | No cubierto |
| **Arbitraje de precios en Brasil** | Nicho — argentinos que compran en Brasil para revender en Argentina | Muy nicho |

**Conclusión:** los casos de e-commerce brasileño y trabajadores remotos/nómades son los más prometedores para sostener tráfico fuera de temporada turística.

---

## 5. Tamaño de Mercado y Potencial

### 5.1 Estimación del TAM / SAM / SOM

#### TAM — Mercado Total Direccionable

- **Turistas argentinos a Brasil** (2024/2025): estimados 2,5–3 millones de viajes/año (INDEC + Ministerio de Turismo AR)
- **Gasto promedio** de turista argentino en Brasil: USD 800–1.200 por viaje (estimado; EMTUR/MTUR Brasil)
- **Adopción actual de Pix**: 61% → ~1,5–1,8M viajeros usando Pix
- **Gasto total via Pix** (extrapolado): USD 1.200M–2.160M/año (el dato de $8M/día en pico × ~60 días pico es consistente: ~$480M solo en temporada alta)
- **TAM de información/comparación**: si una app captura 1% en comisiones de afiliados sobre $1.200M → **USD 12M/año**; si captura 0,1% → USD 1,2M/año

#### SAM — Mercado Servible

- Usuarios argentinos con smartphone, dispuestos a usar una app/web de comparación antes de viajar
- Estimado conservador: 500K–800K usuarios únicos/año buscando información sobre Pix
- Si el 5% convierte a suscripción premium de $3 USD/mes durante 4 meses → **USD 300K–480K/año** solo por suscripciones
- Afiliados (referrals a billeteras): si el CPA promedio por usuario referido es USD 5 y se refieren 50K usuarios → **USD 250K/año**

#### SOM — Mercado Obtenible (año 1–2)

- Meta realista en año 1: 30K–80K usuarios únicos/mes en temporada alta; 5K–15K en off-season
- Ingresos proyectados año 1: USD 50K–150K (combinando afiliados + premium básico)
- Año 2 con expansión de casos de uso off-season: USD 200K–500K

### 5.2 Benchmark con Proyectos Comparables en LATAM

| Proyecto | Contexto | Tracción conocida |
|----------|----------|------------------|
| **CriptoYa** (Argentina) | Comparador de cripto con múltiples tipos de cambio | >1M visitas/mes (estimado SimilarWeb); referencia del ecosistema |
| **Dolarito.ar** | Seguidor de cotizaciones del dólar/real | Alta adopción — referenciado en medios masivos |
| **ComparaPix.ar** | Único competidor directo dedicado | Tráfico desconocido pero posiblemente 30K–100K/mes en pico |
| **Remitly / Wise (LATAM)** | Comparadores de remesas internacionales | Escala global; no comparables directamente pero validan el modelo "información + acción" |

### 5.3 Riesgos que Acotan el Mercado

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|-------------|---------|-----------|
| **BCRA regula o restringe el esquema ARS→USDT→BRL** | Media (15–30% en 12 meses) | Alto — eliminaría la ventaja del ecosistema fintech | Diversificar contenido hacia QR Mercosur/COELSA como canal alternativo |
| **Pix Internacional se habilita oficialmente** | Media (2026–2027) | Potencialmente positivo — ampliría el mercado pero cambiaría los actores | Posicionarse como expertos en el tema independientemente del canal |
| **ComparaPix.ar mejora radicalmente su producto** | Media | Alto para el modelo de comparación puro | Enfocarse en la capa educativa y de seguridad, más difícil de replicar |
| **Una billetera dominante (Mercado Pago) aplasta el mercado con su propio comparador** | Baja | Alto | El sesgo intrínseco de Mercado Pago es una ventaja para un actor independiente |
| **Desaceleración del turismo AR→BR por tipo de cambio** | Baja-Media | Medio — si el peso se aprecia, el viaje a Brasil se encarece y baja el volumen | Off-season use cases reducen dependencia |

---

## 6. Hallazgos Clave e Implicaciones para el Producto

### 6.1 El mercado es grande y está en crecimiento acelerado

Con 61% de adopción y USD 8M/día en gasto, el volumen de transacciones es real y masivo. El crecimiento no parece haberse estabilizado: cada temporada supera a la anterior. Hay un mercado de millones de usuarios con una necesidad activa y recurrente.

### 6.2 El ecosistema de herramientas existe pero está fragmentado

No hay un "ganador" claro que haya consolidado la experiencia completa. ComparaPix.ar es el comparador más directo pero no educa. Los medios educan pero no tienen herramientas. Las billeteras informan pero con sesgo hacia su propio producto.

### 6.3 La oportunidad está en la capa de información y orientación, no en los pagos

Las billeteras y la infraestructura ya existen (KamiPay, Pix, COELSA). La brecha real no es técnica: es informacional. El usuario promedio no sabe:
- Por qué una billetera es más barata que otra
- Cuánto realmente ahorra vs. otros métodos
- Qué riesgos existen y cómo evitarlos
- Qué va a pasar con las reglas en el futuro

### 6.4 El componente educativo tiene alto valor diferencial

Los comparadores de tasa son commodities (la API de CriptoYa es pública). El contenido educativo claro, actualizado y contextualizado es más difícil de replicar y más valioso para un usuario que no tiene background financiero.

### 6.5 La regulación es un factor de incertidumbre a monitorear

La zona gris regulatoria del BCRA es un riesgo latente: si el BCRA regula o restringe el esquema ARS→USDT→BRL, el ecosistema cambiaría significativamente. Alternativamente, si el QR Mercosur/COELSA se consolida, podría emerger un canal más directo y regulado. Cualquier herramienta en este espacio debe poder adaptarse rápidamente.

### 6.6 La distribución llega antes que el producto

El pico de búsquedas ocurre semanas antes del viaje, no durante. Posicionarse en SEO y comunidades antes de noviembre es tan crítico como la calidad del producto en sí. El canal orgánico (blogs de viajes, grupos de Facebook, TikTok) es el más rentable para este segmento.

### 6.7 La estacionalidad es el principal riesgo de negocio

Un producto enfocado exclusivamente en turistas de temporada vivirá 3 meses de tráfico alto y 9 de inactividad. Los casos de uso off-season (e-commerce brasileño, nómades digitales, pagos B2B) no son "nice-to-have": son necesarios para la viabilidad del producto.

### 6.8 Señales para el futuro PRD

Las siguientes características emergen como las de mayor valor potencial, ordenadas por impacto estimado y esfuerzo de implementación:

| Prioridad | Feature | Impacto | Esfuerzo | Segmento principal |
|-----------|---------|---------|----------|--------------------|
| 1 | **Calculadora de ahorro contextualizada** | Alto | Bajo | A, B, C |
| 2 | **Comparador con capa educativa** | Alto | Medio | A, C |
| 3 | **Centro de seguridad integrado** | Alto | Bajo | A, C |
| 4 | **Monitor de contexto regulatorio** | Medio | Medio | B, D |
| 5 | **Historial de spreads** | Medio | Medio | B |
| 6 | **Alertas de cambio de tasa (push/email)** | Medio | Alto | B |
| 7 | **Guía para merchants** | Bajo-Medio | Bajo | D |
| 8 | **Contenido off-season (e-commerce BR, nómades)** | Alto a largo plazo | Bajo | E |

*Segmentos: A=Turista Ocasional, B=Power User, C=No-Técnico Ansioso, D=Comerciante, E=Expat/Residente*

---

## 7. Fuentes Citadas

### Herramientas y plataformas
- ComparaPix.ar — comparapix.ar
- CriptoYa Pix — criptoya.com/pix
- KamiPay — kamipay.io
- Dolarito.ar — dolarito.ar/cotizacion/real-hoy
- DolarHoy.com — dolarhoy.com
- Ámbito Financiero — ambito.com/contenidos/dolar.html
- FinanzasArgy.com — finanzasargy.com
- DolarHistorico.com — dolarhistorico.com
- Fiserv/Clover Argentina — ar.clover.com/pagos-con-pix

### Medios y artículos clave
- Infobae: "Reales, tarjeta y Pix: cómo conviene pagar en Brasil durante el verano 2026" (dic 2025)
- Infobae: "Boom de pagos con Pix: guía para gastar con pesos argentinos y criptomonedas en Brasil" (dic 2025)
- Infobae: "Pagar con Pix en Brasil: cuáles son las billeteras que ofrecen un tipo de cambio más favorable" (ene 2026)
- Infobae: "Boom de pagos con Pix: la billetera de los bancos también ofrecerá los pagos QR en Brasil" (ene 2026)
- Infobae: "Pagos con Pix en Brasil: 6 consejos para evitar el golpe da maquininha y otras estafas comunes" (ene 2026)
- Infobae: "Boom de pagos con Pix entre los turistas argentinos en Brasil: ya desplazó al efectivo y a las tarjetas" (dic 2025)
- Infobae: "Los argentinos gastan con Pix el equivalente a USD 8 millones de dólares por día en Brasil" (feb 2025)
- Infobae: "Pagos con Pix en Brasil: los bancos pierden contra las fintechs y se quedan fuera de un millonario negocio en el verano" (dic 2025)
- La Nación: "Vacaciones en Brasil: cómo usar PIX si sos argentino" (ene 2025)
- La Nación: "De la tarjeta a Pix: una guía para pagar las vacaciones fuera de la Argentina" (dic 2025)
- iProfesional: "Guía paso a paso para turistas argentinos 2026"
- iProfesional: "Viajar a Brasil 2026: cómo usar Pix desde Argentina para pagar sin tarjeta"
- El Economista: Ranking de billeteras virtuales para pagar Pix (artículos recurrentes, ene-feb 2026)
- iProup: "En pesos y desde MODO o Mercado Pago: cuándo podrás pagar con QR en el exterior"
- iProup: "Pagos QR récord: billeteras virtuales Argentina carnaval 2026"
- Sir Chandler: "PIX vs Tarjetas en Brasil: los números para comparar" (ene 2025)

### Fuentes regulatorias y técnicas
- BCB: Resolución BCB 493 (agosto 2025) — demarest.com.br (análisis)
- BCB: Prioridades regulatorias 2025–2026 — mattosfilho.com.br (análisis)
- BCRA: Texto ordenado de regulaciones cambiarias (agosto 2025) — bcra.gob.ar
- COELSA / QR Mercosur — iProup y El Cronista
- FXC Intelligence: "Pix instant payments: cross-border potential" — fxcintel.com
- Opera MiniPay / Noah: "Pay like a local" Latin America — press.opera.com (nov 2025)
- CoinDesk: "Stablecoin Spending Goes Mainstream with Opera MiniPay's LATAM Integration" (nov 2025)
- Merge Buenos Aires 2025: "USDT x PIX Bridge: The Future of Instant Cross-Border Payments"

### Blogs y guías
- Global66 Blog: "Pix Brasil para extranjeros: qué es, cómo funciona y qué necesitas para usarlo"
- Saldo.com.ar Blog: "Usar PIX en Brasil en 2026" y "PIX llegó a Saldo.ar"
- BrasilTurismo.com.ar: "Pagar con Pix en Brasil siendo argentino: guía completa"
- Chetoba.com.ar: "Más opciones para pagar en Brasil con PIX"
- Assist-365: "Pagar con PIX en Brasil: el mejor método de pago en 2026"
- PresupuestoFamiliar.com.ar: "Brasil: cómo pagar con tu billetera en pesos a través de Pix"
- Wise Blog AR: "Cómo recibir pagos Pix en Argentina" (2026)

---

*Documento generado en febrero de 2026. La información regulatoria y de tasas puede cambiar; verificar fuentes primarias antes de tomar decisiones de producto.*
