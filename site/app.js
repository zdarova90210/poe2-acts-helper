import {
  acts, campaign, findPosition, nextPosition, startingStep, summaryId,
} from './data/campaign.js';
import { equipmentReminders } from './data/equipment.js';
import { experienceSource, minimumLevelForExperience } from './data/experience.js';
import { navigation } from './data/navigation.js';
import { tipReview, tips } from './data/tips.js';
import { enableEquipmentControls, equipmentControls } from './equipment.js';
import { drawNavigationMap, mapColors } from './navigation-map.js';
import {
  completeStep, newRun, readProgress, rewardTotals, setActCompleted,
  setReward, storageKey, writeProgress,
} from './progress.js';

const element = (id) => document.getElementById(id);
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));
const browserStorage = {
  getItem: (key) => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value),
};
const stepStatuses = {
  required: 'Обязательный',
  reward: 'По желанию · награда',
  optional: 'Необязательный',
  conditional: 'По журналу заданий',
};
const objectiveLabels = {
  boss: 'Босс',
  item: 'Предмет',
  interaction: 'Цель',
};
const guide = element('guide-dialog');
const guideSearch = element('guide-search');
const guideContent = element('guide-content');
const reset = element('reset-dialog');
const steps = element('steps');
const upgradesByStep = equipmentReminders(acts);
enableEquipmentControls(element('stage'));
let { run, available } = readProgress(browserStorage);
let routeOpen = false;
let viewing = findPosition(location.hash.slice(1)) ? location.hash.slice(1) : run.current;

element('patch-note').textContent =
  `Ранний доступ ${campaign.previewPatch} · маршрут и награды требуют сверки для ${campaign.targetPatch}`;

const guideTopics = Object.entries(tips);
element('guide-topics').innerHTML = guideTopics.map(([id, tip]) => `
  <details class="guide-topic" id="topic-${id}" name="guide-topic">
    <summary id="topic-${id}-heading">${escape(tip.label)}</summary>
    <div class="guide-topic-body">
      ${tip.resources ? guideResources(tip.resources) : `
        <p class="guide-summary">${guideText(tip.summary)}</p>
        <ul class="guide-points">${tip.points.map(([label, text, rarity]) => `
          <li><strong${rarity ? ` data-rarity="${escape(rarity)}"` : ''}>${escape(label)}</strong> — ${guideText(text)}</li>
        `).join('')}</ul>
        ${guideLinks(tip.links)}
      `}
    </div>
  </details>
`).join('');
const guideReviewNote = tipReview.patch === campaign.targetPatch ? '' : ` · для ${campaign.targetPatch} нужна сверка`;
element('guide-version').textContent = `Обычная кампания ${tipReview.patch} · проверено ${tipReview.date}${guideReviewNote}`;

const searchableTips = guideTopics.map(([id, tip]) => [
  element(`topic-${id}`),
  normalizeGuideText([
    tip.label,
    tip.summary,
    ...(tip.points?.flat() ?? []),
    ...(tip.resources?.flatMap(({ title, description, links }) => [
      title, description, ...links.map(([label]) => label),
    ]) ?? []),
    tip.keywords,
  ].join(' ')),
]);

function externalLink([title, url], context) {
  const label = context ? ` aria-label="${escape(`${title} · ${context}`)}"` : '';
  return `<a href="${escape(url)}" target="_blank" rel="noreferrer"${label}>${escape(title)}</a>`;
}

function guideLinks(links, context) {
  if (!links?.length) return '';
  return `<ul class="guide-links">${links.map((link) => `<li>${externalLink(link, context)}</li>`).join('')}</ul>`;
}

function guideResources(resources) {
  return `
    <ul class="guide-resources">
      ${resources.map(({ title, description, links }) => `
        <li>
          <strong>${escape(title)}</strong>
          <p>${escape(description)}</p>
          ${guideLinks(links, title)}
        </li>
      `).join('')}
    </ul>
  `;
}

function guideText(text) {
  // Double brackets mark names of NPCs in the guide copy.
  return escape(text).replace(/\[\[([^\r\n]+?)\]\]/g, '<b class="npc-name">$1</b>');
}

function normalizeGuideText(text) {
  return text.toLowerCase().replaceAll('ё', 'е');
}

function filterGuide() {
  const terms = normalizeGuideText(guideSearch.value).split(/\s+/).filter(Boolean);
  let hasMatches = false;
  for (const [card, text] of searchableTips) {
    const matches = terms.every((term) => text.includes(term));
    card.hidden = !matches;
    hasMatches ||= matches;
  }
  element('guide-empty').textContent = hasMatches ? '' : 'Советы не найдены. Попробуй другой запрос.';
  guideContent.scrollTop = 0;
}

