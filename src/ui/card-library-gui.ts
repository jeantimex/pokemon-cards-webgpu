import { createCardSearch } from './card-search';
import { GUI } from 'lil-gui';
import type { Card } from '../types';
import type { CardLibrary } from '../effects/library';

interface CardLibraryGuiOptions {
  cardLibrary: CardLibrary;
  cards: Card[];
  initialCategory: string;
  initialCardId: string;
  onShowCssChange: (visible: boolean) => void;
  onCardChange: (card: Card, categoryName: string, upscale: boolean) => Promise<void> | void;
  onSelectionChange?: (card: Card, categoryName: string) => void;
}

export function setupCardLibraryGui({
  cardLibrary,
  cards,
  initialCategory,
  initialCardId,
  onShowCssChange,
  onCardChange,
  onSelectionChange,
}: CardLibraryGuiOptions) {
  const gui = new GUI({ title: 'Card Library' });
  gui.close();

  const guiState = {
    category: cardLibrary.categoryNames.includes(initialCategory)
      ? initialCategory
      : cardLibrary.initialCategory,
    showCss: import.meta.env.DEV,
    upscale: true,
    activeId: initialCardId,
  };

  onShowCssChange(guiState.showCss);

  const descEl = document.createElement('div');
  descEl.className = 'gui-description';

  const getCardMap = (cat: string) => {
    return Object.fromEntries(
      cardLibrary.categories[cat].map((c) => [`${c.name} (${c.id})`, c.id]),
    );
  };

  const setSelection = async (card: Card, categoryName: string) => {
    search.clear();
    guiState.category = categoryName;
    typeController.updateDisplay();
    guiState.activeId = card.id;
    descEl.textContent = cardLibrary.descriptions[categoryName];
    cardDropdown.options(getCardMap(categoryName));
    cardDropdown.updateDisplay();
    onSelectionChange?.(card, categoryName);
    upscaleController.enable(!!card.images.upscaled);
    await onCardChange(card, categoryName, guiState.upscale);
  };

  const typeController = gui
    .add(guiState, 'category', cardLibrary.categoryNames)
    .name('Type')
    .onChange(async (cat: string) => {
      const group = cardLibrary.categories[cat];
      if (group.length > 0) {
        await setSelection(group[0], cat);
      }
    });

  const search = createCardSearch(cardLibrary, setSelection);
  typeController.domElement.before(search.element);
  typeController.domElement.after(descEl);
  descEl.textContent = cardLibrary.descriptions[guiState.category];

  const cardDropdown = gui
    .add(guiState, 'activeId', getCardMap(guiState.category))
    .name('Select Card')
    .onChange(async (id: string) => {
      const card = cards.find((c) => c.id === id);
      if (card) {
        await setSelection(card, guiState.category);
      }
    });

  gui.add(guiState, 'showCss').name('Show CSS').onChange(onShowCssChange);

  const upscaleController = gui
    .add(guiState, 'upscale')
    .name('4\u00d7 AI Upscale')
    .onChange(async () => {
      const card = cards.find((c) => c.id === guiState.activeId);
      if (card) await onCardChange(card, guiState.category, guiState.upscale);
    });

  const initialCard =
    cardLibrary.categories[guiState.category].find((card) => card.id === initialCardId) ??
    cardLibrary.categories[guiState.category][0];

  if (initialCard) {
    guiState.activeId = initialCard.id;
    void setSelection(initialCard, guiState.category);
  }
}
