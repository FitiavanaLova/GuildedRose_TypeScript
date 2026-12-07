import { ItemUpdaterRegistry } from './updaters/ItemUpdaterRegistry';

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

  private updaters: ItemUpdaterRegistry;

  constructor(items = [] as Array<Item>, updaters?: ItemUpdaterRegistry) {
    this.items = items;
    this.updaters = updaters ?? ItemUpdaterRegistry.withDefaults();
  }

  updateQuality(): Item[] {
    for (let i = 0; i < this.items.length; i++) {
      this.updaters.update(this.items[i]);
    }

    return this.items;
  }
}
