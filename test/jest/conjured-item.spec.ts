import { Item, GildedRose } from '@/gilded-rose';

function update(item: Item): Item {
  const gildedRose = new GildedRose([item]);
  gildedRose.updateQuality();

  return item;
}

describe('Conjured items', () => {
  it('degrade twice as fast before sell date', () => {
    const item = update(new Item('Conjured Mana Cake', 10, 10));

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(8);
  });

  it('degrade twice as fast after sell date', () => {
    const item = update(new Item('Conjured Mana Cake', 0, 10));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(6);
  });

  it('never have a negative quality', () => {
    const item = update(new Item('Conjured Mana Cake', 0, 3));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  });

  it('are detected by their name prefix', () => {
    const item = update(new Item('Conjured Leather Boots', 5, 10));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(8);
  });
});
