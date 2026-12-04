import { equipment, equipmentReview } from './data/equipment.js';

export function equipmentControls(upgrades = {}) {
  return `
    <div class="equipment-controls" role="group" aria-label="Улучшения экипировки">
      ${Object.entries(equipment).map(([id, { title }]) => `
        <button type="button" id="equipment-${id}" class="button equipment-button${upgrades[id] ? ' has-upgrade' : ''}"
          data-equipment aria-controls="equipment-${id}-panel" aria-expanded="false"
          aria-label="${title}${upgrades[id] ? ' · ориентир для улучшения' : ''}">
          <img src="./assets/equipment-${id}.png" width="24" height="24" alt="">
        </button>`).join('')}
      ${Object.entries(equipment).map(([id, { title, levelLabel, valueLabel, source, tiers }]) => `
        <section class="equipment-panel panel" id="equipment-${id}-panel" aria-labelledby="equipment-${id}-title" hidden>
          <h2 id="equipment-${id}-title">${title}</h2>
          <table class="equipment-tiers">
            <thead><tr><th scope="col">${levelLabel}</th><th scope="col">${valueLabel}</th></tr></thead>
            <tbody>${tiers.map(([level, value]) => `
              <tr${level === upgrades[id] ? ' class="equipment-tier-current"' : ''}>
                <th scope="row">${id === 'flask' && level === 1 ? 'Старт' : level}</th>
                <td>${value}${level === upgrades[id] ? '<span class="sr-only"> · ориентир для этой зоны</span>' : ''}</td>
              </tr>`).join('')}</tbody>
          </table>
          <p class="equipment-note">${id === 'flask' ? 'Ступени одинаковы для Life Flask и Mana Flask.' : 'Обычные модификаторы скорости на ботинках.'}</p>
          ${upgrades[id] ? `<p class="equipment-note">Подсветка по маршруту. Сверь ${id === 'flask' ? 'уровень персонажа' : 'уровень предмета в игре'}.</p>` : ''}
          <p class="equipment-note"><a href="${source}" target="_blank" rel="noreferrer">Данные PoE2DB</a> · ${equipmentReview.patch}</p>
        </section>`).join('')}
    </div>`;
}

export function enableEquipmentControls(stage) {
  const openButton = () => stage.querySelector('[data-equipment][aria-expanded="true"]');

  function show(button, pinned = false) {
    const previous = openButton();
    if (previous && previous !== button) {
      previous.setAttribute('aria-expanded', 'false');
      previous.removeAttribute('data-pinned');
      document.getElementById(previous.getAttribute('aria-controls')).hidden = true;
    }
    if (button) {
      button.setAttribute('aria-expanded', 'true');
      button.toggleAttribute('data-pinned', pinned);
      document.getElementById(button.getAttribute('aria-controls')).hidden = false;
    }
  }

  stage.addEventListener('pointerover', ({ target, pointerType }) => {
    const button = target.closest('[data-equipment]');
    if (button && pointerType === 'mouse' && !openButton()?.hasAttribute('data-pinned')) show(button);
  });
  stage.addEventListener('pointerout', ({ target, relatedTarget, pointerType }) => {
    const row = target.closest('.location-meta');
    if (pointerType === 'mouse' && row && !row.contains(relatedTarget)
      && !openButton()?.hasAttribute('data-pinned') && !row.contains(document.activeElement)) show(null);
  });

  stage.addEventListener('focusin', ({ target }) => {
    if (target.matches('[data-equipment]:focus-visible') && !openButton()?.hasAttribute('data-pinned')) show(target);
  });
  stage.addEventListener('focusout', ({ target, relatedTarget }) => {
    const row = target.closest('.location-meta');
    if (row && !row.contains(relatedTarget)) show(null);
  });
  stage.addEventListener('click', ({ target }) => {
    const button = target.closest('[data-equipment]');
    if (button) show(button.hasAttribute('data-pinned') ? null : button, true);
  });

  document.addEventListener('pointerdown', ({ target }) => {
    if (!target.closest('.equipment-controls')) show(null);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const button = openButton();
    if (!button) return;
    if (button.parentElement.contains(document.activeElement)) button.focus({ preventScroll: true });
    show(null);
  });
}
