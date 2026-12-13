import type { Card } from '../../types';
import { createCategory } from '../category-utils';

export function createTrainerHoloCategory(cards: Card[]) {
  return createCategory(
    'Trainer Holo',
    'Diagonal gradients overlaying a texture, quite similar to the Ultra Rare cards but generally brighter.',
    cards,
  );
}
