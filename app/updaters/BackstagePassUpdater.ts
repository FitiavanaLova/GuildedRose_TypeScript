import type { Item } from '../gilded-rose';
import { ItemUpdater } from './ItemUpdater';
import { Quality } from './Quality';

export class BackstagePassUpdater implements ItemUpdater {
  supports(item: Item): boolean {
    return item.name === 'Backstage passes to a TAFKAL80ETC concert';
  }

  update(item: Item): void {
    Quality.increase(item);

    if (item.sellIn < 11) {
      Quality.increase(item);
    }

    if (item.sellIn < 6) {
      Quality.increase(item);
    }

    item.sellIn--;

    if (item.sellIn < 0) {
      item.quality = 0;
    }
  }
}
