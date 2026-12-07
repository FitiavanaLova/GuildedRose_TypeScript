import { Item, GildedRose } from '@/gilded-rose';
import { ItemUpdater } from '@/updaters/ItemUpdater';
import { ItemUpdaterRegistry } from '@/updaters/ItemUpdaterRegistry';
import { NormalItemUpdater } from '@/updaters/NormalItemUpdater';

describe('ItemUpdaterRegistry', () => {
  it('accepts a custom updater without changing GildedRose', () => {
    const customUpdater: ItemUpdater = {
      supports: (item: Item) => item.name === 'Mythril Sword',
      update: (item: Item) => {
        item.quality = 100;
        item.sellIn = 99;
      },
    };

    const items = [new Item('Mythril Sword', 5, 10)];
    const registry = new ItemUpdaterRegistry([customUpdater, new NormalItemUpdater()]);

    (new GildedRose(items, registry)).updateQuality();

    expect(items[0].sellIn).toBe(99);
    expect(items[0].quality).toBe(100);
  });
});