guideSearch.addEventListener('input', filterGuide);

function goButton(id, text, className = 'button') {
  return `<button type="button" class="${className}" data-go="${id}">${guideText(text)}</button>`;
}

function benefit(reward) {
  if (reward.kind === 'passives') return `+${reward.value} очка наборов оружия`;
  if (reward.kind === 'spirit') return `+${reward.value} Spirit`;
  return reward.benefit;
}

function rewardCheck(reward, scope, checked, content) {
  const label = content ?? `<strong>${escape(reward.name)}</strong><small>${escape(benefit(reward))}</small>`;
  return `
    <label class="reward-check" for="${scope}-${reward.id}">
      <input type="checkbox" id="${scope}-${reward.id}" data-reward="${reward.id}" ${checked ? 'checked' : ''}>
      <span>${label}</span>
    </label>
  `;
}

function objectiveRow(objective, rewards, status) {
  const reward = rewards.find(({ id }) => id === objective.reward);
  const label = objectiveLabels[objective.kind];
  const name = objective.name ?? reward?.name;
  let result = guideText(objective.result ?? '');
  if (objective.item) result = `<strong class="objective-item">${escape(objective.item)}</strong>`;
  if (reward) {
    result = rewardCheck(reward, 'step', run.claimed.includes(reward.id),
      `<span class="sr-only">${escape(reward.name)} </span>${escape(benefit(reward))}`);
  }
  return `
    <li>
      <span class="objective-marker objective-marker-${objective.kind}" aria-hidden="true"></span>
      <div class="objective-line">
        <strong class="objective-name objective-name-${objective.kind}">
          <span class="sr-only">${label} </span>
          ${escape(name)}
        </strong>
        ${objective.optional && status !== 'optional' ? '<small class="objective-status">По желанию</small>' : ''}
        ${result ? `<span class="objective-outcome">
          <span class="objective-arrow" aria-hidden="true">→</span>${result}
        </span>` : ''}
      </div>
      ${objective.note ? `<p class="objective-note">${guideText(objective.note)}</p>` : ''}
    </li>
  `;
}

function renderActs(position, active) {
  element('act-tabs').innerHTML = acts.map((act) => {
    const done = act.steps.filter(({ id }) => run.completed.includes(id)).length;
    const selected = act === position.act;
    const destination = act === active.act ? run.current : act.steps[0].id;
    return `
      <button type="button" class="act-tab" id="act-tab-${act.number}" data-go="${destination}" ${selected ? 'aria-current="true"' : ''}>
        <span><strong>Акт ${act.roman}</strong><small>${escape(act.region)}</small></span>
        <span class="act-count" aria-label="Пройдено ${done} из ${act.steps.length} шагов">${done}/${act.steps.length}</span>
      </button>
    `;
  }).join('');
}

function renderRoute(act) {
  const done = act.steps.filter(({ id }) => run.completed.includes(id)).length;
  const allDone = done === act.steps.length;
  element('route-progress').textContent = `${done} из ${act.steps.length} шагов отмечено`;
  element('toggle-route').textContent = routeOpen ? 'Свернуть' : 'Показать';
  element('toggle-route').setAttribute('aria-expanded', String(routeOpen));
  element('route-body').classList.toggle('is-open', routeOpen);
  element('route-controls').innerHTML = `
    <label class="bulk-control"><input type="checkbox" id="bulk-check" ${allDone ? 'checked' : ''}>Все шаги пройдены</label>
    ${done && !allDone ? '<button type="button" class="text-button" id="clear-steps">Снять все отметки шагов</button>' : ''}
  `;
  element('bulk-check').indeterminate = done > 0 && !allDone;
  const scroll = steps.scrollTop;
  let group = '';
  steps.innerHTML = act.steps.map((step) => {
    const groupHeading = step.group && step.group !== group
      ? `<p class="route-group">${escape(step.group)}</p>` : '';
    group = step.group;
    const completed = run.completed.includes(step.id);
    const current = step.id === run.current;
    const preview = viewing === step.id;
    const highlights = act.rewards.filter(({ step: owner, kind }) => owner === step.id && kind);
    return `${groupHeading}
      <button type="button" class="route-step ${step.kind === 'optional' ? 'route-optional' : ''}"
        data-go="${step.id}" id="route-${step.id}" ${preview ? 'aria-current="step"' : ''}>
        <span class="route-marker${completed ? ' is-done' : ''}" aria-hidden="true"></span>
        <span>${escape(step.routeLabel ?? step.name)}${current ? '<small class="current-caption">Текущий шаг</small>' : ''}</span>
        ${completed ? '<span class="sr-only">Отмечено как пройдено</span>' : ''}
        ${highlights.length ? '<span class="route-reward" aria-label="Постоянная награда">✦</span>' : ''}
      </button>`;
  }).join('') + goButton(summaryId(act), 'Итоги акта', 'route-summary text-button');
  steps.scrollTop = scroll;
}

