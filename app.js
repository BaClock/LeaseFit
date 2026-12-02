'use strict';

// Общая навигация лендинга.
const byId = id => document.getElementById(id);
const menuButton = document.querySelector('.menu-toggle');
function closeMenu() { menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Открыть меню'); byId('mobile-nav').hidden = true; }
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Закрыть меню' : 'Открыть меню');
  byId('mobile-nav').hidden = !expanded;
});
document.querySelectorAll('#mobile-nav a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !byId('mobile-nav').hidden) { closeMenu(); menuButton.focus(); } });
window.matchMedia('(min-width: 651px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

function initDemo() {
  const examples = {
    'warehouse-heated': {
      format: 'warehouse', district: 'Кировский', budget: '300000:500000',
      area: '500:750', power: '40:60', floor: '1:1', extras: ['parking', 'entrance', 'heating']
    },
    'warehouse-compact': {
      format: 'warehouse', district: 'Ленинский', budget: '150000:200000',
      area: '200:350', power: '20:30', floor: '1:1', extras: ['entrance', 'heating']
    },
    'warehouse-powered': {
      format: 'warehouse', district: '', budget: '200000:300000',
      area: '350:500', power: '80:100', floor: '', extras: ['entrance', 'water', 'heating']
    },
    'retail-central': {
      format: 'retail', district: 'Центральный', budget: '150000:200000',
      area: '75:120', power: '20:30', floor: '1:1', extras: ['entrance', 'water', 'heating']
    },
    'retail-neighborhood': {
      format: 'retail', district: 'Калининский', budget: '50000:100000',
      area: '50:75', power: '10:20', floor: '1:1', extras: ['parking', 'entrance', 'water', 'heating']
    },
    'bakery-production': {
      format: 'bakery', district: 'Октябрьский', budget: '150000:200000',
      area: '75:120', power: '40:60', floor: '1:1', extras: ['entrance', 'water', 'heating']
    },
    'bakery-takeout': {
      format: 'bakery', district: 'Дзержинский', budget: '100000:150000',
      area: '50:75', power: '20:30', floor: '1:1', extras: ['entrance', 'water', 'heating']
    },
    'office-central': {
      format: 'office', district: 'Центральный', budget: '50000:100000',
      area: '50:75', power: '10:20', floor: '2:5', extras: ['heating']
    },
    'office-client': {
      format: 'office', district: 'Дзержинский', budget: ':50000',
      area: '30:50', power: ':10', floor: '1:2', extras: ['parking', 'heating']
    }
  };

  const extraLabels = {
    parking: 'парковка',
    entrance: 'отдельный вход',
    water: 'водоснабжение',
    heating: 'отопление'
  };

  // Вымышленные объекты. Ставки и характеристики сверены с примерами рынка в README.
  const catalog = {
    warehouse: [
      { name: 'Тёплый склад на промплощадке', district: 'Кировский', area: 560, rent: 285600, fees: 39200, power: 50, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
      { name: 'Отапливаемый ангар', district: 'Кировский', area: 640, rent: 313600, fees: 51200, power: 36, floor: 1, extras: ['parking', 'entrance', 'heating'] },
      { name: 'Малый холодный склад', district: 'Кировский', area: 232, rent: 104400, fees: 9280, power: 15, floor: 1, extras: ['entrance'] },
      { name: 'Склад с пандусом', district: 'Ленинский', area: 312, rent: 156000, fees: 18720, power: 30, floor: 1, extras: ['parking', 'entrance', 'heating'] },
      { name: 'Склад с отдельными воротами', district: 'Ленинский', area: 338, rent: 185900, fees: 20280, power: 25, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
      { name: 'Крупный складской блок', district: 'Ленинский', area: 710, rent: 340800, fees: 42600, power: 65, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
      { name: 'Тёплый склад с мощностью 100 кВт', district: 'Кировский', area: 460, rent: 239200, fees: 32200, power: 100, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
      { name: 'Производственно-складской блок', district: 'Ленинский', area: 480, rent: 240000, fees: 33600, power: 75, floor: 1, extras: ['entrance', 'water', 'heating'] },
      { name: 'Склад с зоной разгрузки', district: 'Калининский', area: 485, rent: 242500, fees: 33950, power: 40, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] }
    ],
    retail: [
      { name: 'Торговый блок с фасадным входом', district: 'Центральный', area: 91, rent: 163800, fees: 13650, power: 25, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
      { name: 'Магазин на углу квартала', district: 'Центральный', area: 102, rent: 183600, fees: 15300, power: null, floor: 1, extras: ['entrance', 'water', 'heating'] },
      { name: 'Павильон в торговой галерее', district: 'Центральный', area: 38, rent: 95000, fees: 7600, power: 8, floor: 2, extras: ['heating'] },
      { name: 'Магазин с парковкой у дома', district: 'Калининский', area: 64, rent: 76800, fees: 7680, power: 15, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
      { name: 'Торговый блок на первой линии', district: 'Калининский', area: 69, rent: 89700, fees: 12420, power: 18, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
      { name: 'Торговый зал с подсобкой', district: 'Калининский', area: 143, rent: 171600, fees: 17160, power: 32, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
      { name: 'Торговый блок в жилом квартале', district: 'Дзержинский', area: 59, rent: 76700, fees: 9440, power: 15, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] }
    ],
    bakery: [
      { name: 'Помещение с отдельной вытяжкой', district: 'Октябрьский', area: 98, rent: 166600, fees: 19600, power: 50, floor: 1, extras: ['entrance', 'water', 'heating'] },
      { name: 'Блок в пристройке жилого дома', district: 'Октябрьский', area: 111, rent: 177600, fees: 22200, power: 35, floor: 1, extras: ['entrance', 'water', 'heating'] },
      { name: 'Подвальная кухня', district: 'Октябрьский', area: 64, rent: 83200, fees: 12800, power: 12, floor: -1, extras: ['water', 'heating'] },
      { name: 'Небольшой цех с окном выдачи', district: 'Дзержинский', area: 62, rent: 111600, fees: 12400, power: 30, floor: 1, extras: ['entrance', 'water', 'heating'] },
      { name: 'Помещение с бывшей кофейней', district: 'Дзержинский', area: 69, rent: 113850, fees: 13800, power: null, floor: 1, extras: ['entrance', 'water', 'heating'] },
      { name: 'Большой зал с кухней', district: 'Дзержинский', area: 133, rent: 239400, fees: 31920, power: 55, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
      { name: 'Помещение под кафе в центре', district: 'Центральный', area: 118, rent: 224200, fees: 24780, power: 55, floor: 1, extras: ['entrance', 'water', 'heating'] }
    ],
    office: [
      { name: 'Офис с переговорной', district: 'Центральный', area: 58, rent: 66700, fees: 11600, power: 12, floor: 4, extras: ['heating'] },
      { name: 'Офис с кабинетной планировкой', district: 'Центральный', area: 66, rent: 79200, fees: 13200, power: 15, floor: 6, extras: ['water', 'heating'] },
      { name: 'Офисный блок на этаже', district: 'Центральный', area: 142, rent: 213000, fees: 28400, power: 35, floor: 9, extras: ['parking', 'water', 'heating'] },
      { name: 'Кабинет с гостевой парковкой', district: 'Дзержинский', area: 44, rent: 33000, fees: 5280, power: 7, floor: 2, extras: ['parking', 'heating'] },
      { name: 'Офис над входной группой', district: 'Дзержинский', area: 48, rent: 38400, fees: 5760, power: 8, floor: 3, extras: ['parking', 'heating'] },
      { name: 'Офис с несколькими кабинетами', district: 'Дзержинский', area: 87, rent: 82650, fees: 13050, power: 16, floor: 4, extras: ['parking', 'water', 'heating'] },
      { name: 'Кабинет с зоной ожидания', district: 'Дзержинский', area: 46, rent: 47840, fees: 6440, power: 8, floor: 4, extras: ['parking', 'heating'] },
      { name: 'Кабинет в деловом корпусе', district: 'Ленинский', area: 45, rent: 34200, fees: 5400, power: 9, floor: 2, extras: ['parking', 'heating'] }
    ]
  };

  const numberFormat = new Intl.NumberFormat('ru-RU');
  const money = value => `${numberFormat.format(value)} ₽`;
  const ranges = {
    budget: { label: 'бюджет', weight: 30, format: money },
    area: { label: 'площадь', weight: 25, format: value => `${numberFormat.format(value)} м²` },
    power: { label: 'мощность', weight: 15, format: value => `${numberFormat.format(value)} кВт` },
    floor: { label: 'этаж', weight: 10, format: String, tolerance: 1 }
  };
  const labels = ['Подходит', 'Близкий вариант', 'Не подходит'];

  function assessRange(value, { min, max }, rule) {
    if (min === null && max === null) return { points: rule.weight, tier: 0 };
    if (value === null) {
      return { points: rule.weight / 2, tier: 1, issue: 'Мощность не указана — уточните у арендодателя.' };
    }
    const below = min !== null && value < min;
    const above = max !== null && value > max;
    if (!below && !above) return { points: rule.weight, tier: 0, match: rule.label };

    const bound = below ? min : max;
    const distance = Math.abs(value - bound);
    const tolerance = rule.tolerance ?? Math.abs(bound) * 0.15;
    const close = distance <= tolerance;
    const points = close ? rule.weight * (0.9 - 0.4 * distance / tolerance) : 0;
    const direction = below ? 'ниже заданного минимума' : 'выше заданного максимума';
    const title = rule.label[0].toUpperCase() + rule.label.slice(1);
    return {
      points,
      tier: close ? 1 : 2,
      issue: `${title} ${direction} на ${rule.format(distance)}.`
    };
  }

  function assessPremises(object, profile) {
    const monthly = object.rent + object.fees;
    const values = { budget: monthly, area: object.area, power: object.power, floor: object.floor };
    const checks = Object.entries(ranges).map(([field, rule]) => assessRange(values[field], profile.ranges[field], rule));

    const missing = profile.extras.filter(extra => !object.extras.includes(extra));
    const present = profile.extras.filter(extra => object.extras.includes(extra));
    const matchesDistrict = !profile.district || object.district === profile.district;
    checks.push({
      points: matchesDistrict ? 10 : 0,
      tier: matchesDistrict ? 0 : 2,
      match: matchesDistrict && profile.district ? 'район' : '',
      issue: matchesDistrict ? '' : `Район вне запроса. В карточке указан ${profile.district}.`
    }, {
      points: profile.extras.length ? 10 * present.length / profile.extras.length : 10,
      tier: missing.length ? 1 : 0,
      issue: missing.length ? `${missing.length === 1 ? 'Отсутствует' : 'Отсутствуют'} ${missing.map(extra => extraLabels[extra]).join(', ')}.` : ''
    });

    const tier = Math.max(...checks.map(check => check.tier));
    const points = checks.reduce((total, check) => total + check.points, 0);
    // Баллы в пределах каждой группы сохраняют порядок по взвешенным критериям.
    const score = [100, 50 + 0.39 * points, 0.49 * points][tier];
    return {
      object,
      monthly,
      tier,
      score: Math.round(score),
      points,
      matches: ['назначение', ...checks.map(check => check.match).filter(Boolean), ...present.map(extra => extraLabels[extra])],
      issues: checks.map(check => check.issue).filter(Boolean)
    };
  }

  function cardElement({ object, monthly, tier, score, matches, issues }) {
    const item = byId('demo-property-template').content.firstElementChild.cloneNode(true);
    const show = (field, value) => { item.querySelector(`[data-${field}]`).textContent = value; };
    item.dataset.tier = tier;
    show('status', labels[tier]);
    show('name', object.name);
    show('rating', `${score} из 100`);
    show('metrics', `${ranges.area.format(object.area)} · ${money(monthly)}/мес.`);
    const power = object.power === null ? 'мощность неизвестна' : ranges.power.format(object.power);
    const floor = object.floor === 0 ? 'цоколь' : `этаж ${object.floor}`;
    show('location', `${object.district} · ${floor} · ${power}`);
    const rate = money(Math.round(object.rent / object.area));
    show('cost', `Аренда ${money(object.rent)} (${rate}/м²) + платежи ${money(object.fees)}`);
    show('matches', `Совпадения по карточке — ${matches.join(', ')}.`);
    if (issues.length) {
      show('issues', issues.join(' '));
      item.querySelector('[data-issues]').hidden = false;
    }
    return item;
  }

  function showResults(format, profile) {
    const byFit = (first, second) => first.tier - second.tier || second.points - first.points || first.monthly - second.monthly;
    const ranked = catalog[format].map(object => assessPremises(object, profile)).sort(byFit);
    // Сравниваем с самым слабым из неподходящих объектов выбранного района, если он есть.
    const recommended = ranked.find(result => result.tier === 0);
    const close = ranked.find(result => result.tier === 1);
    const rejected = ranked.filter(result => result.tier === 2);
    const localRejected = rejected.filter(result => result.object.district === profile.district);
    const unsuitable = localRejected.at(-1) ?? rejected.at(-1);
    const selected = [recommended, close, unsuitable].filter(Boolean);
    selected.push(...ranked.filter(result => !selected.includes(result)).slice(0, 3 - selected.length));
    selected.sort(byFit);
    byId('demo-top').replaceChildren(...selected.map(cardElement));
    const notes = ['Топ-3 по вашей бизнес-карточке.'];
    if (!recommended) notes.push('Точного совпадения в тестовом каталоге нет.');
    if (!close) notes.push('Близких вариантов нет.');
    if (!unsuitable) notes.push('Существенных расхождений в тестовом каталоге нет.');
    byId('demo-results-summary').textContent = notes.join(' ');
    byId('demo-empty').hidden = true;
    byId('demo-results-content').hidden = false;
    byId('demo-results-title').focus();
  }

  const form = byId('demo-profile');
  const fields = form.elements;
  const extraFields = Array.from(form.querySelectorAll('[name="extras"]'));
  const rangeNames = Object.keys(ranges);

  function clearResults() {
    byId('demo-results-content').hidden = true;
    byId('demo-empty').hidden = false;
  }

  form.addEventListener('input', event => {
    if (event.target === fields.scenario) {
      const example = examples[fields.scenario.value];
      if (example) {
        const { extras, ...values } = example;
        for (const [name, value] of Object.entries(values)) fields[name].value = value;
        for (const field of extraFields) field.checked = extras.includes(field.value);
      }
    } else {
      fields.scenario.value = '';
    }
    clearResults();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const requestedRanges = Object.fromEntries(rangeNames.map(name => {
      const [lower = '', upper = ''] = fields[name].value.split(':');
      return [name, { min: lower === '' ? null : Number(lower), max: upper === '' ? null : Number(upper) }];
    }));
    showResults(fields.format.value, {
      district: fields.district.value,
      ranges: requestedRanges,
      extras: extraFields.filter(field => field.checked).map(field => field.value)
    });
  });
  form.hidden = false;
}

initDemo();
