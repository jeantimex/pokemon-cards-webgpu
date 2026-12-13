import type { CardLibrary } from '../effects/library';
import type { Card } from '../types';

function normalize(value: string) {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

export function createCardSearch(
  library: CardLibrary,
  select: (card: Card, category: string) => Promise<void>,
) {
  // Index each printing separately so regular and reverse cards remain selectable.
  const entries = library.categoryNames
    .flatMap((category) =>
      library.categories[category].map((card) => ({
        card,
        category,
        name: normalize(card.name),
        id: normalize(card.id),
        effect: normalize(category),
        rarity: normalize(card.rarity),
      })),
    )
    .sort((a, b) => a.card.name.localeCompare(b.card.name));

  const element = document.createElement('div');
  element.className = 'card-search';
  const input = document.createElement('input');
  input.type = 'search';
  input.placeholder = 'Search all cards by name, ID or effect';
  input.setAttribute('aria-label', 'Search all cards');
  const status = document.createElement('div');
  status.setAttribute('role', 'status');
  const results = document.createElement('div');
  results.className = 'card-results';
  element.append(input, status, results);

  function clear() {
    input.value = '';
    results.replaceChildren();
    status.textContent = '';
  }

  input.addEventListener('input', () => {
    const query = input.value.trim();
    const terms = query.split(/\s+/).map(normalize).filter(Boolean);
    const exact = normalize(query);
    results.replaceChildren();
    if (!query) return clear();
    const matches = entries.filter(
      ({ name, id, effect, rarity }) =>
        terms.length &&
        terms.every(
          (term) =>
            name.includes(term) ||
            id.includes(term) ||
            effect.includes(term) ||
            rarity.includes(term),
        ),
    );
    const priority = (item: (typeof entries)[number]) =>
      item.id === exact || item.name === exact ? 0 : 1;
    matches.sort((a, b) => priority(a) - priority(b));
    status.textContent = matches.length
      ? `${matches.length} ${matches.length === 1 ? 'match' : 'matches'}`
      : 'No matching cards';
    for (const { card, category } of matches) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = card.name;
      const detail = document.createElement('small');
      detail.textContent = `${card.id} · ${category}`;
      button.append(detail);
      button.onclick = () => {
        input.focus();
        void select(card, category);
      };
      results.append(button);
    }
    results.scrollTop = 0;
  });

  element.addEventListener('keydown', (event) => {
    if (event.isComposing) return;
    const target = event.target as HTMLElement;
    if (event.key === 'Escape') {
      clear();
      input.focus();
    } else if (event.key === 'Enter' && target === input) {
      results.querySelector('button')?.click();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const next =
        event.key === 'ArrowDown'
          ? target === input
            ? results.firstElementChild
            : target.nextElementSibling
          : target === input
            ? results.lastElementChild
            : (target.previousElementSibling ?? input);
      if (next instanceof HTMLElement) next.focus();
    } else return;
    event.preventDefault();
  });
  return { element, clear };
}
