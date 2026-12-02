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
  // Вымышленные помещения с ориентировочными ставками аренды и регулярными платежами.
  const scenarios = {
    'warehouse-heated': {
      district: 'Кировский',
      budget: [300000, 500000], area: [500, 750],
      power: [40, 60], floor: [1, 1], extras: ['parking', 'entrance', 'heating'],
      premises: [
        { name: 'Тёплый склад с зоной разгрузки', area: 548, rent: 274000, fees: 46600, power: 48, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
        { name: 'Отапливаемый ангар у грузового въезда', area: 618, rent: 309000, fees: 49500, power: 36, floor: 1, extras: ['parking', 'entrance', 'heating'] },
        { name: 'Холодный бокс для хранения', area: 242, rent: 101640, fees: 12100, power: 16, floor: 1, extras: ['entrance'] }
      ]
    },
    'warehouse-powered': {
      district: 'Ленинский',
      budget: [200000, 300000], area: [350, 500],
      power: [80, 100], floor: [null, null], extras: ['entrance', 'water', 'heating'],
      premises: [
        { name: 'Производственный склад с отдельными воротами', area: 430, rent: 219300, fees: 32250, power: 95, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
        { name: 'Складской блок с зоной комплектации', area: 487, rent: 248370, fees: 36525, power: 76, floor: 1, extras: ['entrance', 'water', 'heating'] },
        { name: 'Склад в старом производственном корпусе', area: 360, rent: 189000, fees: 28000, power: 45, floor: 1, extras: ['entrance', 'heating'] }
      ]
    },
    'retail-neighborhood': {
      district: 'Калининский',
      budget: [50000, 100000], area: [50, 75],
      power: [10, 20], floor: [1, 1], extras: ['parking', 'entrance', 'water', 'heating'],
      premises: [
        { name: 'Магазин с фасадным входом и парковкой', area: 63, rent: 78750, fees: 8190, power: 15, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
        { name: 'Торговый блок у остановки', area: 71, rent: 93720, fees: 11000, power: 18, floor: 1, extras: ['parking', 'entrance', 'water', 'heating'] },
        { name: 'Торговый зал на втором этаже', area: 94, rent: 105280, fees: 12220, power: 25, floor: 2, extras: ['water', 'heating'] }
      ]
    },
    'bakery-production': {
      district: 'Октябрьский',
      budget: [150000, 200000], area: [75, 120],
      power: [40, 60], floor: [1, 1], extras: ['entrance', 'water', 'heating'],
      premises: [
        { name: 'Бывшая пекарня с отдельной вытяжкой', area: 96, rent: 163200, fees: 19200, power: 50, floor: 1, extras: ['entrance', 'water', 'heating'] },
        { name: 'Помещение под кулинарию у жилого квартала', area: 104, rent: 170560, fees: 21840, power: null, floor: 1, extras: ['entrance', 'water', 'heating'] },
        { name: 'Подвальная кухня при столовой', area: 66, rent: 92400, fees: 13500, power: 12, floor: -1, extras: ['water', 'heating'] }
      ]
    },
    'office-team': {
      district: 'Центральный',
      budget: [50000, 100000], area: [50, 75],
      power: [10, 20], floor: [2, 5], extras: ['heating'],
      premises: [
        { name: 'Офис с переговорной на четвёртом этаже', area: 62, rent: 68200, fees: 12400, power: 14, floor: 4, extras: ['heating'] },
        { name: 'Светлый офис с двумя кабинетами', area: 72, rent: 84960, fees: 12960, power: 16, floor: 6, extras: ['water', 'heating'] },
        { name: 'Большой офисный блок на девятом этаже', area: 116, rent: 156600, fees: 23200, power: 28, floor: 9, extras: ['parking', 'water', 'heating'] }
      ]
    }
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

  function scenarioProfile(scenario) {
    return {
      district: scenario.district,
      extras: scenario.extras,
      ranges: Object.fromEntries(Object.keys(ranges).map(name => {
        const [min, max] = scenario[name];
        return [name, { min, max }];
      }))
    };
  }

  function showResults(scenario, profile) {
    const ranked = scenario.premises
      .map(premise => assessPremises({ ...premise, district: profile.district }, profile))
      .sort((first, second) => first.tier - second.tier || second.score - first.score);
    byId('demo-top').replaceChildren(...ranked.map(cardElement));
    byId('demo-empty').hidden = true;
    byId('demo-results-content').hidden = false;
    byId('demo-results-summary').textContent = `Три варианта · ${profile.district} район`;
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

  function renderScenario(profile, summary) {
    for (const [name, range] of Object.entries(profile.ranges)) {
      summary.querySelector(`[data-criterion="${name}"]`).textContent = rangeText(name, range);
    }
    summary.querySelector('[data-criterion="district"]').textContent = `${profile.district} район`;
    summary.querySelector('[data-criterion="extras"]').textContent = profile.extras.map(key => extraLabels[key]).join(', ');
    summary.hidden = false;
  }

  const profilePanel = byId('demo-profile');
  const summary = byId('demo-scenario-summary');
  const buttons = Array.from(profilePanel.querySelectorAll('[data-scenario]'));

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const scenario = scenarios[button.dataset.scenario];
      for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
      const profile = scenarioProfile(scenario);
      renderScenario(profile, summary);
      showResults(scenario, profile);
    });
  }

  profilePanel.hidden = false;

}

initDemo();
