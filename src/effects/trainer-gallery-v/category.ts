import type { Card } from '../../types';
import { createCategory } from '../category-utils';

export function createTrainerGalleryVCategory(cards: Card[]) {
  return createCategory(
    'Trainer Gallery (V)',
    'Generally quite similar to the normal V and VMax cards, with a different background texture.',
    cards,
  );
}
