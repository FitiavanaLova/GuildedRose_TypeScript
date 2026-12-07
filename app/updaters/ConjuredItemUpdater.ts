import type { Item } from '../gilded-rose';
import { ItemUpdater } from './ItemUpdater';
import { Quality } from './Quality';

export class ConjuredItemUpdater implements ItemUpdater {
  private static readonly NAME_PREFIX = 'Conjured ';

  supports(item: Item): boolean {
    return item.name.startsWith(ConjuredItemUpdater.NAME_PREFIX);
  }

  update(item: Item): void {
    Quality.decreaseBy(item, 2);
    item.sellIn--;

    if (item.sellIn < 0) {
      Quality.decreaseBy(item, 2);
    }
  }
}
