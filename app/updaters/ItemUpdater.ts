import type { Item } from '../gilded-rose';

export interface ItemUpdater {
  supports(item: Item): boolean;

  update(item: Item): void;
}
