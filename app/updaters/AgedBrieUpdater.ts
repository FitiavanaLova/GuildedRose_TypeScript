import type { Item } from '../gilded-rose';
import { ItemUpdater } from './ItemUpdater';
import { Quality } from './Quality';

export class AgedBrieUpdater implements ItemUpdater {
  supports(item: Item): boolean {
    return item.name === 'Aged Brie';
  }

  update(item: Item): void {
    Quality.increase(item);
    item.sellIn--;

    if (item.sellIn < 0) {
      Quality.increase(item);
    }
  }
}
