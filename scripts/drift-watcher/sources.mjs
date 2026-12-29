// Registry: docs/market-research.md sections 13.3 and 13.4. Rate sources (13.2) are not watched.
// `expect`: every pattern must match the visible text, or the read counts as failed.
// `requireText`: a PDF without extractable text counts as failed.
// `knownUnreadable`: still fetched and logged, but left out of health and drift issues.
import { createHash } from 'node:crypto';

// Sites whose terms restrict reproduction: no excerpt.
const PRIVATE_HOSTS = [/(^|\.)modo\.com\.ar$/, /(^|\.)bna\.com\.ar$/];
const s = (id, url, expect = 'pix', extra = {}) => ({
  id,
  url,
  type: 'html',
  expect: [expect],
  ...(PRIVATE_HOSTS.some((pattern) => pattern.test(new URL(url).hostname)) && { noExcerpt: true }),
  ...extra,
});
const pdf = (id, url, extra = {}) => s(id, url, '', { type: 'pdf', ...extra });
const json = (id, url, expect) => s(id, url, expect, { type: 'json' });

// A page about paying with MODO, not a "modo mantenimiento" notice.
const MODO_PAGE = '\\b(con|app|desde)\\s+modo\\b|\\bqr\\b|\\bpix\\b';
// "Normas que modifican", not the site's "Normativa" menu.
const AMENDMENTS = '\\bnormas?\\b[\\s\\S]{0,120}(modifica|complementa)';

const AR = 'https://www.argentina.gob.ar/normativa';
const BCRA = 'https://www.bcra.gob.ar/archivos/Pdfs/Texord';
const BCB = 'https://www.bcb.gov.br';
const PREX = 'https://www.prexcard.com.ar/centro-de-ayuda';

// Grupo Petersen template: SSR sometimes drops these two footer links.
const PETERSEN_FOOTER = [
  '^link: /terminos-y-condiciones$',
  '^link: https://www\\.bcra\\.gob\\.ar/BCRAyVos/Usuarios_Financieros\\.asp$',
];

