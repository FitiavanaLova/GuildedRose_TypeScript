import type { Item } from '../gilded-rose';

export class Quality {
  private static readonly MIN = 0;

  private static readonly MAX = 50;

  static increase(item: Item): void {
    if (item.quality < Quality.MAX) {
      item.quality++;
    }
  }

  static decrease(item: Item): void {
    Quality.decreaseBy(item, 1);
  }

  static decreaseBy(item: Item, amount: number): void {
    if (item.quality > Quality.MIN) {
      item.quality = Math.max(Quality.MIN, item.quality - amount);
    }
  }
}
