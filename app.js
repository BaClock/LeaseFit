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
  const scenarios = {
    'warehouse-heated': {
      format: 'warehouse',
      budget: [300000, 500000],
      area: [500, 750], power: [40, 60], floor: [1, 1],
      extras: ['parking', 'entrance', 'heating'],
      premises: [
        { name: 'Тёплый склад на промплощадке', area: 560, rentRate: 510, feesRate: 70, power: 50, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
        { name: 'Отапливаемый ангар', area: 640, rentRate: 490, feesRate: 80, power: 36, floor: 1, extras: ['parking', 'entrance', 'heating'] },
        { name: 'Малый холодный склад', area: 232, rentRate: 450, feesRate: 40, power: 15, floor: 1, extras: ['entrance'] }
      ]
    },
    'warehouse-compact': {
      format: 'warehouse',
      budget: [150000, 200000],
      area: [200, 350], power: [20, 30], floor: [1, 1],
      extras: ['entrance', 'heating'],
      premises: [
        { name: 'Склад с пандусом', area: 312, rentRate: 500, feesRate: 60, power: 30, floor: 1, extras: ['parking', 'entrance', 'heating'] },
        { name: 'Склад с отдельными воротами', area: 338, rentRate: 505, feesRate: 60, power: 19, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
        { name: 'Крупный складской блок', area: 710, rentRate: 480, feesRate: 60, power: 65, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] }
      ]
    },
    'warehouse-powered': {
      format: 'warehouse',
      budget: [200000, 300000],
      area: [350, 500], power: [80, 100], floor: [null, null],
      extras: ['entrance', 'water', 'heating'],
      premises: [
        { name: 'Тёплый склад с мощностью 100 кВт', area: 460, rentRate: 500, feesRate: 65, power: 100, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
        { name: 'Производственно-складской блок', area: 480, rentRate: 500, feesRate: 70, power: 75, floor: 1, extras: ['entrance', 'water', 'heating'] },
        { name: 'Склад под сезонное хранение', area: 248, rentRate: 455, feesRate: 40, power: 15, floor: 1, extras: ['entrance'] }
      ]
    },
    'retail-central': {
      format: 'retail',
      budget: [150000, 200000],
      area: [75, 120], power: [20, 30], floor: [1, 1],
      extras: ['entrance', 'water', 'heating'],
      premises: [
        { name: 'Торговый блок с фасадным входом', area: 91, rentRate: 1800, feesRate: 150, power: 25, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
        { name: 'Магазин на углу квартала', area: 102, rentRate: 1800, feesRate: 150, power: null, floor: 1, extras: ['entrance', 'water', 'heating'] },
        { name: 'Павильон в торговой галерее', area: 38, rentRate: 2500, feesRate: 200, power: 8, floor: 2, extras: ['heating'] }
      ]
    },
    'retail-neighborhood': {
      format: 'retail',
      budget: [50000, 100000],
      area: [50, 75], power: [10, 20], floor: [1, 1],
      extras: ['parking', 'entrance', 'water', 'heating'],
      premises: [
        { name: 'Магазин с парковкой у дома', area: 64, rentRate: 1200, feesRate: 120, power: 15, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
        { name: 'Торговый блок у остановки', area: 69, rentRate: 1280, feesRate: 160, power: 18, floor: 1, extras: ['entrance', 'water', 'heating'] },
        { name: 'Торговый зал с подсобкой', area: 143, rentRate: 1200, feesRate: 120, power: 32, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] }
      ]
    },
    'bakery-production': {
      format: 'bakery',
      budget: [150000, 200000],
      area: [75, 120], power: [40, 60], floor: [1, 1],
      extras: ['entrance', 'water', 'heating'],
      premises: [
        { name: 'Помещение с отдельной вытяжкой', area: 98, rentRate: 1630, feesRate: 180, power: 50, floor: 1, extras: ['entrance', 'water', 'heating'] },
        { name: 'Блок в пристройке жилого дома', area: 111, rentRate: 1600, feesRate: 200, power: 35, floor: 1, extras: ['entrance', 'water', 'heating'] },
        { name: 'Подвальная кухня', area: 64, rentRate: 1300, feesRate: 200, power: 12, floor: -1, extras: ['water', 'heating'] }
      ]
    },
    'bakery-takeout': {
      format: 'bakery',
      budget: [100000, 150000],
      area: [50, 75], power: [20, 30], floor: [1, 1],
      extras: ['entrance', 'water', 'heating'],
      premises: [
        { name: 'Небольшой цех с окном выдачи', area: 62, rentRate: 1800, feesRate: 200, power: 30, floor: 1, extras: ['entrance', 'water', 'heating'] },
        { name: 'Помещение с бывшей кофейней', area: 69, rentRate: 1650, feesRate: 200, power: null, floor: 1, extras: ['entrance', 'water', 'heating'] },
        { name: 'Большой зал с кухней', area: 133, rentRate: 1800, feesRate: 240, power: 55, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] }
      ]
    },
    'office-team': {
      format: 'office',
      budget: [50000, 100000],
      area: [50, 75], power: [10, 20], floor: [2, 5],
      extras: ['heating'],
      premises: [
        { name: 'Офис с переговорной', area: 58, rentRate: 1150, feesRate: 200, power: 12, floor: 4, extras: ['heating'] },
        { name: 'Офис с кабинетной планировкой', area: 66, rentRate: 1200, feesRate: 200, power: 15, floor: 6, extras: ['water', 'heating'] },
        { name: 'Офисный блок на этаже', area: 142, rentRate: 1500, feesRate: 200, power: 35, floor: 9, extras: ['parking', 'water', 'heating'] }
      ]
    },
    'office-client': {
      format: 'office',
      budget: [null, 50000],
      area: [30, 50], power: [null, 10], floor: [1, 2],
      extras: ['parking', 'heating'],
      premises: [
        { name: 'Кабинет с гостевой парковкой', area: 44, rentRate: 750, feesRate: 120, power: 7, floor: 2, extras: ['parking', 'heating'] },
        { name: 'Офис над входной группой', area: 48, rentRate: 800, feesRate: 120, power: 8, floor: 3, extras: ['parking', 'heating'] },
        { name: 'Офис с несколькими кабинетами', area: 87, rentRate: 950, feesRate: 150, power: 16, floor: 4, extras: ['parking', 'water', 'heating'] }
      ]
    },
    'office-reception': {
      format: 'office',
      budget: [100000, 150000],
      area: [75, 120], power: [10, 20], floor: [1, 1],
      extras: ['parking', 'entrance', 'heating'],
      premises: [
        { name: 'Офис с отдельным входом и зоной ожидания', area: 86, rentRate: 1320, feesRate: 180, power: 15, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
        { name: 'Офис с приёмной у пешеходной улицы', area: 98, rentRate: 1300, feesRate: 175, power: 18, floor: 1, extras: ['entrance', 'heating'] },
        { name: 'Офисный блок на третьем этаже', area: 123, rentRate: 1200, feesRate: 150, power: 25, floor: 3, extras: ['parking', 'heating'] }
      ]
    }
  };

  // Варианты вымышленных помещений по районам. Поправки нужны для различия тестовых карточек.
  const districts = {
    'Дзержинский': { areaOffset: -1, rates: { warehouse: 1.04, retail: 0.98, bakery: 0.99, office: 0.96 } },
    'Калининский': { areaOffset: 1, rates: { warehouse: 0.99, retail: 0.97, bakery: 0.97, office: 0.98 } },
    'Кировский': { areaOffset: 0, rates: { warehouse: 1, retail: 0.94, bakery: 0.94, office: 0.93 } },
    'Ленинский': { areaOffset: 2, rates: { warehouse: 0.96, retail: 0.95, bakery: 0.96, office: 0.95 } },
    'Октябрьский': { areaOffset: -2, rates: { warehouse: 1.02, retail: 1.01, bakery: 1.01, office: 1.02 } },
    'Центральный': { areaOffset: 3, rates: { warehouse: 1.1, retail: 1.09, bakery: 1.08, office: 1.1 } }
  };

  const extraLabels = {
    parking: 'парковка',
    entrance: 'отдельный вход',
    water: 'водоснабжение',
    heating: 'отопление'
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

  function scenarioProfile(scenario, district) {
    return {
      district,
      extras: scenario.extras,
      ranges: Object.fromEntries(Object.keys(ranges).map(name => {
        const [min, max] = scenario[name];
        return [name, { min, max }];
      }))
    };
  }

  function scenarioPremises(scenario, district) {
    const availableDistricts = district ? [[district, districts[district]]] : Object.entries(districts);
    return availableDistricts.flatMap(([name, location]) =>
      scenario.premises.map(({ area: baseArea, rentRate, feesRate, ...premise }) => {
        const area = baseArea + location.areaOffset;
        return {
          ...premise,
          district: name,
          area,
          rent: Math.round(area * rentRate * location.rates[scenario.format] / 100) * 100,
          fees: Math.round(area * feesRate / 100) * 100
        };
      })
    );
  }

  function showResults(scenario, district) {
    const profile = scenarioProfile(scenario, district);
    const byFit = (first, second) => first.tier - second.tier || second.points - first.points || first.monthly - second.monthly;
    const ranked = scenarioPremises(scenario, district).map(object => assessPremises(object, profile)).sort(byFit);
    const recommended = ranked.find(result => result.tier === 0);
    const close = ranked.find(result => result.tier === 1);
    const last = ranked.at(-1);
    const unsuitable = last?.tier === 2 ? last : undefined;
    const selected = [recommended, close, unsuitable].filter(Boolean);
    byId('demo-top').replaceChildren(...selected.map(cardElement));
    byId('demo-results-summary').textContent = district
      ? `Три варианта · ${district} район`
      : 'Три варианта по районам Новосибирска';
    byId('demo-empty').hidden = true;
    byId('demo-results-content').hidden = false;
    byId('demo-results-title').focus();
  }

  function rangeText(name, { min, max }) {
    if (name === 'floor') {
      if (min === null) return 'Любой этаж';
      return min === max ? `${min}-й этаж` : `${min}–${max}-й этажи`;
    }
    const format = ranges[name].format;
    const unit = name === 'budget' ? '/мес.' : '';
    if (min === null) return `До ${format(max)}${unit}`;
    return `${numberFormat.format(min)}–${format(max)}${unit}`;
  }

  function renderScenario(scenario, summary) {
    summary.hidden = !scenario;
    if (!scenario) return;

    const profile = scenarioProfile(scenario, '');
    for (const [name, range] of Object.entries(profile.ranges)) {
      summary.querySelector(`[data-criterion="${name}"]`).textContent = rangeText(name, range);
    }
    summary.querySelector('[data-criterion="extras"]').textContent = scenario.extras.map(key => extraLabels[key]).join(', ');
  }

  const form = byId('demo-profile');
  const fields = form.elements;
  const summary = byId('demo-scenario-summary');

  form.addEventListener('change', () => {
    renderScenario(scenarios[fields.scenario.value], summary);
    byId('demo-results-content').hidden = true;
    byId('demo-empty').hidden = false;
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    showResults(scenarios[fields.scenario.value], fields.district.value);
  });

  renderScenario(scenarios[fields.scenario.value], summary);
  form.hidden = false;
}

initDemo();