const REGISTRY = [
  s('modo-terminos', 'https://www.modo.com.ar/terminos-y-condiciones-pix'),
  s('modo-limite', 'https://www.modo.com.ar/ayuda/preguntas-frecuentes/Cu%C3%A1l-es-el-l%C3%ADmite-para-pagar-con-MODO-en-Brasil', 'brasil'),
  s('modo-bancos', 'https://www.modo.com.ar/ayuda/preguntas-frecuentes/Con-qu%C3%A9-bancos-puedo-pagar-en-Brasil', 'banco[\\s\\S]*brasil|brasil[\\s\\S]*banco'),
  // The .model.json form is the readable one.
  json('galicia-pix', 'https://www.galicia.ar/personas/app-galicia/pagos/pix.model.json', 'pix'),
  json('galicia-tarifas', 'https://www.galicia.ar/personas/comisiones/comisiones-minorista.model.json', 'pdf'),
  s('santander-pix', 'https://ayuda.santander.com.ar/9J3M7PSZJG-1/article/SMFJQ8IL8N-como-pagar-con-qr-pix-brasil-desde-tu-cuenta-dolares/'),
  s('nacion-indice', 'https://www.bna.com.ar/Home/InformacionAlUsuarioFinanciero', 'comisiones'),
  pdf('nacion-tarifas', 'https://www.bna.com.ar/Downloads/ComisionesYCargosConsumo.pdf'),
  s('nacion-tarjeta-usd', 'https://www.bna.com.ar/Personas/TarjetasDeCredito/PreguntasFrecuentes', 'stop debit'),
  // Serves a JavaScript challenge page without a browser: checked by hand (README, Manual checks).
  s('macro-pix', 'https://www.macro.com.ar/operacionessimples/modo', MODO_PAGE, { knownUnreadable: true }),
  s('cuentadni-ayuda', 'https://www.bancoprovincia.com.ar/cuentadni/contenidos/cdniIndividuosFaq', 'cuenta\\s*dni'),
  pdf('cuentadni-terminos', 'https://www.bancoprovincia.com.ar/CDN/Get/tyc_pagos_internacionales'),
  s('santafe-pix', 'https://www.bancosantafe.com.ar/personas/beneficios/modo-pix', 'pix', { ignore: PETERSEN_FOOTER }),
  s('patagonia-pix', 'https://www.bancopatagonia.com.ar/personas/pix-tyc.php'),
  // Angular shell: the content lives in an inline script.
  s('ciudad-pix', 'https://bancociudad.com.ar/institucional/micrositio/Pix', 'pix', { embedded: 'window.contenido' }),
  s('supervielle-pix', 'https://www.supervielle.com.ar/personas/servicios-digitales/pagos/modo', MODO_PAGE),
  s('hipotecario-pix', 'https://www.hipotecario.com.ar/modo/', MODO_PAGE),
  s('sanjuan-pix', 'https://www.bancosanjuan.com/personas/beneficios/modo-pix', 'pix', { ignore: PETERSEN_FOOTER }),
  s('icbc-pix', 'https://www.icbc.com.ar/personas/productos-servicios/canales-servicio/modo', MODO_PAGE),
  s('cocos-dolares', 'https://intercom.help/cocoscapital/es/articles/17712884-como-ingreso-dinero-a-mi-cuenta-cocos', 'd[oó]lar'),
  s('arq-dolares', 'https://www.arqfinance.com/es-AR/help/articles/top-up-my-account-with-us-dollars-from-an-argentine-bank-usd', 'd[oó]lar|usd'),
  s('lemon-dolares', 'https://legals.lemon.me/terminos-y-condiciones-de-ingresos-y-retiros-de-usd-via-cryptodolar-argentina/', 'usd'),
  s('prex-dolares', `${PREX}/ingresos-y-retiros/ingresar-dinero/ingresa-dinero-a-tu-prex/como-puedo-ingresar-dinero-a-mi-prex`, 'ingres\\w*[\\s\\S]{0,40}dinero'),
  s('cocos-pix', 'https://intercom.help/cocoscapital/es/articles/17711149-como-pago-con-pix-en-brasil-desde-cocos'),
  s('cocos-limite', 'https://intercom.help/cocoscapital/es/articles/13860838-cual-es-el-limite-diario-para-pagar-con-qr-o-pix', 'l[ií]mite'),
  s('arq-pix', 'https://www.arqfinance.com/es-AR/help/articles/paying-with-pix-from-an-account-outside-brazil'),
  s('lemon-terminos', 'https://legals.lemon.me/terminos-y-condiciones-pagos-con-pix/'),
  s('lemon-limite', 'https://help.lemon.me/es/articles/10317293-cuales-son-los-limites', 'l[ií]mite'),
  s('lemon-limite-wiki', 'https://wiki.lemon.me/es-ar/novedades/como-pagar-pix'),
  s('prex-limite', `${PREX}/pix-brasil/pago-pix/cuales-son-los-limites-para-pagar-con-pix-desde-pix-brasil`),
  s('prex-costo', `${PREX}/pix-brasil/pago-pix/tiene-costo-usar-pago-pix`),
  s('brubank-terminos', 'https://help.brubank.com/es/articles/11380154-terminos-y-condiciones'),
  s('brubank-costo', 'https://help.brubank.com/es/articles/11472672-tiene-costo-usar-brubank-pix-en-brasil'),
  s('global66-pix', 'https://www.global66.com/blog/pix-brasil-como-pagar-siendo-argentino/'),
  s('ripio-pix', 'https://help-ar.ripio.com/space/HC/1576763400.md'),
  s('p2pme-limite', 'https://p2p.me/fees-and-limits', 'usdc'),
  s('fiwind-pix', 'https://help.fiwind.io/es/articles/9043646-paga-en-brasil-con-pix'),
  s('fiwind-costo', 'https://www.fiwind.io/pagos', 'comisi'),
  pdf('satoshi-terminos', 'https://www.satoshitango.com/terms/general.pdf'),
  s('astropay-pix', 'https://www.astropay.com/es/promo/pix-en-brasil'),
  s('caipi-terminos', 'https://caipi.app/terminos', 'l[ií]mite'),
  s('personalpay-pix', 'https://www.personal.com.ar/pay/pix'),
  s('belo-pix', 'https://www.belo.app/en-us/blog/pix-en-brasil'),
  // `ignore`: lines matching any pattern are not hashed. Here, the live currency converter.
  s('peanut-pix', 'https://peanut.me/qr-payments/brazil', 'pix', {
    ignore: ['^(≈\\s*USD\\s*[\\d.,]+\\s*)?(1\\s*USD\\s*=\\s*[\\d.,]+\\s*BRL)?$'],
  }),
  s('uala-pix', 'https://www.uala.com.ar/preguntas-frecuentes', 'pix'),

  s('ar-rg5617', `${AR}/nacional/norma-407430/normas-modifican`, AMENDMENTS),
  s('ar-devolucion', 'https://www.arca.gob.ar/regimen-devolucion-percepciones/devolucion/solicitud.asp', 'devoluci[oó]n[\\s\\S]{0,200}percepci|percepci[\\s\\S]{0,200}devoluci'),
  pdf('ar-cambios', `${BCRA}/t-excbio.pdf`),
  pdf('ar-psp', `${BCRA}/t-snp-psp.pdf`),
  pdf('ar-bancos-cripto', `${BCRA}/t-servco.pdf`),
  s('ar-psav', `${AR}/recurso/219405/texact-TituloXIV-CapIII/htm`, 'activos\\s+virtuales|\\bpsav\\b'),
  s('ar-psav-cambios', `${AR}/nacional/norma-219405/normas-modifican`, AMENDMENTS),
  s('ar-psav-registro', 'https://www.cnv.gov.ar/SitioWeb/Reportes/ListadoRegistrosPsav', 'cuit|psav|raz[oó]n\\s+social|inscri[pt]', { type: 'xlsx' }),
  s('ar-publicidad', `${AR}/nacional/norma-322236/normas-modifican`, AMENDMENTS),
  s('ar-consumo', `${AR}/nacional/ley-24240-638/normas-modifican`, AMENDMENTS),
  s('ar-datos', `${AR}/nacional/ley-25326-64790/normas-modifican`, AMENDMENTS),
  s('ar-marcas', `${AR}/nacional/ley-22362-18803/actualizacion`, '22\\.?362|marcas y designaciones'),
  json('br-pix', `${BCB}/api/conteudo/app/normativos/exibenormativo?p1=Resolu%C3%A7%C3%A3o%20BCB&p2=1`, 'VersaoNormativo'),
  json('br-efx', `${BCB}/api/conteudo/app/normativos/exibenormativo?p1=Resolu%C3%A7%C3%A3o%20BCB&p2=277`, 'VersaoNormativo'),
  pdf('br-med', `${BCB}/content/estabilidadefinanceira/pix/Guia_MED.pdf`),
  pdf('br-marca', `${BCB}/content/estabilidadefinanceira/pix/Regulamento_Pix/I_manual_uso_marca_pix.pdf`, { requireText: true }),
  pdf('br-iof', 'https://www2.camara.leg.br/legin/fed/decret/2007/decreto-6306-14-dezembro-2007-566561-normaatualizada-pe.pdf'),
  json('br-nuevas', `${BCB}/api/search/app/normativos/buscanormativos?querytext=ContentType:normativo%20AND%20contentSource:normativos%20AND%20Pix&rowlimit=30&startrow=0&sortlist=Data1OWSDATE:descending`, 'pix'),
];

// Never fetched: manual-only in section 13, or terms forbid or restrict reuse.
const SKIPPED_HOSTS = [
  /(^|\.)mercadopago\.com/, /(^|\.)binance\.com/, /^help\.belo\.app$/, /(^|\.)byma\.com/,
  /(^|\.)visa\.com/, /(^|\.)mastercard\.com/, /(^|\.)ambito\.com/,
];

const shortHash = (value) => createHash('sha256').update(value).digest('hex').slice(0, 6);

// Adds wallets.json URLs that the registry does not list.
export function buildSources(wallets) {
  const sources = [...REGISTRY];
  for (const wallet of wallets.wallets) {
    for (const url of [wallet.official_source_url, wallet.support_url]) {
      if (sources.some((source) => source.url === url)) continue;
      const { hostname, pathname } = new URL(url);
      if (SKIPPED_HOSTS.some((pattern) => pattern.test(hostname))) continue;
      // The URL hash keeps IDs unique and independent of wallets.json order.
      const slug = pathname.split('/').filter(Boolean).pop() ?? hostname;
      sources.push(s(`wallet-${slug}-${shortHash(url)}`, url));
    }
  }
  return sources;
}
