/* Independent A0–B1 grammar path.
 *
 * This deliberately does not read lesson.grammar or the book order. The
 * book pages remain a vocabulary/text experience; grammar is a concise,
 * self-contained sequence with small checkpoints.
 */

import { clear, el, icon, ICONS, normalizeAnswer, pct } from '../core/util.js';
import { store } from '../core/store.js';
import { go } from '../main.js';

const nl = (text, cls = '') => el(`span.nl-inline${cls ? `.${cls}` : ''}`, { lang: 'nl', dir: 'ltr', text });
const fa = (text, cls = '') => el(`span${cls ? `.${cls}` : ''}`, { lang: 'fa', dir: 'rtl', text });

export const GRAMMAR_MODULES = [
  {
    id: 'a0-sentence', level: 'A0', title: 'ستونِ فقرات جمله',
    summary: 'ضمیرها، zijn / hebben و حال ساده؛ اولین جمله‌های درست تو.',
    rules: [
      'در جملهٔ اصلی، فعل صرف‌شده معمولاً جای دوم است.',
      'با ik: ben / heb؛ با hij, zij, het: is / heeft؛ با wij, jullie, zij: zijn / hebben.',
      'فعل‌های معمولی: ik woon، jij woont، wij wonen.',
    ],
    examples: [['Ik ben Ali.', 'من علی هستم.'], ['Wij hebben tijd.', 'ما وقت داریم.'], ['Zij woont in Utrecht.', 'او در اوترخت زندگی می‌کند.']],
    tasks: [
      { type: 'input', q: 'جای خالی را پر کن: Ik ___ Ali.', answer: 'ben' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Wij hebben een huis.', 'Wij heeft een huis.', 'Wij heb een huis.'], answer: 'Wij hebben een huis.' },
      { type: 'input', q: 'Hij ___ in Rotterdam. (wonen)', answer: 'woont' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Zij zijn studenten.', 'Zij is studenten.', 'Zij ben studenten.'], answer: 'Zij zijn studenten.' },
      { type: 'input', q: 'Jij ___ Nederlands. (leren)', answer: 'leert' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Ik heb twee kinderen.', 'Ik heeft twee kinderen.', 'Ik hebben twee kinderen.'], answer: 'Ik heb twee kinderen.' },
      { type: 'choice', q: 'فعل درست را انتخاب کن:', options: ['Wij werken vandaag.', 'Wij werkt vandaag.', 'Wij werk vandaag.'], answer: 'Wij werken vandaag.' },
      { type: 'input', q: 'Ik ___ moe.', answer: 'ben' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Hij heeft een fiets.', 'Hij hebben een fiets.', 'Hij heb een fiets.'], answer: 'Hij heeft een fiets.' },
      { type: 'input', q: 'Jullie ___ in Den Haag. (wonen)', answer: 'wonen' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Morgen werk ik thuis.', 'Morgen ik werk thuis.', 'Morgen werken ik thuis.'], answer: 'Morgen werk ik thuis.' },
      { type: 'input', q: 'Wij ___ koffie. (drinken)', answer: 'drinken' },
    ],
  },
  {
    id: 'a0-questions-negation', level: 'A0 → A1', title: 'سؤال، منفی و وارونگی',
    summary: 'چطور بپرسی، niet و geen را انتخاب کنی و بعد از زمان یا مکان فعل را جلو بیاوری.',
    rules: [
      'سؤال بله/خیر با فعل شروع می‌شود: Kom je morgen?',
      'در سؤال با vraagwoord: Waar woon je? — بعد از je شکل بدون -t می‌آید.',
      'niet معمولاً برای فعل/صفت/مکان است؛ geen برای اسم نامعین یا «هیچ ...».',
      'بعد از زمان یا مکان در شروع جمله، فعل می‌آید: Vandaag werk ik thuis.',
    ],
    examples: [['Waar woon je?', 'کجا زندگی می‌کنی؟'], ['Ik heb geen tijd.', 'من وقت ندارم.'], ['Vandaag ga ik naar school.', 'امروز به مدرسه می‌روم.']],
    tasks: [
      { type: 'choice', q: 'کدام سؤال درست است؟', options: ['Woon je in Amsterdam?', 'Je woon in Amsterdam?', 'Woon jijt in Amsterdam?'], answer: 'Woon je in Amsterdam?' },
      { type: 'input', q: 'Waar ___ je? (wonen)', answer: 'woon' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Morgen ga ik naar school.', 'Morgen ik ga naar school.', 'Morgen gaan ik naar school.'], answer: 'Morgen ga ik naar school.' },
      { type: 'input', q: 'Ik heb ___ tijd.', answer: 'geen' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Ik woon niet in Utrecht.', 'Ik niet woon in Utrecht.', 'Ik woon geen in Utrecht.'], answer: 'Ik woon niet in Utrecht.' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Zij heeft geen auto.', 'Zij heeft niet auto.', 'Zij geen heeft auto.'], answer: 'Zij heeft geen auto.' },
      { type: 'input', q: 'Wanneer ___ jullie? (komen)', answer: 'komen' },
      { type: 'choice', q: 'کدام سؤال درست است؟', options: ['Waarom leer je Nederlands?', 'Waarom je leert Nederlands?', 'Waarom leer jijt Nederlands?'], answer: 'Waarom leer je Nederlands?' },
      { type: 'input', q: 'Vandaag ___ ik thuis. (werken)', answer: 'werk' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Hij is niet thuis.', 'Hij niet is thuis.', 'Hij is geen thuis.'], answer: 'Hij is niet thuis.' },
      { type: 'input', q: '___ je morgen? (komen)', answer: 'kom' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Wij hebben geen kinderen.', 'Wij hebben niet kinderen.', 'Wij geen hebben kinderen.'], answer: 'Wij hebben geen kinderen.' },
    ],
  },
  {
    id: 'a1-nouns', level: 'A1', title: 'اسم، de/het و صفت',
    summary: 'گروه اسمی را محکم کن: جنس اسم، جمع، این/آن، مالکیت و -e صفت.',
    rules: [
      'de یا het را همراه خودِ اسم حفظ کن؛ قانون همه‌جا قابل اعتماد نیست.',
      'جمع اغلب -en یا -s می‌گیرد، اما شکل‌ها را با واژه یاد بگیر.',
      'صفت با de-word و با اسم معرفه معمولاً -e می‌گیرد: de mooie stad، het mooie huis.',
      'حالت مهمِ بدون -e: een mooi huis (اسم مفردِ het).',
    ],
    examples: [['de mooie stad', 'شهر زیبایِ معرفه'], ['een mooi huis', 'یک خانهٔ زیبا'], ['dit boek / deze tafel', 'این کتاب / این میز']],
    tasks: [
      { type: 'choice', q: 'حرف تعریف درست را انتخاب کن:', options: ['de tafel', 'het tafel', 'een de tafel'], answer: 'de tafel' },
      { type: 'choice', q: 'حرف تعریف درست را انتخاب کن:', options: ['het boek', 'de boek', 'een het boek'], answer: 'het boek' },
      { type: 'input', q: 'جمع را بنویس: één boek → twee ___.', answer: 'boeken' },
      { type: 'choice', q: 'کدام ترکیب درست است؟', options: ['een mooi huis', 'een mooie huis', 'een mooi e huis'], answer: 'een mooi huis' },
      { type: 'choice', q: 'کدام ترکیب درست است؟', options: ['de mooie stad', 'de mooi stad', 'de mooiee stad'], answer: 'de mooie stad' },
      { type: 'input', q: 'Ik zie ___ nieuwe auto.', answer: 'een' },
      { type: 'choice', q: 'برای het-woord کدام درست است؟', options: ['dit huis', 'deze huis', 'deze het huis'], answer: 'dit huis' },
      { type: 'choice', q: 'برای de-word جمع کدام درست است؟', options: ['deze kinderen', 'dit kinderen', 'deze kind'], answer: 'deze kinderen' },
      { type: 'input', q: 'ترجمهٔ «دوستِ من» را کامل کن: mijn ___.', answer: 'vriend' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Wij hebben twee grote honden.', 'Wij hebben twee groot honden.', 'Wij hebben twee groten honden.'], answer: 'Wij hebben twee grote honden.' },
      { type: 'input', q: 'جمع را بنویس: De ___ spelen. (kind)', answer: 'kinderen' },
      { type: 'choice', q: 'کدام ترکیب درست است؟', options: ['het kleine meisje', 'het klein meisje', 'het kleinee meisje'], answer: 'het kleine meisje' },
    ],
  },
  {
    id: 'a1-verbs', level: 'A1', title: 'فعل‌های حال، modal و جداشدنی',
    summary: 'فعل‌های روزمره، توانستن/باید/خواستن، فعل‌های جداشدنی و امری را در جمله به کار ببر.',
    rules: [
      'برای jij/hij/zij در حال ساده اغلب -t می‌آید: hij werkt.',
      'بعد از kunnen, moeten, willen فعل دوم به صورت مصدر در آخر می‌آید.',
      'فعل جداشدنی در جملهٔ اصلی جدا می‌شود: Zij belt haar moeder op.',
      'در فعل بازتابی، ضمیر لازم است: Ik kleed me aan.',
    ],
    examples: [['Ik kan goed zwemmen.', 'من می‌توانم خوب شنا کنم.'], ['Wij willen thuis blijven.', 'ما می‌خواهیم خانه بمانیم.'], ['Morgen sta ik vroeg op.', 'فردا زود بیدار می‌شوم.']],
    tasks: [
      { type: 'input', q: 'Ik ___ elke dag. (werken)', answer: 'werk' },
      { type: 'input', q: 'Hij ___ elke dag. (werken)', answer: 'werkt' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Ik kan goed zwemmen.', 'Ik kan goed zwem.', 'Ik kan zwemmen goed.'], answer: 'Ik kan goed zwemmen.' },
      { type: 'input', q: 'Wij ___ vroeg op. (opstaan)', answer: 'staan' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Zij belt haar moeder op.', 'Zij opbelt haar moeder.', 'Zij belt op haar moeder.'], answer: 'Zij belt haar moeder op.' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Ik moet morgen werken.', 'Ik moet morgen werk.', 'Ik morgen moet werken.'], answer: 'Ik moet morgen werken.' },
      { type: 'input', q: 'Jij ___ je aan. (aankleden)', answer: 'kleedt' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Wij willen thuis blijven.', 'Wij willen thuis blijvene.', 'Wij willen blijven thuis.'], answer: 'Wij willen thuis blijven.' },
      { type: 'input', q: 'امر را بنویس: ___ even! (komen)', answer: 'kom' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Hij wil niet uitgaan.', 'Hij wil niet uitgaat.', 'Hij uit wil niet gaan.'], answer: 'Hij wil niet uitgaan.' },
      { type: 'input', q: 'Ik ___ graag Nederlands. (spreken)', answer: 'spreek' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Morgen neem ik mijn paspoort mee.', 'Morgen ik neem mijn paspoort mee.', 'Morgen neem mee ik mijn paspoort.'], answer: 'Morgen neem ik mijn paspoort mee.' },
    ],
  },
  {
    id: 'a2-perfect', level: 'A2', title: 'گذشتهٔ کامل: hebben / zijn',
    summary: 'برای گفت‌وگوی روزمره دربارهٔ گذشته: فعل کمکی + voltooid deelwoord.',
    rules: [
      'بیشتر فعل‌ها با hebben می‌آیند: Ik heb gewerkt.',
      'حرکت/تغییر حالت‌های رایج با zijn می‌آیند: Wij zijn gegaan.',
      'فعل جداشدنی: ge وسط می‌آید: opgebeld.',
      'پیشوندهای be-, ver-, her- معمولاً ge- نمی‌گیرند: begrepen، verloren.',
    ],
    examples: [['Ik heb gisteren gewerkt.', 'دیروز کار کردم.'], ['Wij zijn naar huis gegaan.', 'ما به خانه رفتیم.'], ['Zij heeft haar moeder opgebeld.', 'او به مادرش زنگ زده است.']],
    tasks: [
      { type: 'input', q: 'Ik ___ gisteren gewerkt.', answer: 'heb' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Wij zijn naar huis gegaan.', 'Wij hebben naar huis gegaan.', 'Wij zijn naar huis gegegaan.'], answer: 'Wij zijn naar huis gegaan.' },
      { type: 'input', q: 'Hij heeft een boek ___. (lezen)', answer: 'gelezen' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Zij heeft haar moeder opgebeld.', 'Zij heeft haar moeder geopbeld.', 'Zij is haar moeder opgebeld.'], answer: 'Zij heeft haar moeder opgebeld.' },
      { type: 'input', q: 'De kinderen ___ laat gekomen.', answer: 'zijn' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Ik heb niet gewerkt.', 'Ik niet heb gewerkt.', 'Ik heb gewerkt niet.'], answer: 'Ik heb niet gewerkt.' },
      { type: 'choice', q: 'کدام شکل درست است؟', options: ['Hij heeft het begrepen.', 'Hij heeft het gebegrepen.', 'Hij is het begrepen.'], answer: 'Hij heeft het begrepen.' },
      { type: 'input', q: 'Ik ___ mijn sleutel verloren.', answer: 'heb' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Wij hebben een film gezien.', 'Wij zijn een film gezien.', 'Wij hebben een film gezienen.'], answer: 'Wij hebben een film gezien.' },
      { type: 'input', q: 'Waar ___ je geweest?', answer: 'ben' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Zij is vroeg vertrokken.', 'Zij heeft vroeg vertrokken.', 'Zij is vroeg gevertrokken.'], answer: 'Zij is vroeg vertrokken.' },
      { type: 'input', q: 'Ik heb mijn huiswerk ___. (maken)', answer: 'gemaakt' },
    ],
  },
  {
    id: 'a2-time-compare', level: 'A2', title: 'زمان‌ها، آینده و مقایسه',
    summary: 'گذشتهٔ سادهٔ پرتکرار، آینده و بیان زمان/مقایسه را به هم وصل کن.',
    rules: [
      'در گفتار، perfectum رایج است؛ اما was/had/kon/moest را زیاد در گذشتهٔ ساده می‌بینی.',
      'آینده: gaan + infinitief برای برنامه؛ zullen + infinitief برای پیش‌بینی یا قول.',
      'مقایسه: groter dan، even groot als، het grootste.',
      'زمان‌های پایه: om negen uur، op maandag، in de zomer.',
    ],
    examples: [['Toen was ik thuis.', 'آن وقت خانه بودم.'], ['Ik ga morgen studeren.', 'فردا می‌خواهم درس بخوانم.'], ['Deze fiets is sneller dan die fiets.', 'این دوچرخه از آن یکی سریع‌تر است.']],
    tasks: [
      { type: 'choice', q: 'کدام جملهٔ گذشته درست است؟', options: ['Toen was ik thuis.', 'Toen ben ik thuis.', 'Toen waren ik thuis.'], answer: 'Toen was ik thuis.' },
      { type: 'input', q: 'Wij ___ gisteren geen tijd. (hebben، گذشته)', answer: 'hadden' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Hij kon niet komen.', 'Hij kan niet komen gisteren.', 'Hij kon niet komt.'], answer: 'Hij kon niet komen.' },
      { type: 'input', q: 'Ik ga morgen ___.', answer: 'studeren' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Zij zal later bellen.', 'Zij zal later belt.', 'Zij later zal bellen.'], answer: 'Zij zal later bellen.' },
      { type: 'input', q: 'Deze fiets is ___ dan die fiets. (snel)', answer: 'sneller' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Amsterdam is groter dan Haarlem.', 'Amsterdam is groot dan Haarlem.', 'Amsterdam is grootste dan Haarlem.'], answer: 'Amsterdam is groter dan Haarlem.' },
      { type: 'input', q: 'Dit is het ___ huis. (groot)', answer: 'grootste' },
      { type: 'choice', q: 'کدام عبارت زمان درست است؟', options: ['Ik werk om negen uur.', 'Ik werk in negen uur.', 'Ik werk op negen uur.'], answer: 'Ik werk om negen uur.' },
      { type: 'input', q: 'Wij gaan ___ Nederland reizen.', answer: 'naar' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Ik woon al drie jaar hier.', 'Ik woon hier al drie jaar.', 'هر دو درست‌اند.'], answer: 'هر دو درست‌اند.' },
      { type: 'input', q: 'In de zomer ___ we naar zee. (gaan)', answer: 'gaan' },
    ],
  },
  {
    id: 'b1-connected', level: 'B1', title: 'جمله‌های پیوستهٔ B1',
    summary: 'با omdat، dat، relative clauses، passive و zou جمله‌های واقعی و چندبخشی بساز.',
    rules: [
      'در جملهٔ وابسته با omdat / dat / als، فعل صرف‌شده به آخر می‌رود.',
      'اگر جملهٔ وابسته اول بیاید: Omdat ik moe ben, ga ik naar huis. در بخش اصلی فعل جلو می‌آید.',
      'die برای de-word و جمع، dat برای het-word است.',
      'passief: wordt + deelwoord؛ برای حالتِ تمام‌شده: is + deelwoord.',
      'برای شرط/خواهش مودبانه: zou + infinitief.',
    ],
    examples: [['Ik blijf thuis omdat ik ziek ben.', 'خانه می‌مانم چون مریضم.'], ['Het boek dat ik lees, is interessant.', 'کتابی که می‌خوانم جالب است.'], ['De brief wordt morgen geschreven.', 'نامه فردا نوشته می‌شود.']],
    tasks: [
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Ik blijf thuis omdat ik ziek ben.', 'Ik blijf thuis omdat ik ben ziek.', 'Omdat ik ziek ben ik blijf thuis.'], answer: 'Ik blijf thuis omdat ik ziek ben.' },
      { type: 'input', q: 'Omdat het regent, ___ ik thuis.', answer: 'blijf' },
      { type: 'choice', q: 'کدام relative clause درست است؟', options: ['De man die daar staat, is mijn buurman.', 'De man dat daar staat, is mijn buurman.', 'De man die daar staan, is mijn buurman.'], answer: 'De man die daar staat, is mijn buurman.' },
      { type: 'choice', q: 'کدام relative clause درست است؟', options: ['Het boek dat ik lees, is interessant.', 'Het boek die ik lees, is interessant.', 'Het boek dat ik lezen, is interessant.'], answer: 'Het boek dat ik lees, is interessant.' },
      { type: 'input', q: 'De brief ___ morgen geschreven.', answer: 'wordt' },
      { type: 'choice', q: 'کدام جمله یک نتیجهٔ completed passive را می‌گوید؟', options: ['De deur is gesloten.', 'De deur wordt gesloten.', 'De deur sluit.'], answer: 'De deur is gesloten.' },
      { type: 'input', q: 'Ik ___ graag meer tijd hebben.', answer: 'zou' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Als ik tijd heb, kom ik langs.', 'Als ik tijd heb, ik kom langs.', 'Als ik heb tijd, kom ik langs.'], answer: 'Als ik tijd heb, kom ik langs.' },
      { type: 'choice', q: 'کدام جمله با daarom درست است؟', options: ['Daarom ga ik met de trein.', 'Daarom ik ga met de trein.', 'Daarom ga met de trein ik.'], answer: 'Daarom ga ik met de trein.' },
      { type: 'input', q: 'Ik weet dat hij morgen ___. (komen)', answer: 'komt' },
      { type: 'choice', q: 'کدام جمله درست است؟', options: ['Hoewel ik moe ben, werk ik nog even.', 'Hoewel ik ben moe, werk ik nog even.', 'Hoewel ik moe ben, ik werk nog even.'], answer: 'Hoewel ik moe ben, werk ik nog even.' },
      { type: 'input', q: 'Zij zegt dat ze geen tijd ___. (hebben)', answer: 'heeft' },
    ],
  },
];

function moduleFor(id) { return GRAMMAR_MODULES.find((item) => item.id === id); }

function progress(module) {
  const state = store.grammar(module.id);
  return state.done ? module.tasks.length : Math.min(module.tasks.length, Number(state.index || 0));
}

export function renderGrammar(view, id) {
  clear(view);
  const module = moduleFor(id);
  if (!module) return renderIndex(view);
  return renderModule(view, module);
}

function renderIndex(view) {
  const root = el('section.grammar-page', { lang: 'fa', dir: 'rtl' },
    el('div.page-head.grammar-head', {},
      el('span.grammar-eyebrow', { text: 'مسیرِ مستقلِ A0 تا B1' }),
      el('h1', { text: 'گرامر، جدا از درس‌های کتاب' }),
      el('p', { text: 'این مسیر از صفر تا B1 به ترتیب پیشنهادی چیده شده، اما قفل مصنوعی ندارد. هر بخش چند قاعدهٔ کاربردی، مثال و دقیقاً ۱۲ تمرین کوتاه دارد؛ نه گرامرِ درس‌به‌درسِ Groen Boek یا Tweede Ronde.' })),
    el('div.grammar-grid', {}, GRAMMAR_MODULES.map((module, index) => {
      const done = progress(module);
      const state = store.grammar(module.id);
      return el('article.card.grammar-card', {},
        el('div.grammar-card-top', {},
          el('span.grammar-number', { text: `${String(index + 1).padStart(2, '0')} · ${module.level}` }),
          done === module.tasks.length ? el('span.chip.chip-good', { text: 'تمام' }) : null),
        el('h3', { text: module.title }),
        el('p', { text: module.summary }),
        meter(done, module.tasks.length),
        el('div.grammar-card-foot', {},
          el('span', { text: `${done}/${module.tasks.length} تمرین` }),
          el('button.btn.btn-sm', { type: 'button', text: done === module.tasks.length ? 'مرور بخش' : (done ? 'ادامهٔ بخش' : 'شروع بخش'), onclick: () => go(`#/grammar/${module.id}`) })));
    })));
  view.append(root);
}

function renderModule(view, module) {
  const state = store.grammar(module.id);
  const index = Math.min(module.tasks.length, Number(state.index || 0));
  const next = GRAMMAR_MODULES[GRAMMAR_MODULES.indexOf(module) + 1];
  const root = el('section.grammar-page', { lang: 'fa', dir: 'rtl' });
  root.append(el('button.btn.btn-sm.grammar-back', { type: 'button', html: `${icon(ICONS.arrow, 15)} همهٔ بخش‌های گرامر`, onclick: () => go('#/grammar') }));
  if (state.done || index >= module.tasks.length) {
    root.append(el('section.card.grammar-finish', {},
      el('span.grammar-eyebrow', { text: `${module.level} تمام شد` }),
      el('h1', { text: module.title }),
      el('p', { text: `${state.correct} پاسخ درست از ${module.tasks.length} تمرین. این یک checkpoint آموزشی است، نه آزمون رسمی سطح‌بندی.` }),
      el('div.row.wrap', { style: { gap: '8px', justifyContent: 'center' } },
        next ? el('button.btn.btn-primary', { type: 'button', text: `بخش بعدی: ${next.title}`, onclick: () => go(`#/grammar/${next.id}`) }) : null,
        el('button.btn', { type: 'button', text: 'شروع دوبارهٔ این بخش', onclick: () => { store.resetGrammar(module.id); renderGrammar(view, module.id); } }),
        el('button.btn', { type: 'button', text: 'همهٔ بخش‌ها', onclick: () => go('#/grammar') }))));
    view.append(root);
    return;
  }

  const task = module.tasks[index];
  root.append(
    el('div.page-head.grammar-head', {},
      el('span.grammar-eyebrow', { text: `${module.level} · بخش ${GRAMMAR_MODULES.indexOf(module) + 1} از ${GRAMMAR_MODULES.length}` }),
      el('h1', { text: module.title }),
      el('p', { text: module.summary })),
    el('section.card.grammar-rules', {},
      el('h3', { text: 'قاعده‌های کلیدی' }),
      el('ul', {}, module.rules.map((rule) => el('li', { text: rule }))),
      el('div.grammar-examples', {}, module.examples.map(([dutch, persian]) =>
        el('div.grammar-example', {}, nl(dutch), fa(persian))))));

  const exercise = el('section.card.grammar-exercise', {},
    el('div.grammar-exercise-top', {},
      el('span.grammar-number', { text: `OEFENING ${index + 1}/${module.tasks.length}` }),
      el('span', { text: `${state.correct} درست تا اینجا` })),
    meter(index, module.tasks.length),
    el('div.grammar-question', { text: task.q }));

  if (!state.feedback) {
    const answer = (value) => {
      if (!String(value || '').trim()) return;
      const correct = task.type === 'choice'
        ? value === task.answer
        : (Array.isArray(task.answer) ? task.answer : [task.answer]).some((expected) => normalizeAnswer(value) === normalizeAnswer(expected));
      store.recordGrammar(module.id, index, correct, value);
      renderGrammar(view, module.id);
    };
    if (task.type === 'choice') {
      exercise.append(el('div.grammar-choices', {}, task.options.map((option) =>
        el('button.grammar-choice', { type: 'button', dir: 'auto', text: option, onclick: () => answer(option) }))));
    } else {
      const input = el('input.input.grammar-input', { type: 'text', lang: 'nl', dir: 'ltr', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', placeholder: 'antwoord in het Nederlands' });
      input.addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); answer(input.value); } });
      exercise.append(input, el('div.row', { style: { marginTop: '12px' } }, el('button.btn.btn-primary', { type: 'button', text: 'بررسی', onclick: () => answer(input.value) })));
      setTimeout(() => input.focus({ preventScroll: true }), 0);
    }
  } else {
    const expected = Array.isArray(task.answer) ? task.answer[0] : task.answer;
    exercise.append(el(`div.grammar-feedback.${state.feedback.correct ? 'good' : 'bad'}`, {},
      el('b', { text: state.feedback.correct ? 'درست است.' : 'جواب درست:' }),
      state.feedback.correct ? null : nl(expected),
      el('button.btn.btn-sm', { type: 'button', text: 'تمرین بعدی', onclick: () => { store.advanceGrammar(module.id, module.tasks.length); renderGrammar(view, module.id); } })));
  }
  root.append(exercise);
  view.append(root);
}

function meter(value, total) {
  return el('div.grammar-meter', { 'aria-label': `${pct(value, total)}%` }, el('i', { style: { width: `${pct(value, total)}%` } }));
}
