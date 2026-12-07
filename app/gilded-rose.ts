import { AgedBrieUpdater } from './updaters/AgedBrieUpdater';
import { BackstagePassUpdater } from './updaters/BackstagePassUpdater';
import { ConjuredItemUpdater } from './updaters/ConjuredItemUpdater';
import { ItemUpdater } from './updaters/ItemUpdater';
import { NormalItemUpdater } from './updaters/NormalItemUpdater';
import { SulfurasUpdater } from './updaters/SulfurasUpdater';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  private updaters: ItemUpdater[];

  constructor(items = [] as Array<Item>, updaters?: ItemUpdater[]) {
    this.items = items;
    this.updaters = updaters ?? [
      new SulfurasUpdater(),
      new AgedBrieUpdater(),
      new BackstagePassUpdater(),
      new ConjuredItemUpdater(),
      new NormalItemUpdater(),
    ];
  }

  updateQuality(): Item[] {
    for (let i = 0; i < this.items.length; i++) {
      this.updateItem(this.items[i]);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    for (const updater of this.updaters) {
      if (updater.supports(item)) {
        updater.update(item);

        return;
      }
    }
  }
}
