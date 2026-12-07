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

  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly MAX_QUALITY = 50;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Item[] {
    for (let i = 0; i < this.items.length; i++) {
      this.updateItem(this.items[i]);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    if (item.name === GildedRose.SULFURAS) {
      return;
    }

    if (item.name === GildedRose.AGED_BRIE) {
      this.updateAgedBrie(item);

      return;
    }

    if (item.name === GildedRose.BACKSTAGE_PASS) {
      this.updateBackstagePass(item);

      return;
    }

    this.updateNormalItem(item);
  }

  private updateNormalItem(item: Item): void {
    this.decreaseQuality(item);
    this.advanceSellIn(item);

    if (item.sellIn < 0) {
      this.decreaseQuality(item);
    }
  }

  private updateAgedBrie(item: Item): void {
    this.increaseQuality(item);
    this.advanceSellIn(item);

    if (item.sellIn < 0) {
      this.increaseQuality(item);
    }
  }

  private updateBackstagePass(item: Item): void {
    this.increaseQuality(item);

    if (item.sellIn < 11) {
      this.increaseQuality(item);
    }

    if (item.sellIn < 6) {
      this.increaseQuality(item);
    }

    this.advanceSellIn(item);

    if (item.sellIn < 0) {
      item.quality = 0;
    }
  }

  private advanceSellIn(item: Item): void {
    item.sellIn--;
  }

  private increaseQuality(item: Item): void {
    if (item.quality < GildedRose.MAX_QUALITY) {
      item.quality++;
    }
  }

  private decreaseQuality(item: Item): void {
    if (item.quality > 0) {
      item.quality--;
    }
  }
}
