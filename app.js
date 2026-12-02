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
  const formats = {
    office: { use: 'office', budget: 70000, areaMin: 25, areaMax: 65, power: 5, wish: 'entrance' },
    retail: { use: 'retail', budget: 135000, areaMin: 40, areaMax: 100, power: 10, wish: 'windows' },
    grocery: { use: 'retail', budget: 175000, areaMin: 70, areaMax: 130, power: 25, wish: 'parking' }
  };
  const wishLabels = {
    entrance: { yes: 'Есть отдельный вход', no: 'Отдельного входа нет' },
    windows: { yes: 'Есть витринные окна', no: 'Витринных окон нет' },
    parking: { yes: 'Есть парковка', no: 'Парковки нет' }
  };

  // Вымышленные объекты из набора показа MVP. Доплаты объединены в одну сумму.
  const premises = [
    { name: 'Офис А', use: 'office', area: 42, rent: 45000, fees: 7000, power: 8, wishes: [] },
    { name: 'Офис Б', use: 'office', area: 54, rent: 52000, fees: 8000, power: 10, wishes: ['entrance', 'parking'] },
    { name: 'Торговый блок А', use: 'retail', area: 64, rent: 90000, fees: 13000, power: 20, wishes: ['entrance', 'windows'] },
    { name: 'Торговый блок Б', use: 'retail', area: 86, rent: 110000, fees: 15000, power: 20, wishes: ['entrance'] },
    { name: 'Торговый блок В', use: 'retail', area: 113, rent: 126000, fees: 13000, power: 40, wishes: ['entrance', 'parking'] },
    { name: 'Торговый блок Г', use: 'retail', area: 90, rent: 112000, fees: 12000, power: 35, wishes: ['entrance'] },
    { name: 'Офис В', use: 'office', area: 54, rent: 280000, fees: 20000, power: 15, wishes: ['entrance', 'parking'] },
    { name: 'Склад А', use: 'warehouse', area: 830, rent: 70000, fees: 10000, power: 60, wishes: ['entrance', 'parking'] },
    { name: 'Торговый блок Д', use: 'retail', area: 64, rent: 80000, fees: 11000, power: null, wishes: ['entrance', 'parking', 'windows'] }
  ];

  const numberFormat = new Intl.NumberFormat('ru-RU');
  const money = value => `${numberFormat.format(value)} ₽`;

  function assessPremises(object, profile) {
    const monthly = object.rent + object.fees;
    const reasons = [];
    if (object.use !== profile.use) {
      reasons.push('Назначение помещения не подходит для выбранного формата.');
    }
    if (object.area < profile.areaMin || object.area > profile.areaMax) {
      reasons.push(`Площадь вне диапазона ${profile.areaMin}–${profile.areaMax} м².`);
    }
    if (monthly > profile.budget) {
      reasons.push(`Ежемесячные расходы выше бюджета на ${money(monthly - profile.budget)}.`);
    }
    if (profile.power > 0 && object.power !== null && object.power < profile.power) {
      reasons.push(`Недостаточно мощности. Нужно от ${profile.power} кВт.`);
    }
    if (reasons.length) return { object, monthly, group: 'excluded', reasons };

    if (profile.power > 0 && object.power === null) {
      reasons.push(`Подтвердите доступную мощность от ${profile.power} кВт.`);
      return { object, monthly, group: 'clarify', reasons };
    }

    reasons.push('В пределах бюджета и площади. Обязательные условия выполнены.');
    const wishMet = !profile.wish || object.wishes.includes(profile.wish);
    if (profile.wish) {
      reasons.push(`${wishLabels[profile.wish][wishMet ? 'yes' : 'no']}.`);
    }
    // В жёстких границах B, A и T из M12 дают 90 баллов. W добавляет до 10.
    return { object, monthly, group: 'recommended', score: wishMet ? 100 : 90, reasons };
  }

  function cardElement({ object, monthly, score, reasons }) {
    const item = document.createElement('li');
    item.className = 'demo-property';

    const header = document.createElement('div');
    header.className = 'demo-property-head';
    const name = document.createElement('strong');
    name.textContent = object.name;
    header.append(name);
    if (score !== undefined) {
      const rating = document.createElement('span');
      rating.className = 'demo-rating';
      rating.textContent = `${score} из 100`;
      header.append(rating);
    }

    const metrics = document.createElement('p');
    metrics.className = 'demo-property-metrics';
    const power = object.power === null ? 'мощность не указана' : `${object.power} кВт`;
    metrics.textContent = `${object.area} м² · ${power} · ${money(monthly)}/мес.`;

    const charges = document.createElement('p');
    charges.className = 'demo-muted';
    charges.textContent = `Аренда ${money(object.rent)} + платежи ${money(object.fees)}`;

    const explanation = document.createElement('p');
    explanation.className = 'demo-property-reasons';
    explanation.textContent = reasons.join(' ');
    item.append(header, metrics, charges, explanation);
    return item;
  }

  function showResults(profile) {
    const groups = { recommended: [], clarify: [], excluded: [] };
    for (const object of premises) {
      const result = assessPremises(object, profile);
      groups[result.group].push(result);
    }
    groups.recommended.sort((first, second) => second.score - first.score);
    const top = groups.recommended.slice(0, 5);
    byId('demo-recommended').replaceChildren(...top.map(cardElement));
    byId('demo-results-summary').textContent = `Подходящих помещений: ${groups.recommended.length}`;
    byId('demo-results-summary').hidden = !top.length;
    byId('demo-no-match').hidden = top.length > 0;
    byId('demo-clarify-list').replaceChildren(...groups.clarify.map(cardElement));
    byId('demo-clarify').hidden = groups.clarify.length === 0;
    byId('demo-excluded-list').replaceChildren(...groups.excluded.map(cardElement));
    byId('demo-excluded-count').textContent = `(${groups.excluded.length})`;
    byId('demo-excluded').hidden = groups.excluded.length === 0;
    byId('demo-excluded').open = false;
    byId('demo-empty').hidden = true;
    byId('demo-results-content').hidden = false;
    byId('demo-results-title').focus();
  }

  const form = byId('demo-profile');
  const fields = form.elements;
  function clearResults() {
    fields.areaMax.setCustomValidity('');
    byId('demo-results-content').hidden = true;
    byId('demo-empty').hidden = false;
  }

  form.addEventListener('input', clearResults);
  byId('demo-example').addEventListener('click', () => {
    fields.format.value ||= 'office';
    const { budget, areaMin, areaMax, power, wish } = formats[fields.format.value];
    fields.budget.value = budget;
    fields.areaMin.value = areaMin;
    fields.areaMax.value = areaMax;
    fields.power.value = power;
    fields.wish.value = wish;
    clearResults();
    fields.format.focus();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const areaMin = fields.areaMin.valueAsNumber;
    const areaMax = fields.areaMax.valueAsNumber;
    if (areaMax < areaMin) {
      fields.areaMax.setCustomValidity('Верхняя граница площади должна быть не меньше нижней.');
      fields.areaMax.reportValidity();
      return;
    }
    showResults({
      use: formats[fields.format.value].use,
      budget: fields.budget.valueAsNumber,
      areaMin,
      areaMax,
      power: fields.power.valueAsNumber,
      wish: fields.wish.value
    });
  });
  form.hidden = false;
}

initDemo();
