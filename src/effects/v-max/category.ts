import type { Card } from '../../types';
import { createCategory } from '../category-utils';

export function createVMaxCategory(cards: Card[]) {
  return createCategory(
    'VMax',
    'The gradient effect of Pokemon VMax is more subtle, using a larger background gradient which moves more slowly.',
    cards,
  );
}