function renderRewards(act) {
  const totals = rewardTotals(act, run.claimed);
  const claimed = act.rewards.filter(({ id }) => run.claimed.includes(id)).length;
  element('rewards').innerHTML = `
    <div class="panel-heading">
      <div><h2 id="rewards-heading">Награды акта</h2><p>${claimed} из ${act.rewards.length} получено</p></div>
    </div>
    <div class="reward-totals">
      <div><span>${totals.passives.collected}<small> / ${totals.passives.total}</small></span><p>Пассивные очки</p></div>
      <div><span>${totals.spirit.collected}<small> / ${totals.spirit.total}</small></span><p>Spirit</p></div>
    </div>
    <div class="reward-list">
      ${act.rewards.map((reward) => `
        <div class="reward-row">
          ${rewardCheck(reward, 'checklist', run.claimed.includes(reward.id))}
          ${goButton(reward.step, findPosition(reward.step).step.name, 'text-button reward-location')}
        </div>
      `).join('')}
    </div>
  `;
}

function sources(act, locationSources = []) {
  const campaignSources = [...act.sources, experienceSource, ['Анонс 1.0 от GGG', campaign.releaseSource]];
  const groups = locationSources.length
    ? [['Подсказка для локации', locationSources], ['Акт и кампания', campaignSources]]
    : [['', campaignSources]];

  return `
    <details class="sources">
      <summary>Версия и источники</summary>
      <p>Новый персонаж · обычное прохождение · ранний доступ ${campaign.previewPatch}. Сверка материалов от ${campaign.reviewedOn}. Данные ${campaign.targetPatch} требуют проверки.</p>
      ${act.notes ? `<p>${escape(act.notes)}</p>` : ''}
      ${groups.map(([heading, links]) => `
        ${heading ? `<h2>${heading}</h2>` : ''}
        <ul>${links.map((link) => `<li>${externalLink(link)}</li>`).join('')}</ul>
      `).join('')}
    </details>
  `;
}

function locationLevels(step) {
  if (step.levelDependsOnKey) {
    return '<dl class="location-levels"><div><dt>Уровень испытания</dt><dd>По ключу</dd></div></dl>';
  }

  const level = step.areaLevel ?? step.baseAreaLevel;
  const [lowest, highest] = step.areaLevelRange ?? [level, level];
  const minimum = minimumLevelForExperience(lowest);
  const maximum = minimumLevelForExperience(highest);
  if (minimum === null || maximum === null) return '';

  const zoneLevel = lowest === highest ? lowest : `${lowest}–${highest}`;
  const playerLevel = minimum === maximum ? `от ${minimum}` : `${minimum}–${maximum}`;
  return `
    <dl class="location-levels">
      <div><dt>${step.baseAreaLevel ? 'Базовый уровень зоны' : 'Уровень зоны'}</dt><dd>${zoneLevel}</dd></div>
      <div>
        <dt><button type="button" class="level-help" data-guide="experience" title="Минимальный уровень персонажа без штрафа за отставание">Персонаж для опыта</button></dt>
        <dd class="player-level">${playerLevel}</dd>
      </div>
    </dl>
  `;
}

function navigationFigure(hint) {
  return `
    <figure class="navigation-map panel" aria-labelledby="navigation-heading">
      <figcaption>
        <div class="map-heading">
          <h2 id="navigation-heading">${guideText(hint.title)}</h2>
          ${hint.original ? `<a href="${escape(hint.original)}" target="_blank" rel="noreferrer">Карта у автора</a>` : ''}
        </div>
        <p>${guideText(hint.caption)}</p>
      </figcaption>
      <div class="map-content">
        <canvas id="navigation-canvas" width="640" height="320" aria-hidden="true"></canvas>
        <ol class="map-legend">
          ${hint.markers.map(({ tone, cue, target, step }, index) => `
            <li>
              <span class="map-marker" style="--marker-color:${mapColors[tone]}" aria-hidden="true">${index + 1}</span>
              <div>
                ${step ? goButton(step, cue, 'text-button map-step-link') : `<strong>${guideText(cue)}</strong>`}
                <span>${guideText(target)}</span>
              </div>
            </li>
          `).join('')}
        </ol>
      </div>
      ${hint.tip ? `<p class="map-tip">${guideText(hint.tip)}</p>` : ''}
    </figure>
  `;
}

