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
5. [Hallazgos Clave e Implicaciones para el Producto](#5-hallazgos-clave-e-implicaciones-para-el-producto)
6. [Fuentes Citadas](#6-fuentes-citadas)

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

---

## 5. Hallazgos Clave e Implicaciones para el Producto

### 5.1 El mercado es grande y está en crecimiento acelerado

Con 61% de adopción y USD 8M/día en gasto, el volumen de transacciones es real y masivo. El crecimiento no parece haberse estabilizado: cada temporada supera a la anterior. Hay un mercado de millones de usuarios con una necesidad activa y recurrente.

### 5.2 El ecosistema de herramientas existe pero está fragmentado

No hay un "ganador" claro que haya consolidado la experiencia completa. ComparaPix.ar es el comparador más directo pero no educa. Los medios educan pero no tienen herramientas. Las billeteras informan pero con sesgo hacia su propio producto.

### 5.3 La oportunidad está en la capa de información y orientación, no en los pagos

Las billeteras y la infraestructura ya existen (KamiPay, Pix, COELSA). La brecha real no es técnica: es informacional. El usuario promedio no sabe:
- Por qué una billetera es más barata que otra
- Cuánto realmente ahorra vs. otros métodos
- Qué riesgos existen y cómo evitarlos
- Qué va a pasar con las reglas en el futuro

### 5.4 El componente educativo tiene alto valor diferencial

Los comparadores de tasa son commodities (la API de CriptoYa es pública). El contenido educativo claro, actualizado y contextualizado es más difícil de replicar y más valioso para un usuario que no tiene background financiero.

### 5.5 La regulación es un factor de incertidumbre a monitorear

La zona gris regulatoria del BCRA es un riesgo latente: si el BCRA regula o restringe el esquema ARS→USDT→BRL, el ecosistema cambiaría significativamente. Alternativamente, si el QR Mercosur/COELSA se consolida, podría emerger un canal más directo y regulado. Cualquier herramienta en este espacio debe poder adaptarse rápidamente.

### 5.6 Señales para el futuro PRD

Las siguientes características emergen como las de mayor valor potencial:

1. **Calculadora de ahorro contextualizada**: no solo "¿cuánto cuesta en cada billetera?" sino "¿cuánto ahorro vs. tarjeta / efectivo para mi viaje de $X días / $Y presupuesto?"
2. **Comparador con capa educativa**: al lado de cada tasa, explicar por qué esa billetera es más o menos cara (no solo mostrar el número)
3. **Centro de seguridad integrado**: advertencias sobre estafas comunes (golpe da maquininha, QR adulterado) visibles en el flujo de uso
4. **Monitor de contexto regulatorio**: explicación simple y actualizada del estado regulatorio (zona gris, cambios recientes, qué esperar)
5. **Historial de spreads**: seguimiento temporal de cómo cambian las tasas entre billeteras

---

## 6. Fuentes Citadas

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
