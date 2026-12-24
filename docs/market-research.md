# Investigación de mercado: argentinos que pagan con Pix en Brasil

> **Versión:** 2.0. Reemplaza la versión de febrero de 2026.
> **Fecha de verificación:** 24 de diciembre de 2026.
> **Propósito:** investigación de mercado. No contiene decisiones de producto ni de diseño.
> **Uso posterior:** base de evidencia para el PRD (documento de requisitos de producto), que es un trabajo aparte.
> **Alcance:** formas de pago, proveedores, competencia, regulación, demanda e ingresos posibles.

---

## Índice

0. [Resumen ejecutivo](#0-resumen-ejecutivo)
1. [Cómo leer este documento](#1-cómo-leer-este-documento)
2. [El problema: ¿con qué fondos pago en Brasil?](#2-el-problema-con-qué-fondos-pago-en-brasil)
3. [Tipos de cambio y fuentes de datos](#3-tipos-de-cambio-y-fuentes-de-datos)
4. [Proveedores](#4-proveedores)
5. [Regulación e impuestos](#5-regulación-e-impuestos)
6. [Seguridad y qué hacer si algo falla](#6-seguridad-y-qué-hacer-si-algo-falla)
7. [Competencia](#7-competencia)
8. [Demanda y estacionalidad](#8-demanda-y-estacionalidad)
9. [Usuarios](#9-usuarios)
10. [Tamaño de mercado y monetización](#10-tamaño-de-mercado-y-monetización)
11. [Riesgos](#11-riesgos)
12. [Ventaja defendible, factibilidad y preguntas abiertas](#12-ventaja-defendible-factibilidad-y-preguntas-abiertas)
13. [Registro de fuentes para actualización automática](#13-registro-de-fuentes-para-actualización-automática)
- [Apéndice A: cambios respecto de febrero de 2026](#apéndice-a-cambios-respecto-de-febrero-de-2026)
- [Apéndice B: datos históricos](#apéndice-b-datos-históricos)
- [Apéndice C: casos fuera del foco de esta investigación](#apéndice-c-casos-fuera-del-foco-de-esta-investigación)

---

## 0. Resumen ejecutivo

**La pregunta del usuario cambió.** En febrero era "¿qué billetera es más barata?". Hoy es "¿con qué fondos pago: pesos, dólares propios o tarjeta?".

Cinco hallazgos principales:

1. **Pix en pesos no es la opción más barata.** Cuesta 6-10% más que una tarjeta pagada con dólares comprados al oficial. El 6/1/2026, la mejor billetera costaba 2,5% más. Cuesta 15-18% menos que una tarjeta pagada en pesos. Ver [2.2](#22-costo-de-una-compra-de-r1000).
2. **Importan los fondos y también la billetera.** Entre billeteras en pesos, la diferencia es de 3,6%. Entre billeteras en dólares, es de 7,7%. Pasar del mejor Pix en pesos a ARQ en dólares ahorra 5,3%. Frente a la tarjeta pagada en pesos, Pix en pesos ahorra 15-18%. Pagar la tarjeta con dólares comprados al oficial ahorra 23%.
3. **El "cuadrante vacío" no existe.** ComparaPix.ar ya reúne tasas en vivo, historial, guías y una guía de estafas. Hay al menos otros cinco comparadores activos. Ver [7](#7-competencia).
4. **El mercado es grande, pero cíclico.** Las llegadas de argentinos a Brasil subieron 73% en 2025. Cayeron 15,3% entre enero y noviembre de 2026. Ver [8](#8-demanda-y-estacionalidad).
5. **El ingreso esperado es bajo.** El caso base del año 1 es de unos USD 22.000, con un rango de USD 1.400 a 182.000. Supone contratos de afiliados con billeteras. Sin ellos, la cifra queda sin respaldo; ver [10.3](#103-programas-de-referidos-publicados). Ver [10](#10-tamaño-de-mercado-y-monetización).

**Tres errores de la versión anterior podían dañar a usuarios.** Están corregidos en la sección 6:

- El plazo para reclamar un fraude es de 80 días, no de 80 minutos.
- El mecanismo de devolución no cubre errores del usuario ni conflictos comerciales.
- El "golpe da maquininha" altera el monto, no la cuenta de destino.

**No hay una ventaja defendible probada.** Los candidatos menos cubiertos son las reglas de pago fechadas y los reclamos por billetera. En una prueba con 10 proveedores, 65% de las reglas estaba en páginas oficiales. Ver [12.1](#121-dónde-podría-haber-una-ventaja-defendible) y [12.2](#122-factibilidad-de-reunir-las-reglas-de-pago).

---

## 1. Cómo leer este documento

La mayoría de los datos lleva una etiqueta de evidencia. Un dato sin etiqueta no está clasificado: revisar su enlace antes de usarlo.

| Etiqueta | Significado |
|---|---|
| **[V]** | Verificado: se abrió la fuente y dice lo que se cita |
| **[I]** | Fuente interesada: el autor vende algo relacionado, o publica datos propios sin auditoría |
| **[E]** | Estimación propia: se muestran fórmula y supuestos |
| **[S]** | Sin verificar: solo visto en terceros o en resúmenes de búsqueda |

Esta tabla da la antigüedad máxima sugerida para citar un dato. La [sección 13](#13-registro-de-fuentes-para-actualización-automática) sugiere aparte la frecuencia de consulta automática.

| Tipo | Antigüedad máxima |
|---|---|
| Tasas y cotizaciones | 1 día |
| Límites, comisiones y estado de billeteras | 30 días |
| Regulación e impuestos | 90 días |

"No se halló" significa que la búsqueda no dio resultados. No prueba que algo no exista.

### Glosario

- **Pix:** sistema de pagos instantáneos del Banco Central de Brasil (BCB).
- **BCRA:** Banco Central de la República Argentina.
- **ARCA:** autoridad tributaria argentina.
- **CNV:** Comisión Nacional de Valores de Argentina.
- **MULC:** Mercado Único y Libre de Cambios. Es el mercado oficial de divisas argentino.
- **Dólar MEP:** dólar obtenido al comprar y vender títulos en el mercado local.
- **Dólar CCL:** contado con liquidación. Es similar al MEP, pero deja los dólares en el exterior.
- **PTAX:** tipo de cambio de referencia que publica el BCB.
- **Moneda de fondeo:** moneda que se debita al usuario (pesos, dólares o cripto).
- **PSAV:** proveedor de servicios de activos virtuales, con registro en la CNV.
- **eFX:** servicio brasileño regulado de pagos internacionales.
- **MED:** Mecanismo Especial de Devolución de Pix.
- **CPF:** número de identificación fiscal de personas en Brasil.
- **Percepción del 30%:** pago a cuenta de impuestos que se suma a la tarjeta pagada en pesos.
- **Riel:** camino técnico y cambiario por el que el dinero llega de Argentina a Brasil.
- **Bid y ask:** los dos precios de una cotización. Aquí, "bid" son los reales que recibe el usuario por dólar.
- **COELSA:** cámara que procesa pagos electrónicos entre entidades argentinas.
- **MODO:** billetera compartida por bancos argentinos.
- **INPI:** oficina de marcas y patentes. Argentina y Brasil usan la misma sigla para oficinas distintas.
- **RG:** resolución general, una norma de ARCA o de la CNV.
- **IVA:** impuesto al valor agregado.
- **TIPS:** sistema europeo de pagos instantáneos, del Banco Central Europeo.
- **BYMA:** Bolsas y Mercados Argentinos, la bolsa de valores.
- **API:** interfaz que permite a un programa consultar datos.
- **ODbL:** licencia abierta para bases de datos.
- **TAM, SAM y SOM:** mercado total, mercado alcanzable e ingreso esperable del primer año.

---

## 2. El problema: ¿con qué fondos pago en Brasil?

### 2.1 Qué es Pix y qué necesita el viajero

- Pix funciona las 24 horas, por código QR o por clave.
- Tiene 188,4 millones de usuarios al 30/11/2026: 169,3 millones de personas y 19,0 millones de empresas. [V] ([BCB, datos abiertos](https://olinda.bcb.gov.br/olinda/servico/Pix_DadosAbertos/versao/v1/odata/PixUsuariosCadastradosDICT?$format=json))
- El 96% de los pequeños negocios brasileños acepta Pix. El dato no cubre todos los comercios. [V] ([Sebrae/Ipespe, vía O Tempo, 4/6/2026](https://www.otempo.com.br/economia/2026/6/4/60-das-pequenas-empresas-no-brasil-tem-o-pix-como-principal-meio-de-pagamento-diz-sebrae))
- El viajero argentino paga desde una billetera o un banco argentino. No necesita cuenta brasileña. [V] ([ComparaPix, 22/12/2026](https://comparapix.ar/guias/como-pagar-con-pix-en-brasil/)) Esa guía tampoco pide CPF; falta confirmarlo por billetera. [S]
- El débito puede ser en pesos, dólares o cripto, según el proveedor.

### 2.2 Costo de una compra de R$1.000

Datos del 23 y 24 de diciembre de 2026. Fórmula para las opciones en dólares: `(1.000 ÷ reales por dólar) × pesos por dólar`.

| Forma de pago | Costo en ARS | Frente a la opción más barata |
|---|---|---|
| Tarjeta cuyo resumen se paga con dólares comprados al oficial | 292.568 | referencia |
| Pix en dólares, ARQ (ex DolarApp) | 293.909 | +0,5% |
| Tarjeta cuyo resumen se paga con dólares MEP | 294.000 | +0,5% |
| Pix en dólares, Prex | 299.819 | +2,5% |
| Billetes de reales comprados en Banco Nación | 300.000 | +2,5% |
| Pix en dólares, bancos | 306.340 | +4,7% |
| Pix en cripto, Binance, con cripto comprada a 1.749,5 pesos | 310.186 | +6,0% |
| **Pix en pesos, billetera más barata de ComparaPix (Cocos)** | **310.380** | **+6,1%** |
| Pix en dólares, Cocos | 312.500 | +6,8% |
| Pix en pesos, billetera más cara de ComparaPix (Lemon) | 321.680 | +10,0% |
| Tarjeta pagada en pesos, con percepción del 30% | 380.339 | +30,0% |

**Insumos [V]:**

- Dólar oficial: 1.655. Dólar MEP: 1.663,1. Dólar tarjeta: 2.151,5. ([DolarAPI, 23/12/2026](https://dolarapi.com/v1/dolares))
- PTAX venta: R$5,6568 por dólar. ([BCB, 23/12/2026](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoDolarDia(dataCotacao=@d)?@d='12-23-2026'&$format=json))
- Tasas de Pix en pesos, de bancos (0,1851 USD por real) y de Binance (0,1773). ([ComparaPix, 24/12/2026](https://comparapix.ar/))
- Otras tasas de Pix en dólares: valor "bid" de [CriptoYa, 24/12/2026](https://criptoya.com/api/pix).
- Billete de real: 300 pesos. ([Banco Nación, 23/12/2026](https://www.bna.com.ar/Personas))

**Límites del cálculo [E]:**

- PTAX aproxima el tipo de cambio de Visa y Mastercard. La [calculadora de Visa](https://www.visa.com/en-us/personal/travel/exchange-rate-calculator) dio 0,3-0,4% menos reales por dólar que PTAX en 4 días hábiles de diciembre. [V] Eso encarece la tarjeta. Mastercard no se pudo consultar. Un margen de 1% suma unos ARS 2.900.
- **Las opciones a menos de 1% de la referencia están empatadas.** La evidencia no permite declarar un ganador entre ellas.
- El único precio observado de tarjeta en dólares es "Real Cocos", a unos ARS 295 por real. Es 0,8-1,1% más que la estimación.
- Las filas en dólares suponen que el usuario ya compró dólares al oficial. También suponen que la billetera los acepta.
- Prex, Cocos, ARQ y Lemon aceptan dólares desde una cuenta argentina propia. [V] ARQ los convierte a una tasa distinta de 1 a 1, y Lemon los acredita como dólares digitales. El costo de ARQ puede ser mayor al de la tabla.
- Binance debita cripto. Con cripto ya comprada al valor del oficial, el costo sería de 293.432. No se confirmó un camino directo desde dólares oficiales.
- R$1.000 equivale a unos USD 177. Supera el límite inicial de Cocos, de USD 100 por 24 horas.
- La tabla compara costos, no aceptación. No se buscó qué comercios aceptan tarjetas extranjeras.
- La tabla excluye comisiones fijas y promociones.
- Banco Nación cobra USD 12 + IVA (USD 14,52) por transacción monetaria en el exterior con tarjeta de débito. No aclara si alcanza a compras. [V] ([Tarifario, noviembre de 2026](https://www.bna.com.ar/Downloads/ComisionesYCargosConsumo.pdf))
- Si alcanzara a compras, ese débito ganaría al mejor Pix en pesos solo desde unos USD 238. [E] La fila de la tabla usa tarjeta de crédito.
- La tarjeta de crédito exige pedir "stop debit" y pagar en dólares antes del vencimiento. [V]
- Una tarjeta de débito sin dólares suficientes puede ser rechazada o cobrarse en pesos con el 30%.
- La prensa llega a un orden similar: [Infobae, 4/12/2026](https://www.infobae.com/economia/2026/12/04/ya-no-conviene-usar-pix-en-en-brasil-como-la-brecha-impacta-en-el-metodo-de-pago-preferido-para-las-vacaciones/) y [Bloomberg Línea, 16/12/2026](https://www.bloomberglinea.com/latinoamerica/argentina/vacaciones-en-brasil-desde-argentina-cuanto-mas-caro-sale-pagar-con-pix-que-con-tarjeta-y-como-evitar-el-30/). Son cálculos teóricos, no mediciones.

### 2.3 Qué hace cambiar el orden

1. **La brecha entre el CCL y el oficial.** Las billeteras en pesos cotizan cerca del CCL. La tarjeta en dólares cotiza cerca del oficial. La brecha era de 5,8% el 23/12/2026. Si baja a cerca de 1%, Pix en pesos vuelve a competir. [E, con datos de un día]
2. **El descuento del comercio por pagar con Pix.** Si supera 5,7%, el mejor Pix en pesos gana a la tarjeta en dólares. [E]
3. **Las comisiones fijas.** Pesan más en pagos chicos. Takenos informa un pago típico de USD 7,90 a 9,50. [I] ([Ámbito, 16/12/2026](https://www.ambito.com/negocios/vacaciones-brasil-cuanto-gastan-dia-los-argentinos-y-que-crece-el-uso-pix-n6356769)) El canal COELSA informa tickets de USD 29,70 y 42. La tabla usa una compra de unos USD 177. Al menos diez proveedores informan que no cobran comisión aparte. [V] Son Cocos, Prex, Brubank, Ripio, Belo, Fiwind, Galicia, Peanut, Cuenta DNI y Banco Santa Fe. ARQ incluye 0,3% en la tasa. Lemon y Satoshi Tango prevén comisiones que se muestran en la app. Ver [13.3](#133-reglas-de-los-proveedores). **Dato faltante:** la comisión de los demás proveedores. El orden puede cambiar en pagos chicos.
4. **La recuperación del 30%.** Quien la recupera completa paga con tarjeta en pesos casi lo mismo que en dólares. La espera es de meses o más de un año. Ver [5.2](#52-argentina-impuestos).

**Sobre los descuentos por Pix.** La versión anterior citaba 5-15% sin fuente. Los datos disponibles son solo de tiendas online:

- 52% de más de 1.500 tiendas dice ofrecer descuento. [S: estudio original no abierto] ([NuvemCommerce 2026, vía E-Commerce Brasil](https://www.ecommercebrasil.com.br/noticias/pix-ou-cartao-dados-mostram-como-o-brasileiro-paga-no-comercio-eletronico))
- 47% de 59 tiendas grandes daba beneficios, con descuentos de 4-12%, en enero de 2024. [S: estudio original no abierto] ([GMattos, vía CNN Brasil](https://www.cnnbrasil.com.br/economia/financas/quase-metade-das-lojas-oferece-beneficios-no-pix-diz-estudo/))
- No se halló una medición para playas, restaurantes ni alojamiento.

### 2.4 Cadenas de conversión

Existen cuatro recorridos. La versión anterior mostraba uno solo.

```
1. Pesos → dólar financiero o cripto (cerca del CCL) → reales → Pix
2. Saldo en dólares o cripto → reales → Pix
3. Caja de ahorro en dólares del banco → reales → Pix
4. Pesos en el banco → compra automática de dólares → reales → Pix
```

- MODO permite pagar desde pesos si el banco lo habilita. Antes se hace una operación de cambio para comprar los dólares. [V] ([MODO, términos, 16/7/2026](https://www.modo.com.ar/terminos-y-condiciones-pix)) No aclara si la compra es automática.
- Galicia permite elegir pesos o dólares, pero exige una caja de ahorro en dólares. [V] ([Galicia](https://www.galicia.ar/personas/app-galicia/pagos/pix)) No detalla el mecanismo.
- Credicoop figura con el recorrido 4 solo según terceros. [S]
- Infobae informó en diciembre de 2025 que las billeteras cripto compran y venden USDT, una criptomoneda atada al dólar. [V] ([Infobae, 24/12/2025](https://www.infobae.com/economia/2025/12/24/pagos-con-pix-en-brasil-los-bancos-pierden-contra-las-fintech-y-se-quedan-fuera-de-un-millonario-negocio-en-el-verano/)) La nota no dice cuántas lo hacen. Es anterior al cambio de reglas de octubre de 2026.
- Mercado Pago no opera Pix con cripto, según [Infobae, 24/12/2025](https://www.infobae.com/economia/2025/12/24/pagos-con-pix-en-brasil-los-bancos-pierden-contra-las-fintech-y-se-quedan-fuera-de-un-millonario-negocio-en-el-verano/). [V]
- Fiwind informa que convierte la moneda elegida a USDT, y luego los USDT a reales. [V] ([Fiwind, ayuda, 6/8/2026](https://help.fiwind.io/es/articles/9043646-paga-en-brasil-con-pix)) La página es anterior al cambio de octubre de 2026.
- El riel que usa cada billetera desde octubre de 2026 es una pregunta abierta. Ver [5.1](#51-brasil).

---

## 3. Tipos de cambio y fuentes de datos

### 3.1 Cotizaciones de referencia

| Dólar | Compra | Venta | Uso en este análisis |
|---|---|---|---|
| Oficial (Banco Nación) | 1.605 | 1.655 | Base de la forma de pago más barata |
| MEP | 1.655,9 | 1.663,1 | Segunda base para tarjeta en dólares |
| CCL | 1.748,8 | 1.751,3 | Referencia de precio de Pix en pesos |
| Cripto | 1.746,2 | 1.749,5 | Casi igual al CCL |
| Blue (informal) | 1.685 | 1.705 | Sin uso en el cálculo |
| Tarjeta | n/a | 2.151,5 | Oficial más 30% |

Cierre del 23/12/2026. [V] ([DolarAPI](https://dolarapi.com/v1/dolares), que muestra solo el valor actual; [ArgentinaDatos](https://api.argentinadatos.com/v1/cotizaciones/dolares) guarda el historial)

**Quién accede al dólar oficial [V]:**

- Las personas compran sin tope mensual si debitan de una cuenta. En efectivo, el tope es de USD 100 por mes.
- El comprador se compromete a no comprar títulos con liquidación en moneda extranjera por 90 días. Eso bloquea la compra de MEP y CCL.
- No se halló que la regla impida usar esos dólares para pagar en Brasil.
- Fuente: [BCRA, Exterior y Cambios, puntos 3.8 y 3.8.5, texto al 26/11/2026](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-excbio.pdf).

### 3.2 A qué dólar cotizan las billeteras

La versión anterior decía "cerca del MEP". Es incorrecto.

- El 24/12/2026, Cocos cotizaba un dólar implícito de unos 1.756 pesos. Es 0,3% más que el CCL y 5,6% más que el MEP. [E]
- El 6/1/2026, la mejor billetera estaba 0,5% por debajo del CCL y 1,8% por encima del MEP. [E]
- En enero la diferencia entre MEP y CCL era chica. Por eso el error no se notaba.

### 3.3 Fuentes de datos disponibles

| Fuente | Qué ofrece | Condiciones y problemas |
|---|---|---|
| [CriptoYa, API Pix](https://criptoya.com/api/pix) | 22 proveedores, en pesos, dólares y cripto | Sin clave. Máximo 120 consultas por minuto. Permite uso comercial con cita y enlace. Prohíbe redistribuir los datos como producto. ([Términos, 21/11/2026](https://criptoya.com/terminos-y-condiciones)) |
| [ComparaPix, API](https://comparapix.ar/api.md) | Documentada como pública | Devolvió un registro de relleno, con tasa de 1 y el texto "Usá el sitio oficial". No usarla sin acuerdo escrito. Los precios de este documento salen de la página web. |
| [BCB PTAX](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/) | Real por dólar, oficial | Fuente primaria |
| [BCRA, cotizaciones](https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones) | Cotizaciones oficiales, incluye el real | Fuente primaria |
| [DolarAPI](https://dolarapi.com/v1/dolares) y [ArgentinaDatos](https://api.argentinadatos.com/v1/cotizaciones/dolares) | Dólares argentinos e historial | Permiten copia local y publicación con cita ([uso, 15/10/2026](https://dolarapi.com/docs/uso.html)) |

**Problemas observados en CriptoYa el 24/12/2026 [V]:**

- Plus tiene una cotización congelada desde el 1/4/2026.
- Astropay está congelada desde el 12/10/2026.
- Un campo de Ripio devuelve el texto "INVALID JSON".
- Faltan Ualá, P2P.me, Vesseo, MODO y los bancos, salvo Brubank.
- El identificador `dolarapp` corresponde a ARQ.

**Cuidados al usar estos datos:**

- Descartar cotizaciones viejas con el campo `time`.
- Separar siempre por moneda de fondeo.
- Usar el valor "ask" para Pix en pesos. El "bid" muestra un costo menor al que paga el usuario.
- Usar el valor "bid" para Pix en dólares. El "ask" muestra más reales de los que recibe el usuario. Es una inferencia: coincide con ComparaPix en tres proveedores.
- Bancos y Ualá requieren otra fuente.
- Dolarito toma sus datos de Pix de ComparaPix. PixCompare y comparapix.com.ar dependen de CriptoYa. No son fuentes independientes.
- El registro completo de fuentes está en la [sección 13](#13-registro-de-fuentes-para-actualización-automática).

---

## 4. Proveedores

La versión anterior ordenaba las billeteras en tres niveles. Suponía que las cripto tenían mejores tasas. El 24/12/2026, Lemon, Decrypto y Belo estaban entre las más caras. La moneda de fondeo es una clasificación más útil.

### 4.1 Pix en pesos

Pesos por real en [ComparaPix](https://comparapix.ar/), 24/12/2026, cerca de las 08:16 de Argentina. [V]

| Billetera | ARS por R$1 | Límite publicado | Notas |
|---|---|---|---|
| [Cocos](https://cocos.capital) | 310,38 | USD 100 por 24 h; USD 1.500 con Google Authenticator, ampliable; compartido con pagos QR en Argentina ([ayuda, 22/10/2026](https://intercom.help/cocoscapital/es/articles/13860838-cual-es-el-limite-diario-para-pagar-con-qr-o-pix)) | Informa 5,85 millones de pagos, USD 174,3 millones y 252.651 usuarios en 2025 [I] ([iProfesional](https://www.iprofesional.com/negocios/471421-la-guerra-por-el-real-billeteras-y-bancos-compiten-por-los-gastos-de-los-argentinos)) |
| [ARQ](https://www.arqfinance.com/es-AR) (ex DolarApp) | 311,20 | R$5.000 de día y R$1.000 de noche; ampliable a R$10.000 ([ayuda](https://www.arqfinance.com/es-AR/help/articles/paying-with-pix-from-an-account-outside-brazil)) | Cambió de nombre en marzo de 2026 ([La Nación](https://www.lanacion.com.ar/economia/IA/la-empresa-que-acaba-de-levantar-us70-millones-y-apuesta-por-competirle-a-los-bancos-nid03032026/)) |
| [P2P.me](https://p2p.me/es) | 311,34 | Sin verificación: 300 USDC por orden de venta; la página actual no menciona un tope diario de órdenes de venta. Falta confirmar si rige para pagos con QR. ([Límites, 19/11/2026](https://p2p.me/fees-and-limits)) | Protocolo de origen indio, no argentino. Usa la criptomoneda USDC. |
| Ripio | 311,72 | No hallado | |
| Global66 | 313,19 | Sin monto público; el usuario lo fija en la app ([blog](https://www.global66.com/blog/pix-brasil-como-pagar-siendo-argentino/)) | ComparaPix indica seguro de viaje gratis |
| [Personal Pay](https://www.personal.com.ar/pay/pix) | 314,06 | No hallado | Billetera de Telecom, no de un banco |
| Vesseo | 314,36 | No hallado | |
| Astropay | 314,51 | No hallado | |
| [Satoshi Tango](https://www.satoshitango.com/global/qr-payments) | 314,57 | No hallado | |
| [Wayni](https://pix.waynimovil.ar/) | 314,64 | No hallado | Ofrece Pix en hasta 3 cuotas con costo financiero total de 117% ([LM Neuquén, 17/12/2026](https://www.lmneuquen.com/pais/viajar-brasil-este-verano-habilitan-pagos-pix-cuotas-pesos-y-tarjeta-credito-n1265396)) |
| [Fiwind](https://www.fiwind.io/) | 315,53 | Sin monto público; consume el límite mensual de la cuenta ([ayuda](https://help.fiwind.io/es/articles/9043646-paga-en-brasil-con-pix)) | |
| Mercado Pago | 316,41 | No hallado | Sin comisión separada; el costo está en la tasa |
| [Caipi](https://caipi.app/) | 317,84 | Sin monto público; se informa antes de operar ([términos](https://caipi.app/terminos)) | |
| Belo | 318,81 | No hallado | |
| [Decrypto](https://www.decrypto.la/) | 318,94 | No hallado | |
| [Prex](https://www.prexcard.com.ar/pix-brasil) | 319,64 | R$1 mínimo; USD 1.000 por pago; USD 2.000 por día ([ayuda](https://www.prexcard.com.ar/centro-de-ayuda/pix-brasil/pago-pix/cuales-son-los-limites-para-pagar-con-pix-desde-pix-brasil)) | También debita dólares |
| Lemon | 321,68 | R$50.000 por operación ([ayuda, 26/6/2026](https://help.lemon.me/es/articles/10317293-cuales-son-los-limites)); [el blog de Lemon](https://lemon.me/en/blog/pix-brasil) menciona R$100.000 | Fuentes propias en conflicto: sus [términos](https://legals.lemon.me/terminos-y-condiciones-pagos-con-pix/) prevén una comisión variable, visible antes de confirmar; su [wiki](https://wiki.lemon.me/es-ar/novedades/como-pagar-pix) dice que el costo está en la tasa. ComparaPix marca comisiones |
| Ualá | Solo en la app | No hallado | La prensa lo da por activo desde diciembre de 2025; las [preguntas de Ualá](https://www.uala.com.ar/preguntas-frecuentes) todavía lo niegan ([iProUP](https://www.iproup.com/finanzas/63098-uala-habilita-pagos-con-pix-en-brasil-y-permite-pagar-con-pesos-argentinos)) |

**Para seguir de cerca:**

- **Diferencia entre billeteras:** 3,6% entre la primera y la última con precio. Son unos USD 11 cada USD 300. [E]
- **El primer puesto rota.** ARQ lideró por un centavo el 21/12. Cocos lideró el 24/12.
- **Saldo:** CriptoYa la muestra a 301,43, más barata que todas. Funciona como servicio de cambio. No se confirmó que pague un QR en un comercio. [S]
- **Plus:** la empresa sigue activa en [plus.com.ar](https://plus.com.ar/). No se confirmó que su Pix funcione.
- **Buenbit:** Nexo la absorbió en abril de 2026.

### 4.2 Pix en dólares o cripto

Reales por dólar, valor "bid" de CriptoYa, 24/12/2026. PTAX: 5,6568. [V; pérdida: E]

| Proveedor | R$ por USD | Pérdida frente a PTAX |
|---|---|---|
| ARQ | 5,631 | 0,5% |
| [Brubank](https://help.brubank.com/es/articles/11472118-que-moneda-se-usa-en-los-pagos-con-pix-necesito-reales) | 5,602 | 1,0% |
| Takenos | 5,566 | 1,6% |
| Peanut | 5,564 | 1,6% |
| Wallbit | 5,540 | 2,1% |
| Prex | 5,520 | 2,4% |
| Cocos | 5,296 | 6,4% |
| Fiwind | 5,248 | 7,2% |
| Global66 | 5,227 | 7,6% |

- **El orden en dólares difiere del orden en pesos.** Cocos es la primera en pesos y una de las últimas en dólares.
- **Binance Pay** paga QR Pix desde cripto. Límites para argentinos: 2.000 USDT por pago, 2.500 por día y 7.000 por mes. [V] ([Binance, 16/4/2026](https://www.binance.com/en/support/faq/detail/93ec47a8aac84cfe8d8fe9cbef214671))
- Prex, Cocos, ARQ y Lemon admiten dólares desde una cuenta argentina propia. [V] Falta confirmarlo en Takenos.

### 4.3 Bancos

Los bancos ya no quedan fuera. Al menos 14 permiten pagar con Pix, contando Brubank y sin contar BUEPP.

| Banco | Estado | Evidencia |
|---|---|---|
| Galicia, Credicoop, Macro, Ciudad (también con su billetera BUEPP), Supervielle, Patagonia, ICBC | Activos vía MODO, la billetera de los bancos | [V] ([MODO, mayo de 2026](https://www.modo.com.ar/blog/como-pagar-con-pix-en-brasil-siendo-argentino-en-2026)) |
| Banco Santa Fe | Publica términos de Pix vía MODO | [V] Enlace más abajo |
| Cuenta DNI (Banco Provincia) | Activo desde diciembre de 2026 | [V] ([El Economista, 22/12/2026](https://eleconomista.com.ar/finanzas/cuenta-dni-brasil-como-pagar-qr-cuando-evita-percepcion-30-n100762)) |
| Santander, Nación | MODO los lista para pagar en Brasil; Nación, solo desde la app MODO | [V] ([MODO](https://www.modo.com.ar/ayuda/preguntas-frecuentes/Con-qu%C3%A9-bancos-puedo-pagar-en-Brasil)) |
| Hipotecario | Activo desde su app, con cuenta en dólares | [V] ([Hipotecario, 17/9/2026](https://www.hipotecario.com.ar/modo/)) |
| San Juan | Publica una página de Pix con MODO | [V] ([Banco San Juan](https://www.bancosanjuan.com/personas/beneficios/modo-pix)) |
| BBVA | Sin evidencia; MODO no lo lista | [S] |

**Condiciones del Pix bancario [V para un banco]** ([términos de Banco Santa Fe/MODO, 27/10/2026](https://assets.ctfassets.net/e7eu92ue673r/1ax8NQnvMG5d49Br6IFKlH/25efae3388d3fc9a245a8ac7ca0198cd/TyC_PIX_Banco_Santa_Fe_-_CD-TYCO003_-_3_-_20261027.pdf)):

- Debita una caja de ahorro en dólares. Sin saldo en dólares, no hay pago.
- Los términos lo limitan a compras presenciales en comercios. La [página del mismo banco](https://www.bancosantafe.com.ar/personas/beneficios/modo-pix) dice que también permite pagar a personas.
- El proveedor de Brasil fija la tasa entre real y dólar. En [Patagonia](https://www.bancopatagonia.com.ar/personas/pix-tyc.php), la fija el banco del usuario.
- Otros bancos pueden tener condiciones distintas.

MODO publica un límite de ARS 2.500.000: su ayuda dice por día y su blog dice por pago. La ayuda suma ARS 7.500.000 en total para los primeros 3 días, si el usuario ya pagaba con MODO. La tasa bancaria está 4,7% por encima de PTAX. Es 1,3% más barata que el mejor Pix en pesos. Es más cara que la tarjeta con dólares propios.

### 4.4 Infraestructura

| Proveedor | Rol | Clientes conocidos |
|---|---|---|
| [kamiPay](https://kamipay.io/es/banca-y-fintech/) | API de Pix para billeteras y cobros en comercios | Muestra logos de Belo, Cocos, Decrypto, Fiwind, Lemon, Plus, Saldo, Takenos y Wayni |
| COELSA + PagBrasil | Conexión de bancos y MODO | Bancos argentinos ([PYMNTS, 12/12/2025](https://www.pymnts.com/real-time-payments/2025/pix-redraws-cross-border-payments-as-pagbrasil-connects-argentina/)) |
| [bindX / BIND PSP](https://www.roadshow.com.ar/pagos-sin-fronteras-bindx-habilita-una-solucion-para-usar-pesos-argentinos-en-brasil-desde-cualquier-billetera-digital/) | API de Pix en pesos | No publicados |
| Bitso Business | API de Pix y cuentas argentinas | No publicados [S] |
| Banco do Brasil + Patagonia + Wapa | Brasileños que pagan en Argentina | Más de 6.000 puntos de venta iniciales ([eBankingNews, 9/3/2026](https://www.ebankingnews.com/2026/03/09/pix-llega-a-argentina-banco-do-brasil-lanza-pago-transfronterizo/)) |

No hay dato público sobre la cuota de mercado de kamiPay. No se confirmó que ARQ ni Bybit sean sus clientes.

**Volumen del canal COELSA [I]:**

- 310.544 operaciones entre enero y abril de 2026, con un ticket de USD 29,70. ([Diario El Atlántico, 19/5/2026](https://diarioelatlantico.com.ar/2026/05/19/el-uso-de-pesos-digitales-duplica-al-billete/))
- 137.503 pagos en Brasil en junio y julio, con un ticket de USD 42. ([Abogados.com.ar, 13/10/2026](https://abogados.com.ar/index.php/la-economia-argentina-acelera-su-transformacion-digital-crecen-las-cuentas-las-transferencias-y-los-pagos-con-qr/40260))
- No se halló confirmación de que opere en Uruguay, Paraguay o Chile.

---

## 5. Regulación e impuestos

Esta sección resume normas. No es asesoramiento legal ni contable.

### 5.1 Brasil

| Tema | Estado al 24/12/2026 | Efecto posible |
|---|---|---|
| [Resolución BCB 561](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolução%20BCB&p2=561) | Desde el 1/10/2026 prohíbe liquidar eFX con activos virtuales [V] | **Alto.** Regula el tramo brasileño del pago, no a la billetera argentina. Ver [12.4](#124-preguntas-legales) |
| [Resolución BCB 521](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolução%20BCB&p2=521) | Permite pagos internacionales con activos virtuales a prestadores autorizados. Les prohíbe mover fondos de terceros con esos servicios. Exceptúa a quienes sirven a una institución autorizada a operar en cambio (art. 76-A, § 3). [V] | Deja una vía cripto regulada, pero limitada. [E: lectura del texto] |
| Pix internacional oficial | El BCB y el Banco Central Europeo estudian conectar Pix con TIPS desde el 24/9/2026. No hay fecha de lanzamiento. ([Agência Gov, 29/9/2026](https://agenciagov.ebc.com.br/noticias/202609/pix-e-tips-parceria-entre-brasil-e-europa-abre-caminho-para-pagamentos-globais-instantaneos)) [V] | Bajo a corto plazo |
| Alipay+ y Pix | Conexión privada anunciada el 19/11/2026 ([TechTudo](https://www.techtudo.com.br/noticias/2026/11/pix-chega-a-mais-de-50-carteiras-digitais-internacionais-veja-o-que-muda-edapps.ghtml)) [V] | Sin billetera argentina nombrada |
| IOF, impuesto a operaciones financieras | 0,38% es la tasa residual para ingresos de divisas ([Decreto 6.306/2007, art. 15-B, inciso XXV](https://www2.camara.leg.br/legin/fed/decret/2007/decreto-6306-14-dezembro-2007-566561-normaatualizada-pe.pdf)) [V]. Su redacción de 2025 se discute ante el Supremo Tribunal Federal (causa ADC 96). Una decisión provisoria de julio de 2025 la restableció. No se halló un fallo final. [S] Ningún texto hallado nombra a Pix pagado desde el exterior. | Si se aplica, llegaría dentro de la tasa. [E] |
| Drex, moneda digital del BCB | Plataforma piloto apagada en noviembre de 2025 ([Central do Varejo, 9/10/2026](https://centraldovarejo.com.br/drex-o-que-e-e-em-que-fase-esta-o-real-digital-do-bc/)) [V] | Ninguno |

**Pregunta abierta.** No se halló una explicación pública de kamiPay ni de las billeteras sobre el riel usado desde el 1/10/2026. ARQ sí informa que sus saldos son activos virtuales. Fiwind describe una conversión por USDT, en una página del 6/8/2026 que sigue en línea. Pix en pesos seguía funcionando en diciembre.

### 5.2 Argentina: impuestos

El cargo a la tarjeta es una **percepción del 30%**, un pago a cuenta de Ganancias o Bienes Personales. No es un impuesto a los bancos. El Impuesto PAIS terminó en diciembre de 2024. La compra de dólares para ahorro por personas humanas está exenta del 30%. [V] ([RG ARCA 5617/2024, art. 2, inciso e](https://biblioteca.afip.gob.ar/dcp/REAG09005617_2024_12_18))

| Forma de pago | Moneda de débito | ¿Aplica el 30%? | Evidencia |
|---|---|---|---|
| Tarjeta pagada en pesos | Pesos | Sí | [V] [RG ARCA 5617/2024, art. 1](https://biblioteca.afip.gob.ar/dcp/REAG09005617_2024_12_18) |
| Tarjeta o Pix bancario con dólares propios | Dólares | No | [V] Misma norma |
| Pix en dólares o cripto desde una billetera no bancaria | Dólares o cripto | No, según el texto | [E] Lectura del art. 1; no se halló un dictamen de ARCA |
| Pix en pesos vía dólar financiero o cripto | Pesos | No, si el pago no accede al MULC | [E] Lectura del art. 1; no se halló un dictamen de ARCA. Algunas billeteras usan entidades con acceso al mercado oficial, según [Bloomberg Línea, 16/12/2026](https://www.bloomberglinea.com/latinoamerica/argentina/vacaciones-en-brasil-desde-argentina-cuanto-mas-caro-sale-pagar-con-pix-que-con-tarjeta-y-como-evitar-el-30/). La nota no las nombra. |
| Pix en pesos vía MULC | Pesos | Sí, si se trata como pago de un consumo | [E] Lectura del art. 1, inciso b: «cualquier otro medio de pago equivalente». Es dudoso si el banco primero vende dólares al usuario, porque el art. 2, inciso e, exime esa compra. |

**Recuperación del 30%:**

- Quien paga Ganancias o Bienes Personales lo descuenta en su declaración.
- Quien no es contribuyente puede pedir la devolución al terminar el año. Los pedidos por 2026 abren el 1/1/2027. ([Blog del Contador, 10/12/2026](https://blogdelcontador.com.ar/compras-tarjeta-exterior-devolucion-percepcion-30-arca-2027/)) [V]
- Con tarjeta de crédito, la percepción se cobra con el resumen. Si se cobra en enero de 2027, el pedido pasaría a 2028. Con tarjeta de débito, se cobra en la fecha del débito. [E: lectura de la RG 5617, arts. 5 y 8]
- No se halló un plazo de pago publicado.

### 5.3 Argentina: cambios, cripto y bancos

- No se halló una norma del BCRA que nombre a Pix. [V para los textos ordenados consultados]
- El BCRA regula los consumos en el exterior con débito inmediato en una cuenta bancaria. El cliente puede elegir una cuenta en pesos o en moneda extranjera. Si tiene una en moneda extranjera, esa es la cuenta por defecto. [V] Aplicar esa regla al Pix bancario es una lectura del texto. [E] ([Exterior y Cambios, punto 4.1.2](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-excbio.pdf))
- Las billeteras con cuentas de pago no pueden operar activos digitales no autorizados. [V] ([BCRA, proveedores de pago, punto 4.6, texto al 4/12/2026](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-snp-psp.pdf))
- Los bancos no pueden operar ni facilitar activos digitales no autorizados. [V] ([BCRA, servicios complementarios, punto 1.1, texto al 29/9/2026](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-servco.pdf))
- Un funcionario del BCRA descartó cambios en 2026. [V] ([Criptoinforme, octubre de 2026](https://criptoinforme.com/legal/bcra-cripto-bancos-segundo-mandato-milei/))
- El BCRA negó a los bancos el riel cripto y el CCL para Pix en diciembre de 2025. Lo informó [Infobae](https://www.infobae.com/economia/2025/12/24/pagos-con-pix-en-brasil-los-bancos-pierden-contra-las-fintech-y-se-quedan-fuera-de-un-millonario-negocio-en-el-verano/). [V]

### 5.4 Reglas que alcanzarían a un comparador de pagos

| Tema | Qué exige | Fuente |
|---|---|---|
| Referidos a proveedores cripto | Solo redirigir, con un convenio entre las partes informado a la CNV en 5 días. El texto no aclara quién lo informa. La publicidad debe identificar al PSAV. Quien promociona un PSAV no puede promover a la vez el mercado de capitales, salvo una excepción acotada. | [RG CNV 1172/2026, arts. 33 a 35](https://www.argentina.gob.ar/normativa/nacional/norma-431259/texto) [V] |
| Publicidad engañosa | Prohíbe inexactitudes y omisiones, incluso sobre precios | [Decreto 274/2019, art. 11](https://www.argentina.gob.ar/normativa/nacional/norma-322236/texto) [V] |
| Datos personales | Consentimiento y registro de la base de datos | [Ley 25.326, arts. 5, 6, 21 y 24](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion) [V] |
| Marca Pix | El BCB prohíbe combinar "Pix" con otras palabras para crear marcas | [Manual de marca Pix v1.6, 14/5/2025](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/I_manual_uso_marca_pix.pdf) [V] |

**Riesgo de nombre.** Hay dos obstáculos distintos:

- **Brasil:** "pago-con-pix" choca con el manual de marca del BCB. El manual exceptúa las acciones educativas e informativas, y el uso "Powered by Pix". No aclara si eso cubre a un comparador. El INPI brasileño reconoció el alto renombre de la marca mixta el 16/6/2026. [V] ([INPI Brasil](https://www.gov.br/inpi/pt-br/servicos/marcas/alto-renome))
- **Argentina:** PIX ARGENTINA S.A. tiene "PIX" registrada en clase 36, servicios financieros, hasta 2031 y 2036. [V] ([INPI, actas 3996988 y 4674268](https://portaltramites.inpi.gob.ar/marcasconsultas/busqueda/?Cod_Funcion=NQA0ADEA))

Otros sitios usan "Pix" en su nombre, pero eso no prueba permiso. "COMPARAPIX" tiene solicitudes sin resolver en el INPI argentino.

Ambos obstáculos surgen del uso de la palabra "Pix" en el nombre. [E: lectura de las fuentes]

**Límite de contenido.** Comparar costos de pago difiere de recomendar MEP, títulos o cripto como inversión. Lo segundo puede activar otras reglas.

### 5.5 Calendario

| Fecha | Evento |
|---|---|
| 1/1/2027 | Abren los pedidos de devolución del 30% por 2026 |
| 31/5/2027 | Último día para que los prestadores eFX no autorizados, que ya operaban, pidan autorización al BCB. [V] ([Resolución BCB 277, art. 56-B](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolu%C3%A7%C3%A3o%20BCB&p2=277)) |
| 1/7/2027 | Rigen las reglas de crédito dentro de Pix ([Resolución BCB 603](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolução%20BCB&p2=603)) |
| Octubre de 2027 | Elecciones en Argentina |

---

## 6. Seguridad y qué hacer si algo falla

### 6.1 El MED: qué cubre y qué no

- **Plazo:** hasta **80 días** desde la transferencia. [V] ([Agência Brasil, 1/9/2026](https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/nova-regra-do-pix-amplia-prazo-para-contestar-golpe))
- **Cubre:** estafa, fraude y coerción. También cubre fallas operativas de las instituciones, con otro trámite. ([BCB, Guía del MED](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf)) [V]
- **No cubre:** errores del usuario, arrepentimiento ni conflictos comerciales. Tampoco cubre un fraude si el dinero llegó a la cuenta de un tercero de buena fe. [V] (Reglamento de Pix, art. 41-B, § 1; [BCB, Guía del MED](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf))
- **Resultado típico:** entre enero y octubre de 2026 se devolvió el 13,2% del valor aceptado. Se aceptó el 9,1% de los pedidos. [V] ([Vini Ensina, 22/12/2026](https://viniensina.com.br/golpe-do-pix/))
- **Conviene reclamar de inmediato.** La devolución depende de que el dinero siga en las cuentas rastreadas.

**Quien paga desde una billetera argentina no puede iniciar el MED de forma directa.** La institución que envía el Pix inicia el reclamo. El reglamento exige una cuenta en una institución participante de Pix. [ARQ](https://www.arqfinance.com/es-AR/help/articles/paying-with-pix-from-an-account-outside-brazil) informa que esas disputas solo están disponibles para cuentas registradas en Brasil. [V] No se halló otra billetera argentina que documente el trámite.

### 6.2 Qué dicen los términos de los proveedores

| Proveedor | Condiciones |
|---|---|
| [Cocos](https://cocos.capital/legales/cocos-pay/terminos-y-condiciones-cocos-pay.pdf) | El pago es irreversible. No responde si el usuario escaneó un QR fraudulento. |
| [MODO / Banco Santa Fe](https://assets.ctfassets.net/e7eu92ue673r/1ax8NQnvMG5d49Br6IFKlH/25efae3388d3fc9a245a8ac7ca0198cd/TyC_PIX_Banco_Santa_Fe_-_CD-TYCO003_-_3_-_20261027.pdf) | El usuario reclama al comercio. El banco no media. Una devolución aceptada puede tardar 72 horas y usar otra tasa. |
| [Lemon](https://legals.lemon.me/terminos-y-condiciones-pagos-con-pix/) | El pago confirmado no se cancela. Acredita una devolución en 15 días hábiles, en la moneda y el monto originales. |
| [ARQ](https://www.arqfinance.com/es-AR/help/articles/paying-with-pix-from-an-account-outside-brazil) | Si el destinatario devuelve, acredita a la tasa original. Un pago hecho en pesos vuelve como dólares digitales. |
| [Cuenta DNI](https://www.bancoprovincia.com.ar/CDN/Get/tyc_pagos_internacionales) | El pago no se revierte. El reclamo va al comercio. |
| [Prex](https://www.prexcard.com.ar/centro-de-ayuda/pix-brasil/pago-pix/que-hago-si-mi-pago-fue-exitoso-pero-la-persona-del-comercio-no-lo-recibio) | No revierte pagos por motivos ajenos a sus sistemas. |
| [Brubank](https://help.brubank.com/es/articles/11380154-terminos-y-condiciones) | El pago confirmado es irreversible. |
| [Global66](https://www.global66.com/blog/pix-brasil-como-pagar-siendo-argentino/) | Una devolución del comercio se acredita de inmediato. |
| [P2P.me](https://p2p.me/fees-and-limits) | La orden completada no se revierte; admite disputas en la app. |
| Mercado Pago, Belo | Términos no accesibles |

### 6.3 Estafas y problemas

No hay estadística pública de estafas a turistas argentinos. La versión anterior les asignaba una frecuencia sin fuente.

| Problema | Cómo funciona | Evidencia | Defensa |
|---|---|---|---|
| **Golpe da maquininha** | El vendedor oculta o altera el monto en la terminal o en el celular del turista | R$20.000 en lugar de R$20 en Copacabana, enero de 2026 ([La Nación](https://www.lanacion.com.ar/el-mundo/como-es-la-estafa-que-denuncian-los-turistas-argentinos-en-brasil-nid30012026/)). R$700 en lugar de R$70 en Arpoador, marzo de 2026 ([Canal 12](https://www.canal12misiones.com/noticias-de-misiones/internacionales-2/estafa-pix-playa-de-rio-dos-turistas-argentina)) | No entregar el teléfono. Leer el monto en reales antes de confirmar. |
| **QR falso** | Un QR pegado sobre el original envía el pago a otra cuenta | Descripto en guías; sin caso argentino documentado | Verificar el nombre del destinatario |
| **Error de monto** | El usuario paga de más | No es fraude y el MED no lo cubre | Pedir la devolución al comercio |
| **Cuenta bloqueada en viaje** | La billetera pide verificar identidad en Brasil | Unas 8 reseñas de App Store. Ver [9.1](#91-evidencia-disponible) | Verificar la cuenta antes de viajar |
| **Límite superado** | Un alojamiento supera el tope diario | Límites publicados en [4.1](#41-pix-en-pesos) | Pedir la ampliación antes de viajar |
| **Phishing, apps clonadas y cambistas** | Robo de credenciales o de dinero | Sin fuente para turistas argentinos | Usar solo tiendas oficiales |

---

## 7. Competencia

### 7.1 Comparadores activos

Revisión del 24/12/2026. "No" significa "no se halló".

| Herramienta | Tasas en vivo | Historial | Guías | Guía de estafas | Alerta por umbral | Pix y tarjeta | Ingresos visibles |
|---|---|---|---|---|---|---|---|
| [ComparaPix.ar](https://comparapix.ar/) | Sí; 38 proveedores listados, 19 con precio en pesos visible. Dos de esos 19 no son Pix en pesos: Real Cocos es tarjeta y Credicoop exige cuenta en dólares | 30 días | Sí | Sí | No | Sí | Referidos, afiliados de viaje, banners, donaciones |
| [CriptoYa](https://criptoya.com/pix) | Sí, 22 proveedores | Sí, extensión sin verificar | No | No | No | No | Enlaces patrocinados, donaciones |
| [Dolarito](https://www.dolarito.ar/cotizacion/pagos-pix) | Sí, con datos de ComparaPix | No | Parcial | No | No | Sí | Sin revisar |
| [comparapix.com.ar](https://comparapix.com.ar/) | Sí, 20 billeteras | No | Sí | Sí | No | Sin revisar | AdSense, referidos declarados |
| [PixCompare.ar](https://pixcompare.ar/) | Sí, más de 20 | 30 días | Sí, con errores | Sin revisar | No | Sin revisar | Banners, patrocinios, comisiones |
| [Mejor PIX](https://play.google.com/store/apps/details?id=ar.com.enautoabrasil.cotizadorpix&hl=es_AR) (En Auto a Brasil) | Sí, más de 20 | No | Sí | Parcial | No | Sí | Anuncios, referidos |

Herramientas cercanas:

- [Piggy](https://piggy.com.ar/calculadora-pagar-brasil/) compara Pix, tarjeta y efectivo con tasas editables.
- [Compara Ar](https://apps.apple.com/ar/app/compara-ar/id6745492512) muestra tasas de Pix en iPhone. Vende una versión Pro a USD 0,99 y USD 9,99; la página no indica el período.
- FinanzasArgy tiene 305.600 seguidores en X y ninguna sección de Pix. Podría entrar rápido.

### 7.2 El líder: ComparaPix.ar

**No confundir con comparapix.com.ar.** Son dueños distintos.

- **Operador:** una persona, Fermín Rodríguez Penelas. ([iProUP, 7/2/2025](https://www.iproup.com/finanzas/53222-un-verano-2026-con-mercado-pago-o-uala-para-pagar-con-pix-en-brasil))
- **Tráfico [I]:** 157.375 visitantes en enero de 2026, su máximo. 88.554 en los 30 días previos al 24/12/2026. ([Métricas públicas](https://comparapix.ar/open/))
- **Clics a proveedores [I]:** 56.531 en 30 días. Cerca del 70% fue a Cocos. Esa concentración empezó el 30/11/2026.
- **Calculadora:** estima el [costo por monto](https://comparapix.ar/calculadora.md).
- **Educación:** publicó seis guías el 22/12/2026. ([Sitemap](https://comparapix.ar/sitemap-0.xml))
- **Asistentes de IA:** ofrece un conector MCP, una interfaz para esos asistentes.
- **Ingresos [I]:** su dueño dijo que en enero de 2026 ganó más que con su sueldo. No dio cifras. ([X, 23/1/2026](https://x.com/ferminrp/status/2014541722320035984))

### 7.3 Qué brechas quedan

La tesis anterior era que nadie combinaba tasas, educación, seguridad e historial. ComparaPix.ar ya lo hace. Quedan brechas más chicas, todas **hipótesis**:

| Brecha | Estado |
|---|---|
| Cálculo personal según los fondos del usuario | Hay calculadoras parciales. Ninguna suma recuperación del 30%, comisiones del banco y tasa por billetera. |
| Ayuda después del pago | No se halló una guía de reclamos por billetera |
| Aviso de seguridad al momento de elegir o pagar | Las guías de estafas están en páginas separadas |
| Alertas por umbral | No se hallaron. La demanda es dudosa: el canal diario de PixCompare tiene 15 suscriptores. |
| Historial abierto de más de 30 días | No se halló. Los términos de CriptoYa limitan esta idea. |
| Neutralidad sin ingresos de billeteras | Los seis comparadores tienen referidos o patrocinios, o no se revisaron. Choca con el modelo de afiliados. |

**El contenido educativo no es una ventaja defendible.** Al menos cuatro sitios ya lo publican.

### 7.4 Medios

- La prensa cambió de pregunta a fines de 2026: de "¿qué billetera?" a "¿Pix o tarjeta?". Ejemplos: [A24, 27/11/2026](https://www.a24.com/economia/vacaciones-2027-que-brasil-ahora-conviene-mas-pagar-tarjeta-que-pix-n1620587) e [iProUP, 21/12/2026](https://www.iproup.com/finanzas/74092-pix-o-tarjeta-en-brasil-por-que-pagar-desde-un-banco-puede-salir-mas-barato-que-en-apps).
- El Economista no publica rankings de Pix desde el [18/2/2026](https://eleconomista.com.ar/economia/ranking-billeteras-virtuales-pagar-pix-miercoles-18-febrero-n92691), según lo hallado. Ese ranking solo enlaza la descarga de Cocos.
- iProfesional publicó un ranking con datos de ComparaPix el [21/12/2026](https://www.iprofesional.com/finanzas/472239-ranking-de-billeteras-virtuales-mas-caras-y-baratas-para-pagar-por-pix-en-brasil).

### 7.5 Tráfico de referencia

| Sitio | Visitas en noviembre de 2026 | Fuente |
|---|---|---|
| Dolarito (todo el sitio) | ~552.000 | [Semrush](https://www.semrush.com/website/dolarito.ar/overview/), estimación |
| CriptoYa (todo el sitio) | ~179.000 | [Semrush](https://www.semrush.com/website/criptoya.com/overview/), estimación |
| ComparaPix.ar | 84.440 visitantes | [Datos propios](https://comparapix.ar/open/) [I] |

Visitas y visitantes son métricas distintas. No se deben comparar en forma directa.

---

## 8. Demanda y estacionalidad

### 8.1 Viajes de argentinos a Brasil

| Período | Llegadas | Variación |
|---|---|---|
| 2024 | 1.960.182 ([Embratur, Insights de Mercado Argentina 2025](https://embratur.com.br/wp-content/uploads/2025/02/2025-Insights-de-Mercado-Argentina.pdf)) | n/a |
| 2025 | 3.386.823 | +73% |
| Enero-noviembre de 2026 | 2.640.455 | -15,3% |
| 2026 completo | ~2,9 millones [E] | ~-15% |

Fuente [V]: Embratur, vía [Agência Gov, 15/12/2026](https://agenciagov.ebc.com.br/noticias/202612/brasil-supera-8-2-milhoes-de-turistas-estrangeiros-em-2026-e-antecipa-meta-prevista-para-o-proximo-ano), [Infobae, 12/1/2026](https://www.infobae.com/economia/2026/01/12/la-cantidad-de-turistas-argentinos-que-viajaron-a-brasil-crecio-un-72-durante-2025/) y [NSC Total, 19/12/2026](https://www.nsctotal.com.br/economia/apos-queda-de-25-na-chegada-de-argentinos-a-sc-em-novembro-setor-turistico-ve-verao-com-cautela).

- Son ingresos al país, no personas únicas.
- INDEC, el instituto de estadística argentino, usa otro método y da cifras algo distintas. No mezclar ambas series.
- **Señales para el verano 2027 [I]:** una nota informa más de 76% de aumento en consultas por playas de Brasil. Cita a plataformas de viaje sin nombrarlas. ([Examedia, 20/12/2026](https://www.examedia.com.ar/portada/post/88463904)) En noviembre las llegadas todavía caían 17,1%.
- **Viajes y uso de Pix pueden ir en sentidos opuestos.** Takenos informa 36% más uso de Pix en noviembre de 2026 que un año antes. [I] ([El Debate, 19/12/2026](https://eldebate.com.ar/vacaciones-en-brasil-cuanto-gastan-por-dia-los-argentinos-y-por-que-crece-el-uso-de-pix/))
- **Rango usado en [10.1](#101-gasto-anual-con-pix):** 2,60 M, 2,88 M y 3,20 M de llegadas. Equivale a -10%, 0% y +11% frente al caso base. [E]

### 8.2 Gasto por viaje

INDEC publica este detalle solo para los viajes por Ezeiza y Aeroparque. [V] El gasto por viaje es el gasto total dividido por los turistas. [E] Las cuentas son USD 609,2 M ÷ 612.900 y USD 200,4 M ÷ 221.200:

| Trimestre | Noches | Gasto por día | Gasto por viaje |
|---|---|---|---|
| [1.º de 2026](https://www.indec.gob.ar/uploads/informesdeprensa/eti_04_261D31E891A2.pdf) | 10,7 | USD 92,6 | ~USD 994 |
| [3.º de 2026](https://www.indec.gob.ar/uploads/informesdeprensa/eti_10_26EACC4AA4BC.pdf) | 9,4 | USD 96,7 | ~USD 906 |

No se halló un dato oficial para viajes por tierra.

### 8.3 Uso de Pix entre argentinos

La adopción y la intensidad son métricas distintas:

| Métrica | Valor | Fuente |
|---|---|---|
| Adopción entre viajeros | ~33% | [Embratur/Visa/Ipsos, octubre de 2025](https://www.antena1.com.br/noticias/pesquisa-revela-habitos-dos-turistas-estrangeiros-no-brasil) [V] |
| Adopción entre quienes ya viajaron | 61,1% | [Monitor kamiPay, noviembre de 2025](https://kamipay.io/en/monitor-kamipay-how-pix-became-the-primary-payment-method-for-argentinians-in-brazil/) [I] |
| Usuarios de Pix que pagaron todo con Pix | 70% de 831 clientes | [Mercado Pago, vía Itatiaia, enero de 2026](https://www.itatiaia.com.br/turismo/pix-vira-aliado-dos-argentinos-no-brasil-e-ja-e-usado-por-7-em-cada-10-turistas/) [I] |

**Cómo leer el Monitor kamiPay.** La versión anterior hablaba de "6.200 viajeros". No es así:

- Muestra inicial: 6.282 personas. Submuestra sobre Brasil: 2.431. Preguntas sobre Pix: 1.100.
- Netquest hizo la encuesta para kamiPay, que vende infraestructura de Pix.
- En ese estudio, 49,1% usó efectivo y 45,7% tarjeta. Las respuestas son múltiples.

**Volumen.** No hay una medición pública del total.

- kamiPay estimó USD 8 millones por día para **enero de 2025**. [I] ([iProUP, 7/2/2025](https://www.iproup.com/finanzas/53222-un-verano-2026-con-mercado-pago-o-uala-para-pagar-con-pix-en-brasil))
- Para 2025/26 hay dos estimaciones privadas que no coinciden. Ninguna publica su método. [S] Son más de USD 10 millones por día ([La Nación](https://www.lanacion.com.ar/economia/negocios/pagos-en-brasil-con-pix-las-fintech-apuntan-a-ese-negocio-y-compiten-por-ofrecer-el-mejor-tipo-de-nid08122025)) y unos USD 2.000 millones por temporada ([Infobae](https://www.infobae.com/economia/2025/12/24/pagos-con-pix-en-brasil-los-bancos-pierden-contra-las-fintech-y-se-quedan-fuera-de-un-millonario-negocio-en-el-verano/)).
- El "récord histórico" de 2025/26 era un pronóstico de kamiPay. No se halló un balance que lo confirme.

### 8.4 Estacionalidad

Dos indicadores, con enero de 2026 = 100. Miden cosas distintas y ninguno mide volumen de pagos.

| Mes | Visitantes de ComparaPix [I] | Llegadas a Brasil [V] |
|---|---|---|
| Diciembre de 2025 | 60 | 36 |
| Enero de 2026 | 100 | 100 |
| Febrero | 57 | 73 |
| Marzo | 40 | 49 |
| Abril | 24 | 21 |
| Mayo | 17 | 14 |
| Junio | 15 | 9 |
| Julio-septiembre (promedio) | 20 | 17 |
| Octubre | 39 | 17 |
| Noviembre | 54 | 20 |

Fuentes: [ComparaPix](https://api.comparapix.ar/api/v1/analytics/traffic); llegadas del [Ministerio de Turismo de Brasil, datos abiertos](https://dados.turismo.gov.br/api/3/action/package_show?id=chegada-de-turistas-internacionais).

**Lectura:**

- El interés sube desde octubre, antes que los viajes. La temporada de búsqueda empieza **en octubre**.
- El máximo de ComparaPix fue enero en 2026 y marzo en 2025. [I]
- El dato es de un solo sitio. No distingue entre quien planifica y quien ya viaja.
- Queda abierta la pregunta de cuánto uso ocurre en destino.
- De abril a septiembre el tráfico es 80% menor que en enero, pero no desaparece.
- La temporada actual ya empezó. Al 24/12/2026 falta enero, el mes de mayor interés en la temporada anterior. Luego el interés cayó a 57 en febrero y a 40 en marzo. [I]

---

## 9. Usuarios

### 9.1 Evidencia disponible

- **Motivo para usar Pix:** simplicidad (70,3%), tipo de cambio o ahorro (32,3%). [I] ([Monitor kamiPay, vía Infobae, 26/12/2025](https://www.infobae.com/turismo/2025/12/26/boom-de-pagos-con-pix-entre-los-turistas-argentinos-en-brasil-ya-desplazo-al-efectivo-y-a-las-tarjetas/))
- **Cómo conocieron Pix:** contactos personales (66%), publicidad (48,6%), búsqueda propia (26,6%). [I] Misma fuente.
- **Cuándo lo activan:** 71% al llegar a Brasil. [I] ([kamiPay, 22/7/2026](https://kamipay.io/es/pix-vacaciones-invierno-argentina/))
- **Edad:** el uso baja a 40,8% en mayores de 55 años. [I] Misma fuente que el motivo.
- **Reseñas:** 50 reseñas de App Store mencionan Pix o Brasil desde enero de 2025. Hay 27 positivas y 23 negativas. [E: conteo propio sobre 300 reseñas de Belo y 100 de ARQ] Primera página de cada fuente: [Belo](https://itunes.apple.com/ar/rss/customerreviews/page=1/id=1575614708/sortby=mostrecent/json) y [ARQ](https://itunes.apple.com/ar/rss/customerreviews/page=1/id=1567954123/sortby=mostrecent/json).

**Quejas repetidas en las reseñas:** cuenta bloqueada en viaje (unas 8), reintegros no acreditados (3), pagos fallidos y falta de soporte. El límite es fuerte: 47 de las 50 son de Belo. Las cifras salen de una lectura manual.

**Conclusión:** los usuarios citan simplicidad y problemas de soporte más que tasas. Es un indicio, no una prueba.

### 9.2 Segmentos

Todos son hipótesis. Ninguno se validó con usuarios.

| Segmento | Necesidad supuesta | Evidencia |
|---|---|---|
| **A. Turista ocasional** | Pagar sin problemas y saber si conviene Pix o tarjeta | Media |
| **B. Viajero frecuente** | Historial y alertas | Baja |
| **C. Primera vez, poco técnico** | Guía desde cero y seguridad | Media-baja |
| **D. Comerciante argentino** | Cobrar a brasileños; ver [Apéndice C](#apéndice-c-casos-fuera-del-foco-de-esta-investigación) | Baja |
| **E. Residente en Brasil** | Operatoria continua | Nula |

**Dato que más falta:** cuántos viajeros tienen dólares en una cuenta. Hay indicios de que son muchos:

- El BCRA estima que cerca del 70% del gasto en viajes y tarjetas se paga con moneda extranjera propia. [V] ([BCRA, octubre de 2026](https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/informes/Informe-mercado-cambios-balance-cambiario-2026-10.pdf))
- El dato cubre todos los destinos, no solo Brasil.
- Mide gasto, no personas. No indica cuántos viajeros tienen dólares.

### 9.3 Canales

Orden tentativo según la evidencia hallada. Es una hipótesis:

1. **Boca a boca.** El 66% conoció Pix por contactos personales (ver [9.1](#91-evidencia-disponible)). [I] No se midió el papel de WhatsApp.
2. **Creadores de viajes.** El director de Belo les atribuye crecimiento. [I] ([Bloomberg Línea, 16/3/2025](https://www.bloomberglinea.com/latinoamerica/argentina/pix-es-cada-vez-mas-popular-entre-argentinos-la-startup-ya-procesa-mas-de-us150-millones/))
3. **Buscadores.** El tráfico de ComparaPix prueba que hay demanda. Falta el volumen por palabra clave.
4. **Asistentes de IA.** Dos comparadores ya apuntan a este canal.
5. **Anuncios pagos.** Una visita valdría unos USD 0,14 en el caso base. [E] No hay dato de costo por clic.

---

## 10. Tamaño de mercado y monetización

**Todas las cifras de esta sección son estimaciones propias [E].** Los supuestos marcados con * no tienen fuente. El gasto por viaje de 10.1 también es un supuesto. Con datos de INDEC resultan USD 906 y 994, solo para viajes por dos aeropuertos (ver [8.2](#82-gasto-por-viaje)).

### 10.1 Gasto anual con Pix

Fórmula: `llegadas × adopción × parte del gasto pagada con Pix × gasto por viaje`.

| Caso | Llegadas | Adopción | Parte del gasto* | Gasto por viaje | Total |
|---|---|---|---|---|---|
| Bajo | 2,60 M | 33% | 50% | USD 700 | **USD 300 M** |
| Base | 2,88 M | 55% | 55% | USD 850 | **USD 740 M** |
| Alto | 3,20 M | 70%* | 75% | USD 1.000 | **USD 1.680 M** |

La versión anterior estimaba USD 1.200 a 2.160 millones. Suponía que cada usuario pagaba el 100% del viaje con Pix.

- **Adopción.** El caso bajo usa el dato de Embratur (33%). El caso base (55%) se acerca al de kamiPay, una fuente interesada. Con 33%, el caso base baja a USD 444 M.
- **Conflicto sin resolver.** Infobae publicó unos USD 2.000 millones por temporada (ver 8.3). Supera nuestro caso alto anual y no publica su método.
- **Uso correcto.** Tomar el caso base solo como orden de magnitud.

### 10.2 Ingresos posibles por afiliados

La versión anterior suponía una comisión de 1% sobre el volumen. No se halló ninguna billetera que la pague por Pix. La base correcta es un pago fijo por cuenta activada.

**Mercado total (TAM).** `personas × adopción × cuentas nuevas × pago por cuenta`

| Caso | Llegadas ÷ viajes por persona* | Adopción | Cuentas nuevas* | Pago* | Total anual |
|---|---|---|---|---|---|
| Bajo | 2,60 M ÷ 1,3 | 33% | 15% | USD 2 | USD 0,2 M |
| Base | 2,88 M ÷ 1,2 | 55% | 25% | USD 4 | USD 1,3 M |
| Alto | 3,20 M ÷ 1,1 | 70% | 35% | USD 8 | USD 5,7 M |

**Mercado alcanzable con el tráfico del líder (SAM).** `visitantes × clic × activación × pago`

| Caso | Visitantes por año | Clic* | Activación* | Pago* | Total anual |
|---|---|---|---|---|---|
| Bajo | 734.000 | 40% | 3% | USD 2 | USD 18.000 |
| Base | 734.000 | 60% | 6% | USD 4 | USD 106.000 |
| Alto | 1.200.000* | 65% | 10% | USD 8 | USD 624.000 |

- 734.000 es la suma mensual de ComparaPix entre diciembre de 2025 y noviembre de 2026. Cuenta más de una vez a quien vuelve.
- ComparaPix registra 0,64 clics por visitante en 30 días. Una persona puede hacer varios clics. El caso base (60%) queda cerca de ese dato y el caso alto (65%) lo supera.
- Un comparador que incluya tarjetas y bancos no cobraría por esos clics. Si la mitad de los clics no paga, el caso base del año 1 baja a USD 10.800.

**Año 1 (SOM).** Misma fórmula y mismas tasas que el SAM:

| Caso | Visitantes por año* | Afiliados de billeteras |
|---|---|---|
| Bajo | 60.000 | **USD 1.400** |
| Base | 150.000 | **USD 21.600** |
| Alto | 350.000 | **USD 182.000** |

No se suman ingresos por viajes: falta la tasa de conversión. Sí hay una tarifa pública para Saily, un vendedor de eSIM (chip digital). La red de afiliados Travelpayouts informa 15% de cada compra, con atribución de 30 días. [I] ([Travelpayouts, 24/12/2026](https://www.travelpayouts.com/en/offers/saily-partner-program/)) Tampoco se suma la suscripción: su viabilidad es baja (ver 10.4).

La versión anterior proyectaba USD 50.000 a 150.000 en el año 1. La proyección del año 2 se elimina hasta tener datos reales.

**El caso base no financia un equipo.** La tasa de activación es el supuesto más sensible y nadie la publica.

### 10.3 Programas de referidos publicados

| Billetera | Pago | Condiciones |
|---|---|---|
| [Cocos](https://intercom.help/cocoscapital/es/articles/16074757-como-funciona-el-programa-de-referidos-de-cocos) | ARS 10.000 (~USD 6) | Máximo 20 referidos |
| [Mercado Pago](https://www.iproup.com/economia-digital/63517-mercado-pago-sistema-de-referidos-como-ganar-1-millon-de-pesos-en-2026) | ARS 10.000 | Máximo 100, enero de 2026 |
| [Lemon](https://help.lemon.me/es/articles/11420040-en-que-consiste-el-programa-de-referidos) | USD 3 | Exigía que el invitado comprara USD 6 en acciones; vencido el 19/10/2026 |
| [Ripio](https://terms.ripio.com/ar/ripio-promocion-referidos) | 0,50% de compras y ventas por 6 meses | Tope de USD 500; plazo general vencido el 31/1/2026 |

Son programas entre usuarios. Un comparador necesita un contrato comercial. No se halló ninguna tarifa pública para ese caso.

**Tensión con la restricción de la [sección 12](#12-ventaja-defendible-factibilidad-y-preguntas-abiertas).** Los ingresos de 10.2 suponen contratos con billeteras. El proyecto no depende de otras personas. Sin esos contratos, los montos de 10.2 quedan sin respaldo.

### 10.4 Modelos

| Modelo | Viabilidad inicial | Motivo |
|---|---|---|
| Afiliados de billeteras | Media | Los competidores ya lo usan. Exige contratos y reglas de la CNV para proveedores cripto. |
| Afiliados de viaje (vuelos, seguro, eSIM) | Media | ComparaPix ya lo usa: 2.294 clics en 30 días. |
| Publicidad | Baja | Requiere tráfico alto |
| Suscripción | Baja | El líder es gratuito. La mediana de conversión a pago a 35 días es 1,5% en apps de desarrolladores de América Latina ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps)) |
| Venta de datos | Baja | Los términos de CriptoYa prohíben redistribuir datos como producto |

**Conflicto de interés.** La opción más barata suele ser la tarjeta del usuario o su banco. Esas opciones no pagan comisión. Un ranking ligado a acuerdos comerciales pierde credibilidad y roza las reglas de publicidad (ver 5.4).

---

## 11. Riesgos

Sin probabilidades numéricas: no hay método que las respalde.

| Riesgo | Estado | Impacto | Qué implica |
|---|---|---|---|
| La brecha entre CCL y oficial cambia el orden | Ocurre hoy | Alto | Un orden fijo queda desactualizado |
| El líder suma funciones y cierra brechas | Antecedente: publicó seis guías el 22/12/2026 | Alto | Una función sola no protege |
| Brasil restringe el riel cripto | Ocurrió el 1/10/2026; efecto desconocido | Alto | Una billetera puede cambiar o cortar el servicio |
| Dependencia de una sola API utilizable para tasas de Pix (CriptoYa) | Ocurre hoy | Alto | Una falla de esa API corta la lectura automática de tasas |
| Consejo equivocado por tasa vieja | Probado: hay cotizaciones de 8 meses | Alto | Un dato sin fecha puede dañar al usuario |
| Reclamo por la marca "Pix" | Riesgo identificado | Alto | El nombre actual está en riesgo |
| Caen los viajes a Brasil | Ocurrió en 2026 | Medio | El ingreso baja con los viajes |
| ARCA modifica el 30% | Sin señal hallada | Medio | Cambia el orden de costos |
| BCRA o ARCA limitan a las billeteras | Antecedente con bancos en 2025 | Alto | El peso de cada opción puede cambiar |
| Ingresos por afiliados insuficientes | Caso base bajo | Alto | El caso base no financia un equipo |

---

## 12. Ventaja defendible, factibilidad y preguntas abiertas

Esta sección reúne evidencia para decidir más adelante. No define producto, diseño ni alcance.

**Restricción del dueño (24/12/2026):** el proyecto no depende de otras personas. Eso descarta entrevistas, comprobantes de terceros y acuerdos negociados como fuentes de datos.

### 12.1 Dónde podría haber una ventaja defendible

**Hoy no hay una ventaja probada.** Las tasas salen de fuentes compartidas, el contenido se copia y ComparaPix.ar ya tiene audiencia. Esta tabla evalúa siete candidatos. [E: análisis propio]

| Candidato | Qué hacen los rivales | Dificultad de copia | Obstáculo principal |
|---|---|---|---|
| Reglas de pago por proveedor, con fuente y cambios fechados | Versiones parciales; no se halló una con cambios fechados | Media: el historial lleva meses | Solo 65% de los datos está en páginas oficiales; ver [12.2](#122-factibilidad-de-reunir-las-reglas-de-pago) |
| Problemas y reclamos por billetera | No se halló una guía por billetera | Media | No se probó si las reseñas públicas alcanzan |
| Costo real pagado, no cotizado | No se buscó de forma específica | Alta | Requiere comprobantes de otras personas; choca con la restricción |
| Neutralidad sin ingresos de billeteras | Los seis comparadores tienen referidos o patrocinios, o no se revisaron | Media: el rival resignaría ingresos | Reduce el ingreso propio |
| Cálculo según los fondos del usuario | Calculadoras parciales | Baja | Se copia en poco tiempo |
| Historial de tasas de más de 30 días | No se halló | Baja | Los términos de CriptoYa limitan la redistribución |
| Guías y contenido | Al menos cuatro sitios las publican | Baja | No diferencia |

**Lectura:** las reglas fechadas y los reclamos por billetera son los candidatos menos cubiertos y compatibles con la restricción. Ninguno tiene demanda probada.

**Evidencia sobre los rivales:**

- [PixCompare](https://pixcompare.ar/billetera/prex) tiene campos de comisión, límite y fondeo. Para Prex muestra ARS 300.000 por día. [Prex](https://www.prexcard.com.ar/centro-de-ayuda/pix-brasil/pago-pix/cuales-son-los-limites-para-pagar-con-pix-desde-pix-brasil) publica USD 2.000 por día. [V]
- [Noma Viajes](https://nomaviajes.com/blog-y-noticias/tarjetas-viajar-comparacion) compara cuatro tarjetas, con fecha de revisión. [V]
- ComparaPix muestra si hay comisión, sin el monto. Sus páginas por proveedor bloquearon la consulta y no se leyeron. [S]

### 12.2 Factibilidad de reunir las reglas de pago

Prueba del 24/12/2026: 10 campos en 10 proveedores, 100 datos en total.

**Resultado: factible en parte.** 65 de 100 datos están en páginas oficiales. 57 de 100 también se leen con una consulta automática simple. [E: conteo propio]

- El primer conteo daba 71 y 62. Incluía seis páginas sobre la tasa sin un valor vigente; cinco remiten a la app.
- La segunda revisión no pudo abrir Santander. Sin sus datos, el resultado baja a 59 y 51.
- Una prueba posterior sí leyó Prex, que aquí figura sin lectura automática. El conteo de 57 no la incluye.

| Proveedor | Datos oficiales, de 10 | Lectura automática |
|---|---|---|
| [Cuenta DNI](https://www.bancoprovincia.com.ar/cuentadni/contenidos/cdniIndividuosFaq) | 9 | Sí |
| [ARQ](https://www.arqfinance.com/es-AR/help/articles/paying-with-pix-from-an-account-outside-brazil) | 9 | Sí |
| [Lemon](https://legals.lemon.me/terminos-y-condiciones-pagos-con-pix/) | 9 | Sí, salvo su centro de ayuda |
| [Galicia](https://www.galicia.ar/personas/app-galicia/pagos/pix) | 7 | Sí, por un formato sin documentar |
| [Cocos](https://intercom.help/cocoscapital/es/articles/17711149-como-pago-con-pix-en-brasil-desde-cocos) | 7 | Sí en su centro de ayuda; revisar antes su robots.txt |
| [Macro](https://www.macro.com.ar/operacionessimples/modo) | 6 | Sí |
| [Prex](https://www.prexcard.com.ar/pix-brasil) | 8 | Depende del cliente: bloqueó una prueba y respondió a otra |
| [Santander](https://ayuda.santander.com.ar/9J3M7PSZJG-1/article/SMFJQ8IL8N-como-pagar-con-qr-pix-brasil-desde-tu-cuenta-dolares/) | 6 | Intermitente: respondió y bloqueó el mismo día |
| [Banco Nación](https://www.bna.com.ar/Personas/TarjetasDeCredito/PreguntasFrecuentes) | 4 | Sí, pero sin datos propios de Pix |
| Mercado Pago | 0 | No: bloquea la consulta |

**Qué datos se consiguen:**

- **Buenos:** devoluciones y dólares externos (9 de 10); disponibilidad, moneda y requisitos (8 de 10).
- **Parciales:** pago del resumen en dólares (7), comisión de Pix (6), límite de Pix (5) y comisión de la tarjeta de débito (5).
- **Faltante:** ninguno de los 10 proveedores publica una tasa de Pix vigente. Hay dos fuentes públicas: la API de CriptoYa y la página web de ComparaPix. La API de ComparaPix no sirve; ver [3.3](#33-fuentes-de-datos-disponibles).

**Contradicciones halladas en fuentes oficiales:**

- Banco Nación mantiene dos tarifarios en línea. El de 2017 dice USD 3,60 + IVA; el vigente dice USD 12 + IVA.
- Lemon publica dos límites distintos: R$50.000 y R$100.000.
- MODO publica ARS 2.500.000 "por día" en su ayuda y "por pago" en su blog.

Una lectura automática sin control humano repetiría estos errores.

**Límites de uso de las fuentes:**

- [Visa](https://www.visa.com/en-us/legal) prohíbe el uso público de su contenido sin permiso. [V]
- Mastercard bloquea la consulta automática. [V]
- El comparador de comisiones del BCRA solo permite uso sin fines de lucro, según sus [notas](https://www.bcra.gob.ar/wp-json/bcra/v1/comisiones-cargos-textos). [V]
- Falta revisar los términos sobre acceso automático de cada proveedor. [S]

### 12.3 Preguntas abiertas

| Pregunta | Qué se sabe | Qué evidencia falta |
|---|---|---|
| ¿Los viajeros dudan entre Pix y tarjeta? | La prensa trata el tema | Datos de búsqueda o de uso |
| ¿Cuántos viajeros tienen dólares en cuenta? | 70% del gasto se paga con moneda propia; mide gasto, no personas | Proporción de personas |
| ¿Cada cuánto cambian las reglas? | Galicia, Lemon y Banco Nación muestran versiones distintas en el tiempo | Frecuencia medida |
| ¿Cuánto cuesta mantener los datos? | 57 de 100 se leen con una consulta automática; los cambios requieren control humano | Horas reales |
| ¿Un sitio nuevo consigue tráfico? | ComparaPix muestra demanda en un solo sitio | Tráfico propio. El caso base de 10.2 equivale a unos 6.400 visitantes por mes entre julio y septiembre. Fórmula: 150.000 × 20 ÷ 466. El 466 es la suma de los 12 índices mensuales de ComparaPix en 8.4. [E] |
| ¿Cuánto cobra de verdad cada tarjeta? | Visa: 0,3-0,4% más cara que PTAX en 4 días | Mastercard y cargos de cada banco |
| ¿Pagan los afiliados de viaje? | ComparaPix registra clics; Saily paga 15% por compra, según Travelpayouts (ver [10.2](#102-ingresos-posibles-por-afiliados)) | Tasa de conversión y tarifas de vuelos y seguros |

**Límite de estas fuentes.** El tráfico y el uso muestran conducta, no motivos.

### 12.4 Preguntas legales

Son lecturas del texto legal, no una opinión profesional. Las normas y su seguimiento están en [13.4](#134-normas).

| Pregunta | Respuesta según el texto | Qué sigue abierto |
|---|---|---|
| ¿El 30% alcanza a Pix en pesos? | Solo si el pago accede al MULC. La norma exige pago en pesos y acceso a ese mercado. (RG 5617, art. 1) | No se halló un dictamen de ARCA. Fiwind informa que convierte a USDT, en una página anterior a octubre de 2026 (ver [2.4](#24-cadenas-de-conversión)). No se halló otra billetera que explique su riel. |
| ¿Y a Pix en dólares o cripto? | No: la percepción cubre solo lo abonado en pesos. (RG 5617, art. 1) | Ningún texto oficial nombra saldos cripto |
| ¿Las reglas de la CNV alcanzan a un comparador? | A los referidos pagos hacia proveedores cripto, sí. Comparar sin derivar clientes no encaja en el texto. (Normas CNV, Título XIV, arts. 33 a 35) | Un enlace gratuito es dudoso |
| ¿Quién responde por una tasa incorrecta? | La publicidad inexacta que pueda inducir a error sobre el precio tiene sanciones. La ley de consumo alcanza al proveedor profesional, aun si el servicio es gratis. (Decreto 274/2019, arts. 11 y 57; Ley 24.240, arts. 1, 2 y 4) | Si un comparador es «proveedor» o hace «publicidad». Los afiliados pagos acercan el caso a ambas figuras. No se hallaron fallos. |
| ¿Se puede usar "Pix" en la marca? | Es riesgoso en ambos países (ver [5.4](#54-reglas-que-alcanzarían-a-un-comparador-de-pagos)) | El uso descriptivo en Argentina |
| ¿La Resolución 561 alcanza a las billeteras argentinas? | No en forma directa. Obliga al prestador en Brasil y prohíbe cripto en ese tramo. (Resolución 277, arts. 49 a 50-B) | El rol legal de kamiPay en Brasil |
| ¿Un pagador desde el exterior puede usar el MED? | No de forma directa: el reclamo sale de una cuenta en una institución de Pix. (Reglamento anexo a la Resolución 1, arts. 3, incisos VI y XXI, y 41-C) | Si la institución brasileña debe reclamar por él |

### 12.5 Hechos principales

1. El costo depende de la combinación de moneda de fondeo y billetera. Ninguna alcanza por sí sola.
2. El orden cambia con el mercado. Un ganador fijo queda desactualizado.
3. Los bancos, la tarjeta en dólares y el efectivo son parte de la comparación.
4. Los límites diarios pueden impedir un pago.
5. El MED tiene un plazo de 80 días y no cubre errores del usuario.
6. ComparaPix.ar es el líder y ofrece historial, guías y calculadora gratis.
7. El tráfico de ComparaPix sube desde octubre. Es un solo sitio.

---

## 13. Registro de fuentes para actualización automática

Esta sección indica dónde se consulta cada dato y cómo detectar un cambio. Cada fila da un identificador, el dato, la fuente enlazada, el último valor o estado y la señal de cambio.

**Fecha de consulta: 24/12/2026.** Las filas bloqueadas o intermitentes lo indican. "Lectura simple" indica si una consulta sin navegador devuelve el dato.

### 13.1 Reglas de lectura

1. **Un código 200 no prueba éxito.** ICBC, Mercado Pago, ARCA y la API de ComparaPix devolvieron 200 sin el dato. Exigir el texto y la fecha esperados.
2. **Si falta el dato, fallar.** Conservar la fecha anterior y no presentar un valor viejo como verificado.
3. **Un cambio legal requiere lectura humana.** Las listas de modificaciones mezclan reformas con normas complementarias.
4. **Partir de la página índice.** Los PDF viejos siguen en línea y los nuevos cambian de dirección.
5. **Respetar bloqueos y pausas.** argentina.gob.ar pide 10 segundos entre consultas.

**El acceso depende del cliente.** Prex y la ayuda de Lemon rechazaron una herramienta y respondieron a otra. Santander alternó entre 200 y 403 el mismo día. Las pruebas salieron de una sola red.

### 13.2 Tasas

Frecuencia sugerida: diaria. Las tasas de Pix cambian dentro del día. El 24/12/2026, Cocos subió 1% en CriptoYa en unos 50 minutos y perdió el primer puesto. Una lectura diaria de `pix-billeteras` no alcanza para ordenar billeteras.

| ID | Dato | Fuente | Valor y fecha | Señal de cambio | Lectura simple | Respaldo |
|---|---|---|---|---|---|---|
| `ptax` | Real por dólar, PTAX venta | [BCB, API PTAX](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoDolarPeriodo(dataInicial=@a,dataFinalCotacao=@b)?@a='12-14-2026'&@b='12-24-2026'&$format=json&$orderby=dataHoraCotacao%20desc&$top=1) | 5,6568 (23/12) | `dataHoraCotacao` | Sí | `ptax-sgs` |
| `ptax-sgs` | El mismo dato | [BCB, serie 1](https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados/ultimos/3?formato=json) | 5,6568 (23/12) | `data` | Sí | [BCE, tasas de referencia](https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml), como control |
| `usd-minorista` | Dólar oficial y billete de real | [Banco Nación, tabla Billetes](https://www.bna.com.ar/Personas) | 1.655 venta; real: 30.000 cada 100 unidades, es decir, 300 (23/12) | Fecha y hora de la tabla; fallar si falta la nota "cada 100 unidades" | Sí; no confundir con la tabla Divisas | DolarAPI para el dólar; ninguno para el real |
| `usd-promedio` | Control del dólar minorista | [BCRA, variable 4](https://api.bcra.gob.ar/estadisticas/v4.0/Monetarias?limit=20) | 1.656,60 (23/12) | `ultFechaInformada` | Sí | `usd-mayorista`, solo como referencia |
| `usd-mayorista` | Dólar mayorista; no usar para tarjeta | [BCRA, cotizaciones](https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones) | 1.629 (23/12) | `results.fecha` | Sí | BCRA, variable 5 |
| `mep-ccl` | MEP y CCL | [DolarAPI](https://dolarapi.com/v1/dolares) | Venta: 1.663,1 y 1.751,3 (23/12) | Fecha de [ArgentinaDatos](https://api.argentinadatos.com/v1/cotizaciones/dolares/bolsa) | Sí | [Ámbito](https://mercados.ambito.com/dolarrava/mep/variacion), como control |
| `mep-ccl-byma` | MEP y CCL, fuente primaria | [BYMA](https://byma.com.ar) | 1.660,85 y 1.756,53 (23/12) | "Datos al" | Sí, pero sus términos lo prohíben | Control manual |
| `pix-billeteras` | Tasa de Pix por billetera | [CriptoYa, API Pix](https://criptoya.com/api/pix) | 22 proveedores (24/12). En pesos, leer `ask` de `BRL-ARS`; en dólares, `bid` de `USD-BRL`; en cripto, `bid` de `USDT-BRL` o `USDC-BRL` | `time` de cada proveedor | Sí | **Ninguno independiente** |
| `pix-bancos` | Tasa de Pix de bancos y Binance | [ComparaPix, página](https://comparapix.ar/) | Bancos: 0,1851 USD por real (Macro: 0,1852); Binance: 0,1773 (24/12) | Cambio del valor. `updatedAt` solo indica la hora de refresco | Sí, en el HTML; solo control manual. Su API devuelve un relleno | Ninguno hallado |
| `usd-cripto` | Dólar cripto | [CriptoYa, API dólar](https://criptoya.com/api/dolar) | USDT 1.750,0 venta (24/12) | `timestamp` | Sí | DolarAPI, `cripto` |
| `tarjeta-30` | Dólar tarjeta | Cálculo: `usd-minorista` × 1,30. La norma usa el cierre del último día hábil previo al resumen, liquidación o factura | 2.151,5 (23/12) | Cambio en `usd-minorista` o en `ar-rg5617` | Sí | DolarAPI, `tarjeta` |
| `visa` | Tasa de Visa | [Calculadora de Visa](https://www.visa.com/en-us/personal/travel/exchange-rate-calculator) | 5,6390 (23/12) | `lastUpdatedVisaRate` en la respuesta JSON | No en la página: el dato llega por una dirección JSON sin documentar. Solo control manual, por sus términos | PTAX menos un margen visible, en reales por dólar |
| `mastercard` | Tasa de Mastercard | [Conversor de Mastercard](https://www.mastercard.com/us/en/personal/get-support/currency-exchange-rate-converter.html) | No obtenida | Ninguna | No: 403 | PTAX menos un margen visible, en reales por dólar |

**Cuidados:**

- **PTAX:** consultar los últimos 10 días y tomar el más reciente. Reemplazar las fechas del enlace en cada consulta: son fijas. La consulta de un domingo devuelve una lista vacía.
- **DolarAPI:** su `fechaActualizacion` puede ser la hora de refresco, no la del precio. Comparar con ArgentinaDatos: [MEP](https://api.argentinadatos.com/v1/cotizaciones/dolares/bolsa) y [CCL](https://api.argentinadatos.com/v1/cotizaciones/dolares/contadoconliqui).
- **ArgentinaDatos:** repite el precio del viernes con fecha de sábado y domingo. Tomar solo días hábiles.
- **CriptoYa:** rechazar valores viejos o que no sean números. Plus tenía 267 días y Astropay 73.
- **Pix no tiene un respaldo independiente hallado.** [PixCompare](https://pixcompare.ar/metodologia) toma todas sus tasas de CriptoYa. [comparapix.com.ar](https://comparapix.com.ar/datos) toma casi todas.
- **MEP y CCL varían según la fuente.** Elegir una sola por valor.
- **Mastercard no ofrece una vía abierta.** Su [API oficial](https://developer.mastercard.com/currency-conversion-calculator/documentation/llms-full.txt) exige registro como emisor.

**Condiciones de uso:**

| Fuente | Qué permite |
|---|---|
| [DolarAPI](https://dolarapi.com/docs/uso.html) y [ArgentinaDatos](https://argentinadatos.com/docs/uso.html) | Copia local y publicación con cita. No nombran el uso comercial. Comparten responsable. |
| [CriptoYa](https://criptoya.com/terminos-y-condiciones) | Uso comercial con cita y enlace. Prohíbe redistribuir como producto de datos. |
| [BCB, PTAX](https://dadosabertos.bcb.gov.br/dataset/taxas-de-cambio-todos-os-boletins-diarios) | Licencia abierta ODbL |
| [BCRA](https://www.bcra.gob.ar/aviso-legal/) | Uso informativo con cita. El uso comercial requiere autorización. Falta leer el aviso propio de cada API. |
| [Banco Nación](https://www.bna.com.ar/Home/TerminosYCondiciones) | Uso personal. Reproducir requiere autorización. |
| [BYMA](https://www.byma.com.ar/productos/productos-de-datos/market-data) | Prohíbe reproducir sin autorización |
| [Visa](https://www.visa.com/en-us/legal) | Uso personal y no comercial |
| Ámbito | No se halló un permiso de reuso. Solo control manual. |
| ComparaPix | No se halló una página de términos. Su [robots.txt](https://comparapix.ar/robots.txt) admite buscadores y respuestas de IA, y rechaza el entrenamiento de modelos. |
| BCB, serie 1, y BCE | Términos sin revisar |

### 13.3 Reglas de los proveedores

Frecuencia sugerida: semanal. Una consulta por vez en cada sitio.

**Condiciones de uso conocidas:**

- [MODO](https://www.modo.com.ar/terminos-y-condiciones) prohíbe el uso comercial no autorizado de su sitio y la reproducción sin permiso (11/3/2026).
- Banco Nación limita la reproducción de su contenido; ver [13.2](#132-tasas).
- Global66 bloquea en su [robots.txt](https://www.global66.com/robots.txt) a varios lectores de IA, como ClaudeBot y GPTBot.

**Redes y bancos:**

| ID | Dato | Fuente | Valor | Vigencia | Señal de cambio | Lectura simple |
|---|---|---|---|---|---|---|
| `modo-terminos` | Moneda, comisión y devolución | [MODO, términos de Pix](https://www.modo.com.ar/terminos-y-condiciones-pix) | Exige cuenta en dólares. Admite pagar desde pesos si el banco lo permite, con compra previa de dólares. Pago irrevocable | 16/7/2026 | "Última actualización" | Parcial: cláusulas en un archivo aparte |
| `modo-limite` | Límite general | [MODO, ayuda](https://www.modo.com.ar/ayuda/preguntas-frecuentes/Cu%C3%A1l-es-el-l%C3%ADmite-para-pagar-con-MODO-en-Brasil) | ARS 2.500.000 por día; ARS 7.500.000 en los primeros 3 días para usuarios previos | Sin fecha | Texto de la respuesta | Sí |
| `modo-bancos` | Bancos habilitados | [MODO, ayuda](https://www.modo.com.ar/ayuda/preguntas-frecuentes/Con-qu%C3%A9-bancos-puedo-pagar-en-Brasil) | 10 bancos y BUEPP | Sin fecha | Lista de nombres | Sí |
| `galicia-pix` | Moneda, costo y requisitos | [Galicia, Pix](https://www.galicia.ar/personas/app-galicia/pagos/pix) ([formato legible](https://www.galicia.ar/personas/app-galicia/pagos/pix.model.json)) | Pesos o dólares; exige caja en dólares; "Sin costos extra" | 16/1/2026 | `lastModifiedDate` | Sí |
| `galicia-tarifas` | Cajero en el exterior | [Galicia, índice](https://www.galicia.ar/personas/comisiones/comisiones-minorista.model.json), que enlaza el [PDF vigente](https://www.galicia.ar/content/dam/galicia/emails/personas/comisiones-minoristas/Precios_comisiones_individuos_Noviembre2026_111226.pdf) | ARS 7.600 + 0,5% del monto extraído (en el PDF) | 1/11/2026 | Nombre del PDF en el índice y "vigentes desde" | Sí: leer primero el índice y después el PDF |
| `santander-pix` | Moneda y requisitos | [Santander, ayuda](https://ayuda.santander.com.ar/9J3M7PSZJG-1/article/SMFJQ8IL8N-como-pagar-con-qr-pix-brasil-desde-tu-cuenta-dolares/) | Solo cuenta en dólares | Sin fecha | Texto del artículo | Intermitente |
| `nacion-tarifas` | Débito en el exterior | [Banco Nación, tarifario](https://www.bna.com.ar/Downloads/ComisionesYCargosConsumo.pdf), desde su [página índice](https://www.bna.com.ar/Home/InformacionAlUsuarioFinanciero) | USD 12 + IVA por transacción monetaria; USD 4 + IVA por no monetaria. No aclara si alcanza a compras | PDF del 5/11/2026 | Fecha del PDF | Sí |
| `macro-pix` | Moneda y requisitos | [Macro, MODO](https://www.macro.com.ar/operacionessimples/modo) | Cuenta en dólares | Sin fecha | Texto de la sección | Sí |
| `cuentadni-ayuda` | Límite y devolución | [Cuenta DNI, preguntas](https://www.bancoprovincia.com.ar/cuentadni/contenidos/cdniIndividuosFaq) | Límite compartido con transferencias; monto en la app | Sin fecha | Texto de la sección | Sí |
| `cuentadni-terminos` | Moneda y comisión | [Banco Provincia, términos](https://www.bancoprovincia.com.ar/CDN/Get/tyc_pagos_internacionales) | Caja en dólares; sin comisión | 18/11/2026 | Fecha al pie | Sí |
| `santafe-pix` | Límite, costo y términos | [Banco Santa Fe, Pix](https://www.bancosantafe.com.ar/personas/beneficios/modo-pix) | ARS 2.500.000; sin costo adicional | Términos: 27/10/2026 | Enlace al PDF | Sí |
| `patagonia-pix` | Moneda, tasa y devolución | [Patagonia, términos](https://www.bancopatagonia.com.ar/personas/pix-tyc.php) | Cuenta en dólares; tasa del banco del usuario | Sin fecha | Texto | Sí |
| `ciudad-pix` | Moneda, Ciudad y BUEPP | [Banco Ciudad, Pix](https://bancociudad.com.ar/institucional/micrositio/Pix) | Cuenta en dólares | 9/6/2026 | `fechaModificacion` | Sí |
| `supervielle-pix` | Moneda | [Supervielle, MODO](https://www.supervielle.com.ar/personas/servicios-digitales/pagos/modo) | Cuenta en dólares | Sin fecha | Texto | Sí |
| `hipotecario-pix` | Moneda | [Hipotecario, MODO](https://www.hipotecario.com.ar/modo/) | Cuenta en dólares | 17/9/2026 | `dateModified` | Sí |
| `sanjuan-pix` | Moneda | [Banco San Juan, Pix](https://www.bancosanjuan.com/personas/beneficios/modo-pix) | Caja de ahorro en dólares; no figura en la lista de MODO | Sin fecha | Texto | Sí |
| `icbc-pix` | Moneda | [ICBC, MODO](https://www.icbc.com.ar/personas/productos-servicios/canales-servicio/modo) | Cuenta en dólares | Sin fecha | Texto | Intermitente |
| `bcra-cajeros` | Cajero en el exterior, 54 entidades | [BCRA, comparador](https://www.bcra.gob.ar/api/endpoints/comisiones-cargos.php?category=1) | Nación: USD 14,52 | 30/11/2026 | `fc_informacion` | Sí; solo uso sin fines de lucro |

Credicoop figura solo en la lista de MODO. Banco Santa Fe y Banco San Juan faltan en esa lista, pero publican páginas propias (`santafe-pix` y `sanjuan-pix`).

**Dólares propios y pago de la tarjeta:**

| ID | Dato | Fuente | Valor | Vigencia | Señal de cambio | Lectura simple |
|---|---|---|---|---|---|---|
| `nacion-tarjeta-usd` | Pago del resumen en dólares | [Banco Nación, preguntas](https://www.bna.com.ar/Personas/TarjetasDeCredito/PreguntasFrecuentes) | "Stop debit" desde 7 días antes del vencimiento. Para pagar en dólares, hasta las 14:00 de ese día. Otra respuesta de la misma página dice 18:00 | Sin fecha | Texto | Sí |
| `cocos-dolares` | Ingreso de dólares | [Cocos, ayuda](https://intercom.help/cocoscapital/es/articles/17712884-como-ingreso-dinero-a-mi-cuenta-cocos) | Solo desde una cuenta propia con el mismo CUIT | 22/10/2026 | Fecha visible | Sí; robots.txt ambiguo |
| `arq-dolares` | Ingreso y conversión de dólares | [ARQ, ayuda](https://www.arqfinance.com/es-AR/help/articles/top-up-my-account-with-us-dollars-from-an-argentine-bank-usd) | Solo desde una cuenta propia; la conversión difiere de 1 a 1. Habilitación gradual | 10/12/2026 | "Actualizado el" | Sí |
| `lemon-dolares` | Ingreso de dólares | [Lemon, términos](https://legals.lemon.me/terminos-y-condiciones-de-ingresos-y-retiros-de-usd-via-cryptodolar-argentina/) | Solo desde una cuenta argentina propia; acredita dólares digitales o USD | 30/10/2026 | `article:modified_time` | Sí |
| `prex-dolares` | Ingreso de dólares | [Prex, ayuda](https://www.prexcard.com.ar/centro-de-ayuda/ingresos-y-retiros/ingresar-dinero/ingresa-dinero-a-tu-prex/como-puedo-ingresar-dinero-a-mi-prex) | Desde una cuenta argentina propia en dólares | Sin fecha | Texto | Depende del cliente |

**Billeteras:**

| ID | Dato | Fuente | Valor | Vigencia | Señal de cambio | Lectura simple |
|---|---|---|---|---|---|---|
| `cocos-pix` | Moneda y comisión | [Cocos, ayuda](https://intercom.help/cocoscapital/es/articles/17711149-como-pago-con-pix-en-brasil-desde-cocos) | Pesos o dólares; sin comisión | 22/10/2026 | Fecha visible | Sí; robots.txt ambiguo |
| `cocos-limite` | Límite | [Cocos, ayuda](https://intercom.help/cocoscapital/es/articles/13860838-cual-es-el-limite-diario-para-pagar-con-qr-o-pix) | USD 100 o USD 1.500 en 24 h | 22/10/2026 | Fecha visible | Sí; robots.txt ambiguo |
| `arq-pix` | Límite, comisión y devolución | [ARQ, ayuda](https://www.arqfinance.com/es-AR/help/articles/paying-with-pix-from-an-account-outside-brazil) | R$5.000 de día y R$1.000 de noche, ampliables a R$10.000; USD 20.000 por mes; 0,3% incluido en la tasa | 15/12/2026 | "Actualizado el" | Sí |
| `lemon-terminos` | Comisión y devolución | [Lemon, términos](https://legals.lemon.me/terminos-y-condiciones-pagos-con-pix/) | Comisión variable, visible antes de confirmar | 21/5/2026 | `article:modified_time` | Sí |
| `lemon-limite` | Límite | [Lemon, ayuda](https://help.lemon.me/es/articles/10317293-cuales-son-los-limites); respaldo: [wiki](https://wiki.lemon.me/es-ar/novedades/como-pagar-pix) | R$5 mínimo; R$50.000 por operación | Ayuda: 26/6/2026; wiki: 2/2/2026 | Fecha del artículo; `dateModified` en la wiki | Intermitente en ambas: cada una rechazó alguna prueba |
| `prex-limite` | Límite | [Prex, ayuda](https://www.prexcard.com.ar/centro-de-ayuda/pix-brasil/pago-pix/cuales-son-los-limites-para-pagar-con-pix-desde-pix-brasil) | USD 1.000 por pago; USD 2.000 por día | Sin fecha | Texto | Depende del cliente |
| `prex-costo` | Comisión | [Prex, ayuda](https://www.prexcard.com.ar/centro-de-ayuda/pix-brasil/pago-pix/tiene-costo-usar-pago-pix) | Sin costo | Sin fecha | Texto | Depende del cliente |
| `brubank-terminos` | Moneda e irreversibilidad | [Brubank, términos](https://help.brubank.com/es/articles/11380154-terminos-y-condiciones) | Caja en dólares; exige estar en Brasil | 31/7/2026 | Fecha del artículo | Sí |
| `brubank-costo` | Comisión | [Brubank, ayuda](https://help.brubank.com/es/articles/11472672-tiene-costo-usar-brubank-pix-en-brasil) | Sin cargo adicional | 28/5/2025 | Fecha del artículo | Sí |
| `global66-pix` | Límite y devolución | [Global66, blog](https://www.global66.com/blog/pix-brasil-como-pagar-siendo-argentino/) | El usuario fija el límite en la app | 20/11/2026 | `dateModified` | Sí |
| `ripio-pix` | Comisión y cancelación | [Ripio, ayuda](https://help-ar.ripio.com/space/HC/1576763400.md) | Sin costo adicional; no se cancela | Sin fecha | Texto | Sí |
| `p2pme-limite` | Límite y disputas | [P2P.me, límites](https://p2p.me/fees-and-limits) | 300 USDC por orden de venta sin verificación; no aclara si rige para pagos con QR | 19/11/2026 | "Last updated" | Sí |
| `fiwind-pix` | Moneda, conversión y límite | [Fiwind, ayuda](https://help.fiwind.io/es/articles/9043646-paga-en-brasil-con-pix) | Pesos, dólares o cripto; convierte por USDT; límite en la app | 6/8/2026 | Fecha del artículo | Sí |
| `fiwind-costo` | Comisión | [Fiwind, pagos](https://www.fiwind.io/pagos) | Sin costos ni comisiones en sus métodos de pago | Sin fecha | Texto | Sí |
| `satoshi-terminos` | Comisión e irrevocabilidad | [Satoshi Tango, términos](https://www.satoshitango.com/terms/general.pdf) | Usar solo la sección de Fintech S.A.U. | 24/7/2026 | "Última versión" | Sí |
| `astropay-pix` | Moneda | [Astropay, Pix](https://www.astropay.com/es/promo/pix-en-brasil) | Debita moneda local | Sin fecha | Texto | Sí |
| `caipi-terminos` | Límite y devolución | [Caipi, términos](https://caipi.app/terminos) | Límite visible antes de operar | 14/12/2026 | `dateModified` | Sí |
| `personalpay-pix` | Moneda y cancelación | [Personal Pay, Pix](https://www.personal.com.ar/pay/pix) | Pesos; no se cancela | Sin fecha | Texto | Sí; revisar términos |
| `belo-pix` | Moneda y comisión | [Belo, blog](https://www.belo.app/en-us/blog/pix-en-brasil) | Pesos o cripto; sin cargo extra | 20/4/2026 | Fecha de la nota | Sí |
| `peanut-pix` | Límite y comisión | [Peanut, Pix](https://peanut.me/qr-payments/brazil) | USD 2.000 por pago; sin comisión de Peanut | Sin fecha | Texto | Sí |
| `wayni-pix` | Moneda y cuotas | [Wayni, Pix](https://pix.waynimovil.ar/) | Pesos; hasta 3 cuotas | Sin fecha | Archivo de la página | No: requiere navegador |
| `uala-pix` | Disponibilidad | [Ualá, preguntas](https://www.uala.com.ar/preguntas-frecuentes) | Dice que no ofrece Pix; la prensa dice lo contrario | Sin fecha | Texto de la respuesta | Sí; no publicar sin control |

**Solo con control manual, una vez por mes:**

- [Mercado Pago, términos](https://www.mercadopago.com.ar/ayuda/terminos-y-condiciones_715) y [costo de Pix](https://www.mercadopago.com.ar/ayuda/cuanto-cuesta-pagar-pix_43581): la consulta no devuelve la respuesta.
- [Binance, límites](https://www.binance.com/en/support/faq/detail/93ec47a8aac84cfe8d8fe9cbef214671): devuelve una página vacía.
- [Belo, términos de Pix](https://help.belo.app/en/articles/8808912-particular-terms-and-conditions-paymets-with-pix): bloqueada.
- Takenos, Vesseo y Wallbit: sus centros de ayuda devolvieron 403.
- Decrypto, Plus y Saldo: no se halló una página propia con reglas de Pix.

### 13.4 Normas

Frecuencia sugerida: semanal. Para cada norma, vigilar la página que muestra sus cambios.

| ID | Tema | Texto vigente | Página para vigilar | Estado | Señal de cambio |
|---|---|---|---|---|---|
| `ar-rg5617` | Percepción del 30% | [ARCA, RG 5617/2024](https://biblioteca.afip.gob.ar/dcp/REAG09005617_2024_12_18) | [Normas que la modifican](https://www.argentina.gob.ar/normativa/nacional/norma-407430/normas-modifican) | 2 reformas; última, 16/4/2025 | El contador deja de ser 2 |
| `ar-devolucion` | Devolución del 30% | [ARCA, solicitud](https://www.arca.gob.ar/regimen-devolucion-percepciones/devolucion/solicitud.asp) | La misma | Desde el 1 de enero siguiente | Texto de la sección |
| `ar-cambios` | Exterior y Cambios | [BCRA, texto ordenado](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-excbio.pdf) | La misma | Al 26/11/2026; A 8512 | Fecha de portada |
| `ar-psp` | Billeteras y cripto | [BCRA, texto ordenado](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-snp-psp.pdf) | La misma | Al 4/12/2026; A 8518 | Fecha de portada y punto 4.6 |
| `ar-bancos-cripto` | Bancos y cripto | [BCRA, servicios complementarios](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-servco.pdf) | La misma | Al 29/9/2026; A 8486 | Fecha de portada y punto 1.1 |
| `ar-psav` | Referidos a proveedores cripto | [Normas CNV, Título XIV](https://www.argentina.gob.ar/normativa/recurso/219405/texact-TituloXIV-CapIII/htm) | La misma; como control, [cambios a la RG 622](https://www.argentina.gob.ar/normativa/nacional/norma-219405/normas-modifican) | RG 1172/2026, desde el 16/10/2026; 488 normas en la lista de control | Nota «Capítulo sustituido por» y texto de los artículos 33 a 36 |
| `ar-psav-registro` | Proveedores cripto inscriptos | [CNV, planilla del registro](https://www.cnv.gov.ar/SitioWeb/Reportes/ListadoRegistrosPsav) | La misma | 83 empresas | Filas; fallar si hay 0 |
| `ar-publicidad` | Lealtad comercial | [Decreto 274/2019](https://www.argentina.gob.ar/normativa/nacional/norma-322236/texto) | [Normas que lo modifican](https://www.argentina.gob.ar/normativa/nacional/norma-322236/normas-modifican) | 33 normas; última, 18/12/2026 | Contador |
| `ar-consumo` | Defensa del consumidor | [Ley 24.240](https://www.argentina.gob.ar/normativa/nacional/ley-24240-638/actualizacion) | [Normas que la modifican](https://www.argentina.gob.ar/normativa/nacional/ley-24240-638/normas-modifican) | 277 normas; última, 21/12/2026 | Contador |
| `ar-datos` | Datos personales | [Ley 25.326](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion) | [Normas que la modifican](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/normas-modifican) | 146 normas; última, 21/12/2026 | Contador |
| `ar-marcas` | Marcas con "PIX" | [Ley 22.362](https://www.argentina.gob.ar/normativa/nacional/ley-22362-18803/actualizacion) | [INPI, buscador](https://portaltramites.inpi.gob.ar/marcasconsultas/busqueda/?Cod_Funcion=NQA0ADEA), a mano | 21 actas en clase 36 | Total, estado y vencimiento |
| `br-pix` | Reglamento de Pix y MED | [BCB, Resolución 1](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolu%C3%A7%C3%A3o%20BCB&p2=1) | La misma | Versión 43 | `VersaoNormativo` |
| `br-efx` | Pagos internacionales y cripto | [BCB, Resolución 277](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolu%C3%A7%C3%A3o%20BCB&p2=277) | La misma; incluye las resoluciones 521 y 561 | Versión 10 | `VersaoNormativo` |
| `br-med` | Guía del MED | [BCB, guía](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf) | La misma | Versión 4.4 | Versión del encabezado |
| `br-marca` | Marca Pix | [BCB, manual](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/I_manual_uso_marca_pix.pdf) | La misma | Versión 1.6, 14/5/2025 | Versión de la portada |
| `br-iof` | IOF | [Cámara de Diputados, Decreto 6.306](https://www2.camara.leg.br/legin/fed/decret/2007/decreto-6306-14-dezembro-2007-566561-normaatualizada-pe.pdf) | La misma; a mano, la causa ADC 96 del Supremo Tribunal Federal | 0,38%; artículo 15-B, inciso XXV, según el Decreto 12.499/2025 | Texto del inciso XXV y sus notas «Vide» |
| `br-nuevas` | Normas nuevas del BCB | [BCB, buscador](https://www.bcb.gov.br/api/search/app/normativos/buscanormativos?querytext=ContentType:normativo%20AND%20contentSource:normativos%20AND%20Pix&rowlimit=30&startrow=0&sortlist=Data1OWSDATE:descending) | La misma | 317 resultados para "Pix" | Identificador nuevo |

- El Boletín Oficial argentino rechaza el acceso automático. Usar las páginas de argentina.gob.ar.
- InfoLEG rechazó una consulta simple. argentina.gob.ar publica los mismos textos con licencia CC BY 4.0.
- El BCB devuelve 200 y una lista vacía si la norma no existe.
- La lista de la Ley 24.240 empieza con seis normas de 1994 a 1996. La más reciente está en la fila 7.
- El PDF de `ar-psp` corta "activos" con un guion. Unir las líneas antes de buscar "activos digitales".

### 13.5 Demanda

Frecuencia sugerida: mensual.

| ID | Dato | Fuente | Último valor | Señal de cambio | Lectura simple |
|---|---|---|---|---|---|
| `llegadas-brasil` | Llegadas mensuales de argentinos | [Ministerio de Turismo de Brasil, datos abiertos](https://dados.turismo.gov.br/api/3/action/package_show?id=chegada-de-turistas-internacionais) | 146.034 (noviembre de 2026) | `metadata_modified` | Sí, en dos pasos. La API da el enlace al CSV, que cambia cada mes; el total se suma ahí. Pausa de 10 segundos. Licencia ODbL |
| `salidas-argentina` | Salidas de argentinos por destino | [INDEC, turismo internacional](https://www.indec.gob.ar/Nivel4/Tema/3/13/55) | Brasil: 145.600 (noviembre de 2026) | Informe nuevo; próximo, 26/1/2027 | Sí, en PDF |
| `gasto-viaje` | Noches y gasto por día en Brasil, trimestral | [INDEC, turismo internacional](https://www.indec.gob.ar/Nivel4/Tema/3/13/55) | 9,4 noches; USD 96,7 por día (3.º trimestre de 2026) | Informe trimestral nuevo; próximo, 26/1/2027 | Sí, en PDF |
| `usuarios-pix` | Usuarios de Pix en Brasil | [BCB, datos abiertos](https://olinda.bcb.gov.br/olinda/servico/Pix_DadosAbertos/versao/v1/odata/PixUsuariosCadastradosDICT?$format=json) | 188,4 millones (30/11/2026) | `DataGraficosPix`; tomar la fecha mayor, porque la lista llega sin orden | Sí |
| `trafico-comparapix` | Visitantes de ComparaPix [I] | [ComparaPix, métricas](https://api.comparapix.ar/api/v1/analytics/traffic) | 84.440 (noviembre de 2026) | Último mes completo del bloque `monthly`; `cached_at` solo indica el refresco | Sí |

Los portales de Embratur bloquean el acceso automático.

### 13.6 Fuentes con interés comercial

- kamiPay vende infraestructura de Pix.
- ComparaPix.ar, comparapix.com.ar y PixCompare.ar ganan con referidos o publicidad.
- Cocos, Takenos, Prex, Belo, Lemon, MODO y Mercado Pago informan sus propios datos.
- CriptoYa es un servicio privado con reglas propias de uso. Sus enlaces y banners pueden incluir referidos de los proveedores que cotiza.
- COELSA informa el volumen de su propio canal.
- El ranking de El Economista incluye un enlace de descarga de Cocos. No se confirmó un acuerdo.

### 13.7 Fuentes sin consultar

- Google Trends y costos por clic.
- Reddit, Facebook y TripAdvisor.
- Términos de reuso de ARCA, CNV, INDEC y la mayoría de los proveedores.
- API del índice CCL de [A3 Mercados](https://a3mercados.com.ar/info-de-mercado/indices), otra fuente primaria. A3 dice que sus datos se pueden reutilizar. La página no muestra el valor y la API parece exigir una cuenta. Su robots.txt excluye la ruta del manual, que quedó sin leer.

---

## Apéndice A: cambios respecto de febrero de 2026

| Tema | Decía | Dice ahora |
|---|---|---|
| Ventaja de Pix | Más barato que la tarjeta | Solo frente a la tarjeta pagada en pesos |
| Referencia de tasa | Dólar MEP | Dólar CCL |
| Dólar oficial | Acceso restringido | Acceso sin tope con débito en cuenta |
| Cargo a la tarjeta | Retención que afecta a los bancos | Percepción del 30% si se paga en pesos |
| Bancos | Bloqueados | Al menos 14 activos |
| MED | 80 minutos; cubre errores | 80 días; no cubre errores del usuario |
| Golpe da maquininha | Desvía el pago | Altera el monto |
| Drex | Lanzamiento en 2026 | Plataforma apagada en noviembre de 2025 |
| Riel cripto | Riesgo en Argentina | Restricción vigente en Brasil |
| ComparaPix.ar | Sin historial ni educación | Tiene ambos. El historial ya existía en enero de 2026. |
| Competidores directos | Uno | Al menos seis |
| CriptoYa | Más de 1 millón de visitas por mes | ~179.000 en noviembre de 2026 |
| Encuesta kamiPay | 6.200 viajeros | 2.431 en la submuestra de Brasil |
| USD 8 millones por día | Dato actual | Estimación de enero de 2025 |
| Tendencia | Crecimiento sostenido | Los viajes cayeron 15,3% entre enero y noviembre de 2026. El uso de Pix pudo crecer: Takenos informa +36% interanual en noviembre. [I] |
| Gasto con Pix | USD 1.200-2.160 M | USD 300-1.680 M; base 740 M |
| Ingresos del año 1 | USD 50.000-150.000 | USD 1.400-182.000; base 22.000 |
| Matriz de 1 a 5 | App hipotética con 5 en todo | Matriz de funciones verificables |
| Estacionalidad | Porcentajes sin fuente | Dos indicadores con fuente |
| P2P.me | Argentina | Origen indio |
| DolarApp | dolarapp.com | ARQ, arqfinance.com |
| Wayni | wayni.com (empresa ajena) | pix.waynimovil.ar |
| Cocos | cocoscapital.com (no responde) | cocos.capital |
| Clover | Crecimiento de 35.000% | Eliminado: dato de 2023 sin base |

---

## Apéndice B: datos históricos

**Dólares del 18 y 19 de febrero de 2026.** La versión anterior los fechaba el día 20.

| Dólar | Compra | Venta |
|---|---|---|
| Oficial | 1.360 | 1.410 |
| Blue | 1.415 | 1.435 |

**Pix en pesos por real, 6 de enero de 2026** ([Infobae](https://www.infobae.com/economia/2026/01/06/pagar-con-pix-en-brasil-cuales-son-las-billeteras-que-ofrecen-un-tipo-de-cambio-mas-favorable/)). La versión anterior omitía 6 de los 18 proveedores, marcados con †. Brubank debita dólares según su propia ayuda; su valor en pesos no es comparable con el resto.

| Billetera | ARS | Billetera | ARS |
|---|---|---|---|
| DolarApp | 283,93 | Prex | 291,25 |
| Cocos | 284,26 | Ualá † | 291,39 |
| Global66 | 284,90 | Lemon † | 292,46 |
| Satoshi Tango | 286,07 | Plus † | 292,89 |
| Mercado Pago | 287,01 | Fiwind | 293,72 |
| Astropay | 287,48 | Caipi † | 295,42 |
| Wayni | 288,50 | Belo | 295,99 |
| Ripio † | 290,82 | Brubank | 296,65 |
| Decrypto | 291,00 | P2P.me † | 301,02 |

Ese día, la tarjeta en dólares ya era más barata: unos ARS 277 por real. [E]

---

## Apéndice C: casos fuera del foco de esta investigación

### Cobro con Pix en comercios argentinos

| Proveedor | Condiciones publicadas |
|---|---|
| [Clover / Fiserv](https://ar.clover.com/pagos-con-pix/) | Comisión de 0,8%; acreditación en 10 días hábiles |
| [Mercado Pago](https://news.mercadolibre.com/cobrar-con-mercado-pago-pix-a-brasilenos) | Terminal Point Smart; condiciones de 2026 sin verificar |
| [Belo (esbiensimple.com)](https://esbiensimple.com/pix) | Comisión de 1,5%; paga en USDT |
| [Caipi Empresas](https://caipi.app/) | Sin comisión en las condiciones actuales; paga en pesos |
| Banco Patagonia / Wapa | Activo desde marzo de 2026 |
| kamiPay, NAVE, Naranja X | Confirmar condiciones |

Hubo 168.300 turistas brasileños en Argentina en julio de 2026, 22,1% más que un año antes. ([iProUP](https://www.iproup.com/finanzas/71546-turistas-brasilenos-pix-argentina-gasto-por-rubro-septiembre-2026.amp))

### Usos fuera de temporada

La versión anterior los consideraba necesarios. No hay datos de volumen para ninguno.

| Caso | Estado |
|---|---|
| Pago anticipado de alojamiento | El más prometedor: 1 de cada 4 usuarios usó Pix antes de viajar. [I] Los términos de MODO en Banco Santa Fe no lo permiten; otros bancos pueden diferir. |
| Comercio electrónico brasileño | Sin verificar. Puede exigir CPF. [S] |
| Estudiantes, nómades, pymes, remesas | Sin datos |

### Cuenta y clave Pix propias

- No se justifican para un viaje corto.
- La cuenta de no residente se llama CNR (antes CDE). Wise lista a BTG Pactual, Banco Rendimento y C6 Bank con Pix. [I] ([Wise, 23/4/2026](https://wise.com/br/blog/conta-cde))
- El CPF es gratuito y se tramita en el consulado. [V] ([Gobierno de Brasil](https://www.gov.br/pt-br/servicos/inscrever-no-cpf-no-exterior))
