import type { Item } from '../gilded-rose';
import { ItemUpdater } from './ItemUpdater';

export class SulfurasUpdater implements ItemUpdater {
  supports(item: Item): boolean {
    return item.name === 'Sulfuras, Hand of Ragnaros';
  }

  update(item: Item): void {
    // Sulfuras is legendary: neither its quality nor its sell-in date changes.
  }
}
