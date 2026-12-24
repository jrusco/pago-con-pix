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
13. [Fuentes](#13-fuentes)
- [Apéndice A: cambios respecto de febrero de 2026](#apéndice-a-cambios-respecto-de-febrero-de-2026)
- [Apéndice B: datos históricos](#apéndice-b-datos-históricos)
- [Apéndice C: casos fuera del foco de esta investigación](#apéndice-c-casos-fuera-del-foco-de-esta-investigación)

---

## 0. Resumen ejecutivo

**La pregunta del usuario cambió.** En febrero era "¿qué billetera es más barata?". Hoy es "¿con qué fondos pago: pesos, dólares propios o tarjeta?".

Cinco hallazgos principales:

1. **Pix en pesos no es la opción más barata.** Cuesta 6-10% más que una tarjeta pagada con dólares comprados al oficial. El 6/1/2026, la mejor billetera costaba 2,5% más. Cuesta 15-18% menos que una tarjeta pagada en pesos. Ver [2.2](#22-costo-de-una-compra-de-r1000).
2. **Importan los fondos y también la billetera.** Entre billeteras en pesos, la diferencia es de 3,6%. Entre billeteras en dólares, es de 7,7%. Pasar del mejor Pix en pesos a ARQ en dólares ahorra 5,3%. Evitar la tarjeta pagada en pesos ahorra 15-18%.
3. **El "cuadrante vacío" no existe.** ComparaPix.ar ya reúne tasas en vivo, historial, guías y una guía de estafas. Hay al menos otros cinco comparadores activos. Ver [7](#7-competencia).
4. **El mercado es grande, pero cíclico.** Las llegadas de argentinos a Brasil subieron 72% en 2025. Cayeron 15,3% entre enero y noviembre de 2026. Ver [8](#8-demanda-y-estacionalidad).
5. **El ingreso esperado es bajo.** El caso base del año 1 es de unos USD 22.000, con un rango de USD 1.400 a 182.000. Supone afiliados de billeteras. Ver [10](#10-tamaño-de-mercado-y-monetización).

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

Vigencia sugerida de cada tipo de dato:

| Tipo | Revisar cada |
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

- PTAX aproxima el tipo de cambio de Visa y Mastercard. La [calculadora de Visa](https://www.visa.com/en-us/personal/travel/exchange-rate-calculator) dio 0,3-0,4% más que PTAX en 4 días hábiles de diciembre. [V] Mastercard no se pudo consultar. Un margen de 1% suma unos ARS 2.900.
- **Las opciones a menos de 1% de la referencia están empatadas.** La evidencia no permite declarar un ganador entre ellas.
- El único precio observado de tarjeta en dólares es "Real Cocos", a unos ARS 295 por real. Es 0,8-1,1% más que la estimación.
- Las filas en dólares suponen que el usuario ya compró dólares al oficial. También suponen que la billetera los acepta.
- Prex, Cocos, ARQ y Lemon aceptan dólares desde una cuenta argentina propia. [V] ARQ los convierte a una tasa distinta de 1 a 1, y Lemon los acredita como dólares digitales. El costo de ARQ puede ser mayor al de la tabla.
- Binance debita cripto. Con cripto ya comprada al valor del oficial, el costo sería de 293.432. No se confirmó un camino directo desde dólares oficiales.
- R$1.000 equivale a unos USD 177. Supera el límite inicial de Cocos, de USD 100 por 24 horas.
- La tabla compara costos, no aceptación. No se buscó qué comercios aceptan tarjetas extranjeras.
- La tabla excluye comisiones fijas y promociones.
- Banco Nación cobra USD 12 + IVA (USD 14,52) por transacción monetaria en el exterior con tarjeta de débito. No aclara si alcanza a compras. [V] ([Tarifario, noviembre de 2026](https://www.bna.com.ar/Downloads/ComisionesYCargosConsumo.pdf))
- Si alcanzara a compras, ese débito ganaría al mejor Pix en pesos solo en pagos mayores a unos USD 238. [E] La fila de la tabla usa tarjeta de crédito.
- La tarjeta de crédito exige pedir "stop debit" y pagar en dólares antes del vencimiento. [V]
- Una tarjeta de débito sin dólares suficientes puede ser rechazada o cobrarse en pesos con el 30%.
- La prensa llega a un orden similar: [Infobae, 4/12/2026](https://www.infobae.com/economia/2026/12/04/ya-no-conviene-usar-pix-en-en-brasil-como-la-brecha-impacta-en-el-metodo-de-pago-preferido-para-las-vacaciones/) y [Bloomberg Línea, 16/12/2026](https://www.bloomberglinea.com/latinoamerica/argentina/vacaciones-en-brasil-desde-argentina-cuanto-mas-caro-sale-pagar-con-pix-que-con-tarjeta-y-como-evitar-el-30/). Son cálculos teóricos, no mediciones.

### 2.3 Qué hace cambiar el orden

1. **La brecha entre el CCL y el oficial.** Las billeteras en pesos cotizan cerca del CCL. La tarjeta en dólares cotiza cerca del oficial. La brecha era de 5,8% el 23/12/2026. Si baja a cerca de 1%, Pix en pesos vuelve a competir. [E, con datos de un día]
2. **El descuento del comercio por pagar con Pix.** Si supera 5,7%, el mejor Pix en pesos gana a la tarjeta en dólares. [E]
3. **Las comisiones fijas.** Pesan más en pagos chicos. Takenos informa un pago típico de USD 7,90 a 9,50. [I] ([Ámbito, 16/12/2026](https://www.ambito.com/negocios/vacaciones-brasil-cuanto-gastan-dia-los-argentinos-y-que-crece-el-uso-pix-n6356769)) El canal COELSA informa tickets de USD 29,70 y 42. La tabla usa una compra de unos USD 177. **Dato faltante:** no se relevó la comisión fija de cada proveedor. El orden puede cambiar en pagos chicos.
4. **La recuperación del 30%.** Quien la recupera completa paga con tarjeta en pesos casi lo mismo que en dólares, pero espera meses o más de un año. Ver [5.2](#52-argentina-impuestos).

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

- El recorrido 4 figura para Credicoop y Galicia según terceros. [S]
- No hay prueba pública de que la mayoría de las billeteras use USDT, una criptomoneda atada al dólar.
- Mercado Pago no opera Pix con cripto, según [Infobae, 24/12/2025](https://www.infobae.com/economia/2025/12/24/pagos-con-pix-en-brasil-los-bancos-pierden-contra-las-fintech-y-se-quedan-fuera-de-un-millonario-negocio-en-el-verano/). [V]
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

Cierre del 23/12/2026. [V] ([DolarAPI](https://dolarapi.com/v1/dolares))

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
| [DolarAPI](https://dolarapi.com/v1/dolares) y [ArgentinaDatos](https://api.argentinadatos.com/v1/cotizaciones/dolares) | Dólares argentinos e historial | Términos de uso sin revisar |

**Problemas observados en CriptoYa el 24/12/2026 [V]:**

- Plus tiene una cotización congelada desde el 1/4/2026.
- Astropay está congelada desde el 12/10/2026.
- Un campo de Ripio devuelve el texto "INVALID JSON".
- Faltan Ualá, P2P.me, Vesseo, MODO y los bancos, salvo Brubank.
- El identificador `dolarapp` corresponde a ARQ.

**Cuidados al usar estos datos:**

- Descartar cotizaciones viejas con el campo `time`.
- Separar siempre por moneda de fondeo.
- Usar el valor "bid" para Pix en dólares. El "ask" muestra más reales de los que recibe el usuario. Es una inferencia: coincide con ComparaPix en tres proveedores.
- Bancos y Ualá requieren otra fuente.
- Dolarito toma sus datos de Pix de ComparaPix. No es una segunda fuente independiente.

---

## 4. Proveedores

La versión anterior ordenaba las billeteras en tres niveles. Suponía que las cripto tenían mejores tasas. El 24/12/2026, Lemon, Decrypto y Belo estaban entre las más caras. La moneda de fondeo es una clasificación más útil.

### 4.1 Pix en pesos

Pesos por real en [ComparaPix](https://comparapix.ar/), 24/12/2026, cerca de las 08:16 de Argentina. [V]

| Billetera | ARS por R$1 | Límite publicado | Notas |
|---|---|---|---|
| [Cocos](https://cocos.capital) | 310,38 | USD 100 por 24 h; USD 1.500 con Google Authenticator, ampliable; compartido con pagos QR en Argentina ([ayuda, 22/10/2026](https://intercom.help/cocoscapital/es/articles/13860838-cual-es-el-limite-diario-para-pagar-con-qr-o-pix)) | Informa 5,85 millones de pagos, USD 174,3 millones y 252.651 usuarios en 2025 [I] ([iProfesional](https://www.iprofesional.com/negocios/471421-la-guerra-por-el-real-billeteras-y-bancos-compiten-por-los-gastos-de-los-argentinos)) |
| [ARQ](https://www.arqfinance.com/es-AR) (ex DolarApp) | 311,20 | R$5.000 de día y R$1.000 de noche; ampliable a R$10.000 ([ayuda](https://www.arqfinance.com/es-AR/help/articles/paying-with-pix-from-an-account-outside-brazil)) | Cambió de nombre en marzo de 2026 ([La Nación](https://www.lanacion.com.ar/economia/IA/la-empresa-que-acaba-de-levantar-us70-millones-y-apuesta-por-competirle-a-los-bancos-nid03032026/)) |
| [P2P.me](https://p2p.me/es) | 311,34 | Sin verificación: 300 USDC por orden de venta y hasta 10 órdenes por día. Falta confirmar si rige para pagos con QR. | Protocolo de origen indio, no argentino. Usa la criptomoneda USDC. |
| Ripio | 311,72 | No hallado | |
| Global66 | 313,19 | No hallado | ComparaPix indica seguro de viaje gratis |
| [Personal Pay](https://www.personal.com.ar/pay/pix) | 314,06 | No hallado | Billetera de Telecom, no de un banco |
| Vesseo | 314,36 | No hallado | |
| Astropay | 314,51 | No hallado | |
| [Satoshi Tango](https://www.satoshitango.com/global/qr-payments) | 314,57 | No hallado | |
| [Wayni](https://pix.waynimovil.ar/) | 314,64 | No hallado | Ofrece Pix en hasta 3 cuotas con costo financiero total de 117% ([LM Neuquén, 17/12/2026](https://www.lmneuquen.com/pais/viajar-brasil-este-verano-habilitan-pagos-pix-cuotas-pesos-y-tarjeta-credito-n1265396)) |
| [Fiwind](https://www.fiwind.io/) | 315,53 | No hallado | |
| Mercado Pago | 316,41 | No hallado | Sin comisión separada; el costo está en la tasa |
| [Caipi](https://caipi.app/) | 317,84 | No hallado | |
| Belo | 318,81 | No hallado | |
| [Decrypto](https://www.decrypto.la/) | 318,94 | No hallado | |
| [Prex](https://www.prexcard.com.ar/pix-brasil) | 319,64 | R$1 mínimo; USD 1.000 por pago; USD 2.000 por día ([ayuda](https://www.prexcard.com.ar/centro-de-ayuda/pix-brasil/pago-pix/cuales-son-los-limites-para-pagar-con-pix-desde-pix-brasil)) | También debita dólares |
| Lemon | 321,68 | R$50.000 por operación ([ayuda, 26/6/2026](https://help.lemon.me/es/articles/10317293-cuales-son-los-limites)); [el blog de Lemon](https://lemon.me/en/blog/pix-brasil) menciona R$100.000 | Comisión en disputa: ComparaPix marca comisiones; [Lemon](https://wiki.lemon.me/es-ar/novedades/como-pagar-pix) dice que están en la tasa |
| Ualá | Solo en la app | No hallado | Activo desde diciembre de 2025 ([iProUP](https://www.iproup.com/finanzas/63098-uala-habilita-pagos-con-pix-en-brasil-y-permite-pagar-con-pesos-argentinos)) |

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

Los bancos ya no quedan fuera. Al menos 9 permiten pagar con Pix.

| Banco | Estado | Evidencia |
|---|---|---|
| Galicia, Credicoop, Macro, Ciudad (también con su billetera BUEPP), Supervielle, Patagonia, ICBC | Activos vía MODO, la billetera de los bancos | [V] ([MODO, mayo de 2026](https://www.modo.com.ar/blog/como-pagar-con-pix-en-brasil-siendo-argentino-en-2026)) |
| Banco Santa Fe | Publica términos de Pix vía MODO | [V] Enlace más abajo |
| Cuenta DNI (Banco Provincia) | Activo desde diciembre de 2026 | [V] ([El Economista, 22/12/2026](https://eleconomista.com.ar/finanzas/cuenta-dni-brasil-como-pagar-qr-cuando-evita-percepcion-30-n100762)) |
| Santander, Nación | MODO los lista para pagar en Brasil; Nación, solo desde la app MODO | [V] ([MODO](https://www.modo.com.ar/ayuda/preguntas-frecuentes/Con-qu%C3%A9-bancos-puedo-pagar-en-Brasil)) |
| Hipotecario | Cotizado por ComparaPix; confirmar en la app | [S] |
| BBVA | Sin evidencia | [S] |

**Condiciones del Pix bancario [V para un banco]** ([términos de Banco Santa Fe/MODO, 27/10/2026](https://assets.ctfassets.net/e7eu92ue673r/1ax8NQnvMG5d49Br6IFKlH/25efae3388d3fc9a245a8ac7ca0198cd/TyC_PIX_Banco_Santa_Fe_-_CD-TYCO003_-_3_-_20261027.pdf)):

- Debita una caja de ahorro en dólares. Sin saldo en dólares, no hay pago.
- Solo sirve para compras presenciales en comercios de Brasil.
- El proveedor de Brasil fija la tasa entre real y dólar.
- Otros bancos pueden tener condiciones distintas.

MODO publica un límite de ARS 2.500.000: su ayuda dice por día y su blog dice por pago. La tasa bancaria está 4,7% por encima de PTAX. Es 1,3% más barata que el mejor Pix en pesos. Es más cara que la tarjeta con dólares propios.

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
| [Resolución BCB 561](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolução%20BCB&p2=561) | Desde el 1/10/2026 prohíbe liquidar eFX con activos virtuales [V] | **Alto.** Puede afectar a billeteras con riel cripto |
| [Resolución BCB 521](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolução%20BCB&p2=521) | Permite pagos internacionales con activos virtuales a prestadores autorizados [V] | Deja abierta una vía cripto regulada |
| Pix internacional oficial | El BCB estudia conexiones, sin países ni fechas ([Cointelegraph, 10/8/2026](https://cointelegraph.com.br/news/central-bank-aims-to-connect-pix-with-other-countries)) [V] | Bajo a corto plazo |
| Alipay+ y Pix | Conexión privada anunciada el 19/11/2026 ([TechTudo](https://www.techtudo.com.br/noticias/2026/11/pix-chega-a-mais-de-50-carteiras-digitais-internacionais-veja-o-que-muda-edapps.ghtml)) [V] | Sin billetera argentina nombrada |
| IOF, impuesto a operaciones financieras | 0,38% sobre ingresos de divisas, según [un estudio jurídico](https://www.barbieriadvogados.com/iof/) [S] | Sin efecto separado confirmado para el viajero |
| Drex, moneda digital del BCB | Plataforma piloto apagada en noviembre de 2025 ([Central do Varejo, 9/10/2026](https://centraldovarejo.com.br/drex-o-que-e-e-em-que-fase-esta-o-real-digital-do-bc/)) [V] | Ninguno |

**Pregunta abierta.** No se halló una explicación pública de kamiPay ni de las billeteras sobre el riel usado desde el 1/10/2026. ARQ sí informa que sus saldos son activos virtuales. Pix en pesos seguía funcionando en diciembre.

### 5.2 Argentina: impuestos

El cargo a la tarjeta es una **percepción del 30%**, un pago a cuenta de Ganancias o Bienes Personales. No es un impuesto a los bancos. El Impuesto PAIS terminó en diciembre de 2024.

| Forma de pago | Moneda de débito | ¿Aplica el 30%? | Evidencia |
|---|---|---|---|
| Tarjeta pagada en pesos | Pesos | Sí | [V] [RG ARCA 5617/2024, art. 1](https://biblioteca.afip.gob.ar/dcp/REAG09005617_2024_12_18) |
| Tarjeta o Pix bancario con dólares propios | Dólares | No | [V] Misma norma |
| Pix en dólares o cripto desde una billetera no bancaria | Dólares o cripto | Se supone que no | [S] Falta confirmarlo con un contador |
| Pix en pesos vía dólar financiero o cripto | Pesos | No, según la práctica de mercado | [S] No se halló un dictamen de ARCA |
| Pix en pesos vía MULC | Pesos | Sí | [V] Misma norma |

**Recuperación del 30%:**

- Quien paga Ganancias o Bienes Personales lo descuenta en su declaración.
- Quien no es contribuyente puede pedir la devolución al terminar el año. Los pedidos por 2026 abren el 1/1/2027. ([Blog del Contador, 10/12/2026](https://blogdelcontador.com.ar/compras-tarjeta-exterior-devolucion-percepcion-30-arca-2027/)) [V]
- La percepción se cobra al pagar el resumen. Si se paga en enero de 2027, el pedido pasaría a 2028. [E: interpretación propia]
- No se halló un plazo de pago publicado.

### 5.3 Argentina: cambios, cripto y bancos

- No se halló una norma del BCRA que nombre a Pix. [V para los textos ordenados consultados]
- Al Pix bancario le cabe la regla de consumos en el exterior con débito inmediato. Toma por defecto la cuenta en moneda extranjera. [V] ([Exterior y Cambios, punto 4.1.2](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-excbio.pdf))
- Las billeteras con cuentas de pago no pueden operar activos digitales no autorizados. [V] ([BCRA, proveedores de pago, punto 4.6, texto al 4/12/2026](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-snp-psp.pdf))
- Los bancos no pueden ofrecer cripto. Un funcionario del BCRA descartó cambios en 2026. [V] ([Criptoinforme, octubre de 2026](https://criptoinforme.com/legal/bcra-cripto-bancos-segundo-mandato-milei/))
- En diciembre de 2025, el BCRA negó a los bancos el riel cripto y el CCL para Pix, según [Infobae](https://www.infobae.com/economia/2025/12/24/pagos-con-pix-en-brasil-los-bancos-pierden-contra-las-fintech-y-se-quedan-fuera-de-un-millonario-negocio-en-el-verano/). [V]

### 5.4 Reglas que alcanzarían a un comparador de pagos

| Tema | Qué exige | Fuente |
|---|---|---|
| Referidos a proveedores cripto | Solo redirigir, con convenio escrito informado a la CNV en 5 días. La publicidad debe identificar al PSAV. Quien promociona un PSAV no puede promover a la vez el mercado de capitales, salvo una excepción acotada. | [RG CNV 1172/2026, arts. 33 a 35](https://www.argentina.gob.ar/normativa/nacional/norma-431259/texto) [V] |
| Publicidad engañosa | Prohíbe inexactitudes y omisiones, incluso sobre precios | [Decreto 274/2019, art. 11](https://servicios.infoleg.gob.ar/infolegInternet/anexos/320000-324999/322236/norma.htm) [V] |
| Datos personales | Consentimiento y registro de la base de datos | [Ley 25.326, resumen de una consultora, 21/10/2026](https://www.dclatamgrc.com/ar/ley-25326) [I] |
| Marca Pix | El BCB prohíbe combinar "Pix" con otras palabras para crear marcas | [Manual de marca Pix v1.6, 14/5/2025](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/I_manual_uso_marca_pix.pdf) [V] |

**Riesgo de nombre.** "pago-con-pix" choca con el manual de marca del BCB. Hay una excepción para acciones educativas, y quizá no cubra un comparador con afiliados. Otros sitios ya usan "Pix" en su nombre, pero eso no prueba permiso. No se verificó el alcance del manual en Argentina.

Un nombre sin "Pix" evita este conflicto.

**Límite de contenido.** Comparar costos de pago difiere de recomendar MEP, títulos o cripto como inversión. Lo segundo puede activar otras reglas.

### 5.5 Calendario

| Fecha | Evento |
|---|---|
| 1/1/2027 | Abren los pedidos de devolución del 30% por 2026 |
| 31/5/2027 | Último día para que los prestadores eFX no autorizados pidan autorización al BCB |
| 1/7/2027 | Rigen las reglas de crédito dentro de Pix ([Resolución BCB 603](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolução%20BCB&p2=603)) |
| Octubre de 2027 | Elecciones en Argentina |

---

## 6. Seguridad y qué hacer si algo falla

### 6.1 El MED: qué cubre y qué no

- **Plazo:** hasta **80 días** desde la transferencia. [V] ([Agência Brasil, 1/9/2026](https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/nova-regra-do-pix-amplia-prazo-para-contestar-golpe))
- **Cubre:** estafa, fraude y coerción. Las fallas operativas siguen un trámite aparte entre instituciones. ([BCB, Guía del MED](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf)) [V]
- **No cubre:** errores del usuario, arrepentimiento ni conflictos comerciales.
- **Resultado típico:** entre enero y octubre de 2026 se devolvió el 13,2% del valor aceptado. Se aceptó el 9,1% de los pedidos. [V] ([Vini Ensina, 22/12/2026](https://viniensina.com.br/golpe-do-pix/))
- **Conviene reclamar de inmediato.** La devolución depende de que el dinero siga en las cuentas rastreadas.

**No prometer que el MED protege al usuario argentino.** La institución que envía el Pix inicia el reclamo. No se halló ninguna billetera argentina que documente ese trámite.

### 6.2 Qué dicen los términos de los proveedores

| Proveedor | Condiciones |
|---|---|
| [Cocos](https://cocos.capital/legales/cocos-pay/terminos-y-condiciones-cocos-pay.pdf) | El pago es irreversible. No responde si el usuario escaneó un QR fraudulento. |
| [MODO / Banco Santa Fe](https://assets.ctfassets.net/e7eu92ue673r/1ax8NQnvMG5d49Br6IFKlH/25efae3388d3fc9a245a8ac7ca0198cd/TyC_PIX_Banco_Santa_Fe_-_CD-TYCO003_-_3_-_20261027.pdf) | El usuario reclama al comercio. El banco no media. Una devolución aceptada puede tardar 72 horas y usar otra tasa. |
| [Lemon](https://legals.lemon.me/terminos-y-condiciones-pagos-con-pix/) | El pago confirmado no se cancela. Acredita una devolución en 15 días hábiles, en la moneda y el monto originales. |
| [ARQ](https://www.arqfinance.com/es-AR/help/articles/paying-with-pix-from-an-account-outside-brazil) | Si el destinatario devuelve, acredita a la tasa original. Un pago hecho en pesos vuelve como dólares digitales. |
| [Cuenta DNI](https://www.bancoprovincia.com.ar/CDN/Get/tyc_pagos_internacionales) | El pago no se revierte. El reclamo va al comercio. |
| [Prex](https://www.prexcard.com.ar/centro-de-ayuda/pix-brasil/pago-pix/que-hago-si-mi-pago-fue-exitoso-pero-la-persona-del-comercio-no-lo-recibio) | No revierte pagos por motivos ajenos a sus sistemas. |
| Mercado Pago, Belo, Brubank | Términos equivalentes no hallados o no accesibles |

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
| [ComparaPix.ar](https://comparapix.ar/) | Sí; 38 proveedores listados, 19 con precio en pesos visible | 30 días | Sí | Sí | No | Sí | Referidos, afiliados de viaje, banners, donaciones |
| [CriptoYa](https://criptoya.com/pix) | Sí, 22 proveedores | Sí, extensión sin verificar | No | No | No | No | Enlaces patrocinados, donaciones |
| [Dolarito](https://www.dolarito.ar/cotizacion/pagos-pix) | Sí, con datos de ComparaPix | No | Parcial | No | No | Sí | Sin revisar |
| [comparapix.com.ar](https://comparapix.com.ar/) | Sí, 20 billeteras | No | Sí | Sí | No | Sin revisar | AdSense, referidos declarados |
| [PixCompare.ar](https://pixcompare.ar/) | Sí, más de 20 | 30 días | Sí, con errores | Sin revisar | No | Sin revisar | Banners, patrocinios, comisiones |
| [Mejor PIX](https://play.google.com/store/apps/details?id=ar.com.enautoabrasil.cotizadorpix&hl=es_AR) (En Auto a Brasil) | Sí, más de 20 | No | Sí | Parcial | No | Sí | Anuncios, referidos |

Herramientas cercanas:

- [Piggy](https://piggy.com.ar/calculadora-pagar-brasil/) compara Pix, tarjeta y efectivo con tasas editables.
- [Compara Ar](https://apps.apple.com/ar/app/compara-ar/id6745492512) muestra tasas de Pix en iPhone. Vende una versión Pro a USD 0,99.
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
| 2025 | 3.386.823 | +72% |
| Enero-noviembre de 2026 | 2.640.455 | -15,3% |
| 2026 completo | ~2,9 millones [E] | ~-15% |

Fuente [V]: Embratur, vía [Agência Gov, 15/12/2026](https://agenciagov.ebc.com.br/noticias/202612/brasil-supera-8-2-milhoes-de-turistas-estrangeiros-em-2026-e-antecipa-meta-prevista-para-o-proximo-ano), [Infobae, 12/1/2026](https://www.infobae.com/economia/2026/01/12/la-cantidad-de-turistas-argentinos-que-viajaron-a-brasil-crecio-un-72-durante-2025/) y [NSC Total, 19/12/2026](https://www.nsctotal.com.br/economia/apos-queda-de-25-na-chegada-de-argentinos-a-sc-em-novembro-setor-turistico-ve-verao-com-cautela).

- Son ingresos al país, no personas únicas.
- INDEC, el instituto de estadística argentino, da cifras más altas. No mezclar ambas series.
- **Señales para el verano 2027 [I]:** Las principales plataformas de viaje informan más de 76% de aumento en consultas por playas de Brasil. La nota no las nombra. ([Examedia, 20/12/2026](https://www.examedia.com.ar/portada/post/88463904)) En noviembre las llegadas todavía caían 17,1%.
- **Viajes y uso de Pix pueden ir en sentidos opuestos.** Takenos informa 36% más uso de Pix en noviembre de 2026 que un año antes. [I] ([El Debate, 19/12/2026](https://eldebate.com.ar/vacaciones-en-brasil-cuanto-gastan-por-dia-los-argentinos-y-por-que-crece-el-uso-de-pix/))
- **Rango de análisis:** -15%, 0% y +15% en viajes. [E]

### 8.2 Gasto por viaje

INDEC mide solo los viajes por Ezeiza y Aeroparque [V; gasto por viaje: E]:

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

| Mes | Visitantes de ComparaPix [I] | Llegadas a Brasil [V; derivados: E] |
|---|---|---|
| Diciembre de 2025 | 60 | sin dato |
| Enero de 2026 | 100 | 100 |
| Febrero | 57 | 73 |
| Marzo | 40 | ~49 (derivado) |
| Abril | 24 | ~17 (promedio abril, junio y julio) |
| Mayo | 17 | 14 |
| Junio | 15 | ver abril |
| Julio-septiembre (promedio) | 20 | sin dato completo |
| Octubre | 39 | sin dato |
| Noviembre | 54 | 20 |

Fuentes: [ComparaPix](https://api.comparapix.ar/api/v1/analytics/traffic); llegadas de enero de [O Sul](https://www.osul.com.br/menos-argentinos-e-mais-europeus-chegada-de-turistas-internacionais-no-brasil-cai-55-em-janeiro/), febrero de [Secom](https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2026/03/brasil-recebe-mais-de-2-6-milhoes-de-turistas-internacionais-nos-primeiros-dois-meses-de-2026), primer trimestre de [Agência Gov](https://agenciagov.ebc.com.br/noticias/202604/brasil-tem-o-melhor-primeiro-trimestre-da-historia-na-chegada-de-turistas-internacionais), mayo de [Report News](https://reportnews.la/blog/2026/07/01/la-argentina-es-el-mayor-proveedor-de-turistas-hacia-brasil/), enero-julio de [Radar de Viajes](https://www.radardeviajes.com.ar/2026/08/brasil-marca-un-record.html) y noviembre de NSC Total (ver 8.1).

**Lectura:**

- El interés sube desde octubre, antes que los viajes. La temporada de búsqueda empieza **en octubre**.
- El máximo de ComparaPix fue enero en 2026 y marzo en 2025. [I]
- El dato es de un solo sitio. No distingue entre quien planifica y quien ya viaja.
- Queda abierta la pregunta de cuánto uso ocurre en destino.
- De abril a septiembre el tráfico es 80% menor que en enero, pero no desaparece.
- La temporada actual ya empezó. Los próximos objetivos realistas son julio de 2027 y el verano 2028.

---

## 9. Usuarios

### 9.1 Evidencia disponible

- **Motivo para usar Pix:** simplicidad (70,3%), tipo de cambio o ahorro (32,3%). [I] ([Monitor kamiPay, vía Infobae, 26/12/2025](https://www.infobae.com/turismo/2025/12/26/boom-de-pagos-con-pix-entre-los-turistas-argentinos-en-brasil-ya-desplazo-al-efectivo-y-a-las-tarjetas/))
- **Cómo conocieron Pix:** contactos personales (66%), publicidad (48,6%), búsqueda propia (26,6%). [I] Misma fuente.
- **Cuándo lo activan:** 71% al llegar a Brasil. [I] ([kamiPay, 22/7/2026](https://kamipay.io/es/pix-vacaciones-invierno-argentina/))
- **Edad:** el uso baja a 40,8% en mayores de 55 años. [I] Misma fuente que el motivo.
- **Reseñas:** 50 reseñas de App Store mencionan Pix o Brasil desde enero de 2025. Hay 27 positivas y 23 negativas.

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

Orden propuesto como hipótesis:

1. **Boca a boca y WhatsApp.** Es el canal con más respaldo.
2. **Creadores de viajes.** El director de Belo les atribuye crecimiento. [I] ([Bloomberg Línea, 16/3/2025](https://www.bloomberglinea.com/latinoamerica/argentina/pix-es-cada-vez-mas-popular-entre-argentinos-la-startup-ya-procesa-mas-de-us150-millones/))
3. **Buscadores.** El tráfico de ComparaPix prueba que hay demanda. Falta el volumen por palabra clave.
4. **Asistentes de IA.** Dos comparadores ya apuntan a este canal.
5. **Anuncios pagos.** Una visita valdría unos USD 0,14 en el caso base. [E] No hay dato de costo por clic.

---

## 10. Tamaño de mercado y monetización

**Todas las cifras de esta sección son estimaciones propias [E].** Los supuestos marcados con * no tienen fuente.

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
- ComparaPix registra 0,64 clics por visitante en 30 días. Es un techo, no un respaldo directo.
- Un comparador que incluya tarjetas y bancos no cobraría por esos clics. Si la mitad de los clics no paga, el caso base del año 1 baja a USD 10.800.

**Año 1 (SOM).** Misma fórmula y mismas tasas que el SAM:

| Caso | Visitantes por año* | Afiliados de billeteras |
|---|---|---|
| Bajo | 60.000 | **USD 1.400** |
| Base | 150.000 | **USD 21.600** |
| Alto | 350.000 | **USD 182.000** |

No se suman ingresos por viajes: falta una tarifa. Tampoco por suscripción: su viabilidad es baja (ver 10.4).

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
| Dependencia de dos fuentes de tasas | Ocurre hoy | Alto | Una falla de la fuente deja sin tasas |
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

| Proveedor | Datos oficiales, de 10 | Lectura automática |
|---|---|---|
| [Cuenta DNI](https://www.bancoprovincia.com.ar/cuentadni/contenidos/cdniIndividuosFaq) | 9 | Sí |
| [ARQ](https://www.arqfinance.com/es-AR/help/articles/paying-with-pix-from-an-account-outside-brazil) | 9 | Sí |
| [Lemon](https://legals.lemon.me/terminos-y-condiciones-pagos-con-pix/) | 9 | Sí, salvo su centro de ayuda |
| [Galicia](https://www.galicia.ar/personas/app-galicia/pagos/pix) | 7 | Sí, por un formato sin documentar |
| [Cocos](https://intercom.help/cocoscapital/es/articles/17711149-como-pago-con-pix-en-brasil-desde-cocos) | 7 | Sí en su centro de ayuda; revisar antes su robots.txt |
| [Macro](https://www.macro.com.ar/operacionessimples/modo) | 6 | Sí |
| [Prex](https://www.prexcard.com.ar/pix-brasil) | 8 | No: bloquea la consulta |
| [Santander](https://ayuda.santander.com.ar/9J3M7PSZJG-1/article/SMFJQ8IL8N-como-pagar-con-qr-pix-brasil-desde-tu-cuenta-dolares/) | 6 | Dudosa: funcionó una vez y después bloqueó |
| [Banco Nación](https://www.bna.com.ar/Personas/TarjetasDeCredito/PreguntasFrecuentes) | 4 | Sí, pero sin datos propios de Pix |
| Mercado Pago | 0 | No: bloquea la consulta |

**Qué datos se consiguen:**

- **Buenos:** devoluciones y dólares externos (9 de 10); disponibilidad, moneda y requisitos (8 de 10).
- **Parciales:** pago del resumen en dólares (7), comisión de Pix (6), límite de Pix (5) y comisión de la tarjeta de débito (5).
- **Faltante:** ningún proveedor publica una tasa de Pix vigente. La fuente pública hallada es CriptoYa.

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
| ¿Un sitio nuevo consigue tráfico? | ComparaPix muestra demanda en un solo sitio | Tráfico propio; 6.400 visitantes en un mes de julio a septiembre equivalen al caso base |
| ¿Cuánto cobra de verdad cada tarjeta? | Visa: 0,3-0,4% sobre PTAX en 4 días | Mastercard y cargos de cada banco |
| ¿Pagan los afiliados de viaje? | ComparaPix registra clics | Tarifas y condiciones |

**Límite de estas fuentes.** El tráfico y el uso muestran conducta, no motivos.

### 12.4 Preguntas legales abiertas

1. Uso de "Pix" en marca y dominio, en Brasil y Argentina.
2. Alcance de las reglas de la CNV sobre referidos a proveedores cripto.
3. Tratamiento del 30% en Pix en pesos, y en Pix en dólares o cripto desde billeteras.
4. Alcance de la Resolución BCB 561 sobre billeteras argentinas.
5. Responsabilidad por mostrar una tasa incorrecta.

### 12.5 Hechos principales

1. El costo depende de la combinación de moneda de fondeo y billetera. Ninguna alcanza por sí sola.
2. El orden cambia con el mercado. Un ganador fijo queda desactualizado.
3. Los bancos, la tarjeta en dólares y el efectivo son parte de la comparación.
4. Los límites diarios pueden impedir un pago.
5. El MED tiene un plazo de 80 días y no cubre errores.
6. ComparaPix.ar es el líder y ofrece historial, guías y calculadora gratis.
7. El tráfico de ComparaPix sube desde octubre. Es un solo sitio.

---

## 13. Fuentes

Los enlaces de cada dato están junto al dato. Esta lista reúne las principales y sus límites.

### Primarias

- BCB: [PTAX y Pix, datos abiertos](https://dadosabertos.bcb.gov.br/); [Resolución 561](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolução%20BCB&p2=561); [Resolución 521](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolução%20BCB&p2=521); [Guía del MED](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf); [Manual de marca](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/I_manual_uso_marca_pix.pdf)
- BCRA: [Exterior y Cambios](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-excbio.pdf); [Proveedores de servicios de pago](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-snp-psp.pdf)
- ARCA: [RG 5617/2024](https://biblioteca.afip.gob.ar/dcp/REAG09005617_2024_12_18)
- CNV: [RG 1172/2026](https://www.argentina.gob.ar/normativa/nacional/norma-431259/texto)
- INDEC: [Turismo internacional, octubre de 2026](https://www.indec.gob.ar/uploads/informesdeprensa/eti_10_26EACC4AA4BC.pdf)

### Con interés comercial

- kamiPay vende infraestructura de Pix.
- ComparaPix.ar, comparapix.com.ar y PixCompare.ar ganan con referidos o publicidad.
- Cocos, Takenos, Prex, Belo, Lemon, MODO y Mercado Pago informan sus propios datos.
- El ranking de El Economista incluye un enlace de descarga de Cocos. No se confirmó un acuerdo.

### No consultadas o inaccesibles

- Reformas de la RG 5617 posteriores a la RG 5672/2025 y la RG 5677/2025. El enlace citado ya muestra el artículo 1 según la RG 5672/2025.
- Comunicación A 7506 del BCRA y Decreto brasileño 6.306/2007.
- Google Trends y costos por clic.
- Calculadoras de cambio de Visa y Mastercard.
- Reddit, Facebook y TripAdvisor.
- Registro de marcas de Argentina (INPI).
- Términos de Pix de Mercado Pago, Lemon, Belo, Brubank y Prex.

---

## Apéndice A: cambios respecto de febrero de 2026

| Tema | Decía | Dice ahora |
|---|---|---|
| Ventaja de Pix | Más barato que la tarjeta | Solo frente a la tarjeta pagada en pesos |
| Referencia de tasa | Dólar MEP | Dólar CCL |
| Dólar oficial | Acceso restringido | Acceso sin tope con débito en cuenta |
| Cargo a la tarjeta | Retención que afecta a los bancos | Percepción del 30% si se paga en pesos |
| Bancos | Bloqueados | Al menos 9 activos |
| MED | 80 minutos; cubre errores | 80 días; no cubre errores |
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
| Comercio electrónico brasileño | Probar una compra real. Puede exigir CPF. |
| Estudiantes, nómades, pymes, remesas | Sin datos |

### Cuenta y clave Pix propias

- No se justifican para un viaje corto.
- La cuenta de no residente se llama CNR (antes CDE). Wise lista a BTG Pactual, Banco Rendimento y C6 Bank con Pix. [I] ([Wise, 23/4/2026](https://wise.com/br/blog/conta-cde))
- El CPF es gratuito y se tramita en el consulado. [V] ([Gobierno de Brasil](https://www.gov.br/pt-br/servicos/inscrever-no-cpf-no-exterior))
