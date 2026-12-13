import type { Card } from '../../types';
import { createCategory } from '../category-utils';

export function createTrainerGalleryVMaxCategory(cards: Card[]) {
  return createCategory(
    'Trainer Gallery (VMax)',
    'Generally quite similar to the normal V and VMax cards, with a different background texture.',
    cards,
  );
}