function renderStage(position) {
  const { act, step, index } = position;
  const stage = element('stage');
  const atCurrent = run.current === viewing;
  const backToRun = atCurrent ? '' : goButton(run.current, 'К текущему шагу', 'text-button return-to-run');

  if (!step) {
    const remaining = act.rewards.filter(({ id }) => !run.claimed.includes(id));
    const nextAct = acts[acts.indexOf(act) + 1];
    stage.innerHTML = `
      <article class="card panel summary">
        <div class="card-meta"><span>Акт ${act.roman} · ${escape(act.name)}</span>${backToRun}</div>
        <h1 id="stage-title" tabindex="-1">Итоги акта ${act.roman}</h1>
        <p class="task">${remaining.length ? 'Проверь, что осталось забрать.' : 'Все награды из списка отмечены.'}</p>
        ${remaining.length ? `<ul class="summary-list">${remaining.map((reward) => `
          <li>${goButton(reward.step, reward.name, 'text-button')}<span>${escape(benefit(reward))}</span></li>
        `).join('')}</ul>` : ''}
        ${nextAct ? `
          <div class="actions"><button type="button" class="button button-primary" id="next-act"
            data-start="${nextAct.steps[0].id}">Начать акт ${nextAct.roman}</button></div>
        ` : '<p class="muted">Акт IV завершает маршрут этой версии сайта.</p>'}
      </article>${sources(act)}`;
    return;
  }

  const next = act.steps[index + 1];
  const previous = act.steps[index - 1];
  const rewards = act.rewards.filter(({ step: owner }) => owner === step.id);
  const objectives = step.objectives ?? [];
  const standaloneRewards = rewards.filter(({ id }) => !objectives.some(({ reward }) => reward === id));
  const tip = tips[step.tip];
  const hint = navigation[step.navigation];
  const status = Object.hasOwn(stepStatuses, step.kind) ? step.kind : 'required';
  const canSkip = step.kind === 'optional' || step.kind === 'conditional';
  const proceedLabel = run.completed.includes(step.id) ? 'Дальше' : 'Готово, дальше';
  stage.innerHTML = `
    <article class="card panel step-card">
      <div class="card-meta"><span>Акт ${act.roman} · ${escape(act.name)}</span>${backToRun}</div>
      <div class="location-heading">
        <h1 id="stage-title" tabindex="-1">${escape(step.name)}</h1>
        <div class="step-statuses">
          <span class="step-status step-status-${status}">${stepStatuses[status]}</span>
          ${run.completed.includes(step.id) ? '<span class="step-status step-status-done">Шаг пройден</span>' : ''}
        </div>
      </div>
      <div class="location-meta">
        ${locationLevels(step)}
        ${equipmentControls(upgradesByStep.get(step.id))}
      </div>
      <div class="step-main">
        ${step.task ? `<p class="task">${guideText(step.task)}</p>` : ''}
        ${objectives.length ? `<ul class="objective-list" aria-label="Цели в локации">
          ${objectives.map((objective) => objectiveRow(objective, rewards, status)).join('')}
        </ul>` : ''}
        ${step.detail ? `<p class="detail">${guideText(step.detail)}</p>` : ''}
      </div>
      ${standaloneRewards.length ? `<div class="step-rewards">${standaloneRewards.map((reward) => rewardCheck(
        reward, 'step', run.claimed.includes(reward.id),
      )).join('')}</div>` : ''}
      <div class="next-block">
        <p class="next-location"><span>Дальше <span aria-hidden="true">→</span></span>
          <strong>${next ? escape(next.routeLabel ?? next.name) : `Итоги акта ${act.roman}`}</strong>
          ${next?.kind === 'optional' ? '<small>По желанию</small>' : ''}
        </p>
        <div class="actions">
          ${previous ? goButton(previous.id, 'Назад') : ''}
          ${atCurrent && canSkip ? `<button type="button" class="text-button" id="skip-step">${step.kind === 'conditional' ? 'Пропустить, если нет цели' : 'Пропустить'}</button>` : ''}
          <button type="button" class="button button-primary" id="primary-action">${atCurrent ? proceedLabel : 'Сделать текущим'}</button>
        </div>
      </div>
    </article>
    ${hint ? navigationFigure(hint) : ''}
    ${tip ? `<aside class="step-tip">
      <div><strong>${escape(tip.label)}</strong><p>${guideText(tip.summary)}</p></div>
      <button type="button" class="text-button" data-guide="${step.tip}">Подробнее</button>
    </aside>` : ''}
    ${sources(act, hint?.sources)}
  `;
  if (hint) drawNavigationMap(element('navigation-canvas'), hint);
}

