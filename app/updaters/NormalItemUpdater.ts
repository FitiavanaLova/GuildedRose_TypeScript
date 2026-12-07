import type { Item } from '../gilded-rose';
import { ItemUpdater } from './ItemUpdater';
import { Quality } from './Quality';

export class NormalItemUpdater implements ItemUpdater {
  supports(item: Item): boolean {
    return true;
  }

  update(item: Item): void {
    Quality.decrease(item);
    item.sellIn--;

    if (item.sellIn < 0) {
      Quality.decrease(item);
    }
  }
}
