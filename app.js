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
    warehouse: {
      district: 'Кировский', budgetMin: 150000, budgetMax: 290000, areaMin: 300, areaMax: 750,
      powerMin: 25, powerMax: 70, floorMin: 1, floorMax: 1, extras: ['parking', 'entrance']
    },
    retail: {
      district: 'Центральный', budgetMin: 70000, budgetMax: 155000, areaMin: 45, areaMax: 110,
      powerMin: 12, powerMax: 30, floorMin: 1, floorMax: 1, extras: ['entrance', 'water']
    },
    bakery: {
      district: 'Октябрьский', budgetMin: 100000, budgetMax: 190000, areaMin: 65, areaMax: 125,
      powerMin: 25, powerMax: 55, floorMin: 1, floorMax: 1, extras: ['entrance', 'water', 'heating']
    },
    office: {
      district: 'Центральный', budgetMin: 45000, budgetMax: 115000, areaMin: 30, areaMax: 85,
      powerMin: 5, powerMax: 20, floorMin: 2, floorMax: 5, extras: ['heating']
    }
  };

  const extraLabels = {
    parking: 'парковка',
    entrance: 'отдельный вход',
    water: 'водоснабжение',
    heating: 'отопление'
  };

  // Тестовые помещения. Названия обозначают вымышленные объекты без реальных адресов.
  const catalog = {
    warehouse: [
      { name: 'Склад «Терминал»', district: 'Кировский', area: 530, rent: 201000, fees: 23000, power: 48, floor: 1, extras: ['parking', 'entrance', 'heating'] },
      { name: 'Склад «Ангар»', district: 'Кировский', area: 620, rent: 278000, fees: 32000, power: 55, floor: 1, extras: ['parking', 'entrance'] },
      { name: 'Склад «Нижний»', district: 'Кировский', area: 200, rent: 105000, fees: 12000, power: 14, floor: -1, extras: ['entrance'] },
      { name: 'Склад «Погрузка»', district: 'Ленинский', area: 450, rent: 187000, fees: 19000, power: 40, floor: 1, extras: ['parking', 'entrance', 'water'] }
    ],
    retail: [
      { name: 'Магазин «Витрина»', district: 'Центральный', area: 78, rent: 103000, fees: 16000, power: 22, floor: 1, extras: ['entrance', 'water', 'heating'] },
      { name: 'Магазин «Угол»', district: 'Центральный', area: 88, rent: 117000, fees: 16000, power: null, floor: 1, extras: ['entrance', 'water', 'parking'] },
      { name: 'Магазин «Пассаж»', district: 'Центральный', area: 34, rent: 158000, fees: 16000, power: 7, floor: 2, extras: ['heating'] },
      { name: 'Магазин «Квартал»', district: 'Калининский', area: 105, rent: 122000, fees: 15000, power: 29, floor: 1, extras: ['parking', 'entrance', 'water'] }
    ],
    bakery: [
      { name: 'Пекарня «Тесто»', district: 'Октябрьский', area: 92, rent: 132000, fees: 21000, power: 42, floor: 1, extras: ['entrance', 'water', 'heating'] },
      { name: 'Пекарня «Печь»', district: 'Октябрьский', area: 108, rent: 178000, fees: 24000, power: 50, floor: 1, extras: ['water', 'heating'] },
      { name: 'Пекарня «Цех»', district: 'Октябрьский', area: 50, rent: 184000, fees: 24000, power: 11, floor: -1, extras: ['parking'] },
      { name: 'Пекарня «Кухня»', district: 'Дзержинский', area: 96, rent: 140000, fees: 19000, power: 49, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] }
    ],
    office: [
      { name: 'Офис «Студия»', district: 'Центральный', area: 62, rent: 72000, fees: 11000, power: 14, floor: 3, extras: ['water', 'heating'] },
      { name: 'Офис «Мансарда»', district: 'Центральный', area: 73, rent: 81000, fees: 12000, power: 16, floor: 6, extras: ['parking', 'heating'] },
      { name: 'Офис «Архив»', district: 'Центральный', area: 24, rent: 30000, fees: 5000, power: 3, floor: -1, extras: ['entrance'] },
      { name: 'Офис «Кабинет»', district: 'Дзержинский', area: 82, rent: 79000, fees: 10000, power: 12, floor: 4, extras: ['water', 'heating', 'parking'] }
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
    show('cost', `Аренда ${money(object.rent)} + платежи ${money(object.fees)}`);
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
    // Берём представителя каждой доступной группы. Для контраста используем вариант с самым низким рейтингом.
    const recommended = ranked.find(result => result.tier === 0);
    const close = ranked.find(result => result.tier === 1);
    const last = ranked[ranked.length - 1];
    const unsuitable = last.tier === 2 ? last : undefined;
    const selected = [recommended, close, unsuitable].filter(Boolean);
    selected.push(...ranked.filter(result => !selected.includes(result)).slice(0, 3 - selected.length));
    selected.sort(byFit);
    byId('demo-top').replaceChildren(...selected.map(cardElement));
    byId('demo-results-summary').textContent = recommended
      ? 'Топ-3 по вашей бизнес-карточке'
      : 'Топ-3 по вашей бизнес-карточке. Полного совпадения среди тестовых помещений нет.';
    byId('demo-empty').hidden = true;
    byId('demo-results-content').hidden = false;
    byId('demo-results-title').focus();
  }

  const form = byId('demo-profile');
  const fields = form.elements;
  const extraFields = Array.from(form.querySelectorAll('[name="extras"]'));
  const rangeNames = Object.keys(ranges);

  function clearResults() {
    for (const name of rangeNames) fields[`${name}Max`].setCustomValidity('');
    byId('demo-results-content').hidden = true;
    byId('demo-empty').hidden = false;
  }

  form.addEventListener('input', clearResults);
  byId('demo-example').addEventListener('click', () => {
    fields.format.value ||= 'warehouse';
    const { extras, ...example } = examples[fields.format.value];
    for (const [name, value] of Object.entries(example)) fields[name].value = value;
    for (const field of extraFields) field.checked = extras.includes(field.value);
    clearResults();
    fields.format.focus();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const requestedRanges = {};
    for (const name of rangeNames) {
      const lower = fields[`${name}Min`].valueAsNumber;
      const upper = fields[`${name}Max`].valueAsNumber;
      if (lower > upper) {
        const input = fields[`${name}Max`];
        input.setCustomValidity('Верхняя граница должна быть не меньше нижней.');
        input.reportValidity();
        return;
      }
      requestedRanges[name] = { min: Number.isNaN(lower) ? null : lower, max: Number.isNaN(upper) ? null : upper };
    }
    showResults(fields.format.value, {
      district: fields.district.value,
      ranges: requestedRanges,
      extras: extraFields.filter(field => field.checked).map(field => field.value)
    });
  });
  form.hidden = false;
}

initDemo();