function render() {
  const focused = document.activeElement?.id;
  const position = findPosition(viewing);
  renderActs(position, findPosition(run.current));
  renderRoute(position.act);
  renderStage(position);
  renderRewards(position.act);
  element('storage-status').textContent = available
    ? 'Прогресс сохраняется в этом браузере'
    : 'Сохранение недоступно. Отметки действуют до перезагрузки страницы.';
  if (focused) element(focused)?.focus({ preventScroll: true });
}

function navigate(id, replace = false) {
  const position = findPosition(id);
  if (!position) return;
  const actChanged = position.act !== findPosition(viewing).act;
  viewing = id;
  if (location.hash !== `#${id}`) {
    history[replace ? 'replaceState' : 'pushState'](null, '', `#${id}`);
  }
  render();
  if (actChanged) steps.scrollTop = 0;
  const activeStep = element(`route-${viewing}`);
  if (activeStep) {
    const top = activeStep.getBoundingClientRect().top - steps.getBoundingClientRect().top;
    if (top < 0 || top + activeStep.offsetHeight > steps.clientHeight) steps.scrollTop += top;
  }
  element('stage-title').focus();
}

function update(next, force = false) {
  run = next;
  if (available || force) available = writeProgress(browserStorage, run);
}

function showGuide(topicId) {
  guideSearch.value = '';
  for (const [card] of searchableTips) card.open = false;
  guide.showModal();
  filterGuide();
  const topic = element(`topic-${topicId}`);
  if (topic) {
    topic.open = true;
    topic.querySelector('summary').focus({ preventScroll: true });
    topic.scrollIntoView({ block: 'start' });
  }
}

if (!('closedBy' in guide)) {
  const isBackdrop = ({ target, clientX, clientY }) => {
    if (target !== guide) return false;
    const { left, right, top, bottom } = guide.getBoundingClientRect();
    return clientX < left || clientX > right || clientY < top || clientY > bottom;
  };
  let pressedBackdrop = false;
  guide.addEventListener('pointerdown', (event) => { pressedBackdrop = isBackdrop(event); });
  guide.addEventListener('click', (event) => {
    if (pressedBackdrop && isBackdrop(event)) guide.close();
    pressedBackdrop = false;
  });
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const { go, guide: topic, start } = button.dataset;
  if (go) return navigate(go);
  if (topic !== undefined) return showGuide(topic);
  if (start) {
    update({ ...run, current: start });
    return navigate(start);
  }

  const position = findPosition(viewing);
  switch (button.id) {
    case 'toggle-route':
      routeOpen = !routeOpen;
      return render();
    case 'clear-steps':
      update(setActCompleted(run, position.act, false));
      render();
      element('bulk-check').focus();
      return;
    case 'primary-action': {
      if (viewing !== run.current) {
        update({ ...run, current: viewing });
        return render();
      }
      const next = nextPosition(position);
      update(completeStep(run, viewing, next));
      return navigate(next);
    }
    case 'skip-step': {
      const next = nextPosition(position);
      update({ ...run, current: next });
      return navigate(next);
    }
    case 'reset-run':
      reset.returnValue = '';
      return reset.showModal();
  }
});

document.addEventListener('change', ({ target }) => {
  if (target.matches('#bulk-check')) {
    update(setActCompleted(run, findPosition(viewing).act, target.checked));
  } else if (target.matches('[data-reward]')) {
    update(setReward(run, target.dataset.reward, target.checked));
  } else {
    return;
  }
  render();
});

reset.addEventListener('close', () => {
  if (reset.returnValue !== 'reset') return;
  update(newRun(), true);
  navigate(startingStep, true);
});

function followAddress() {
  const id = location.hash.slice(1);
  viewing = findPosition(id) ? id : run.current;
  render();
}

window.addEventListener('popstate', followAddress);
window.addEventListener('hashchange', followAddress);
window.addEventListener('storage', ({ key }) => {
  if (key === storageKey || key === null) {
    ({ run, available } = readProgress(browserStorage));
    render();
  }
});
render();
