// Переключение языка.
const $ = (id) => document.getElementById(id)

// Английский лежит в тексте страницы, украинский рядом в data-uk.
const nodes = [...document.querySelectorAll('[data-uk]')].map((n) => [n, n.innerHTML, n.dataset.uk])
const alts = [...document.querySelectorAll('[data-uk-alt]')].map((n) => [n, n.alt, n.dataset.ukAlt])
const labels = [...document.querySelectorAll('[data-uk-label]')].map((n) => [n, n.getAttribute('aria-label'), n.dataset.ukLabel])

function setLang(l, keep) {
  const i = l === 'uk' ? 2 : 1
  document.documentElement.lang = l
  nodes.forEach((x) => { x[0].innerHTML = x[i] })
  alts.forEach((x) => { x[0].alt = x[i] })
  labels.forEach((x) => { x[0].setAttribute('aria-label', x[i]) })
  document.querySelectorAll('[data-cv]').forEach((a) => { a.href = 'cv/Andrii-Sokolov-CV-' + (l === 'uk' ? 'UA' : 'EN') + '.pdf' })
  $('en').setAttribute('aria-pressed', l === 'en')
  $('uk').setAttribute('aria-pressed', l === 'uk')
  if (keep) try { localStorage.setItem('portfolio-lang', l) } catch {}
}
$('en').onclick = () => setLang('en', true)
$('uk').onclick = () => setLang('uk', true)

// Первый визит: украинский для украинского браузера, иначе английский. Ссылка с ?lang=uk или ?lang=en важнее.
let saved = null
try { saved = localStorage.getItem('portfolio-lang') } catch {}
const asked = new URLSearchParams(location.search).get('lang')
setLang(['en', 'uk'].includes(asked) ? asked : saved || (/^uk/i.test(navigator.language) ? 'uk' : 'en'))
