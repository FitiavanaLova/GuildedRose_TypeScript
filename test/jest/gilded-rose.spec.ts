import { Item, GildedRose } from '@/gilded-rose';

function update(item: Item): Item {
  const gildedRose = new GildedRose([item]);
  gildedRose.updateQuality();

  return item;
}

describe('Gilded Rose', () => {
  it('should foo', () => {
    const item = update(new Item('foo', 0, 0));

    expect(item.name).toBe('foo');
    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  });

  it('normal item loses one quality before sell date', () => {
    const item = update(new Item('+5 Dexterity Vest', 10, 20));

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(19);
  });

  it('normal item loses two quality after sell date', () => {
    const item = update(new Item('+5 Dexterity Vest', 0, 20));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(18);
  });

  it('normal item quality never becomes negative', () => {
    let item = update(new Item('+5 Dexterity Vest', 5, 1));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(0);

    item = update(new Item('+5 Dexterity Vest', 0, 1));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  });

  it('aged brie gains one quality before sell date', () => {
    const item = update(new Item('Aged Brie', 2, 0));

    expect(item.sellIn).toBe(1);
    expect(item.quality).toBe(1);
  });

  it('aged brie gains two quality after sell date', () => {
    const item = update(new Item('Aged Brie', 0, 0));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(2);
  });

  it('aged brie quality never exceeds fifty', () => {
    let item = update(new Item('Aged Brie', 5, 50));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(50);

    item = update(new Item('Aged Brie', 0, 49));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(50);
  });

  it('sulfuras never changes', () => {
    let item = update(new Item('Sulfuras, Hand of Ragnaros', 10, 80));

    expect(item.sellIn).toBe(10);
    expect(item.quality).toBe(80);

    item = update(new Item('Sulfuras, Hand of Ragnaros', -1, 80));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(80);
  });

  it('backstage pass gains one quality when more than ten days remain', () => {
    const item = update(new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20));

    expect(item.sellIn).toBe(14);
    expect(item.quality).toBe(21);
  });

  it('backstage pass gains two quality when ten days or less remain', () => {
    let item = update(new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20));

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(22);

    item = update(new Item('Backstage passes to a TAFKAL80ETC concert', 6, 20));

    expect(item.sellIn).toBe(5);
    expect(item.quality).toBe(22);
  });

  it('backstage pass gains three quality when five days or less remain', () => {
    let item = update(new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(23);

    item = update(new Item('Backstage passes to a TAFKAL80ETC concert', 1, 20));

    expect(item.sellIn).toBe(0);
    expect(item.quality).toBe(23);
  });

  it('backstage pass loses all quality after concert', () => {
    const item = update(new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  });

  it('backstage pass quality never exceeds fifty', () => {
    let item = update(new Item('Backstage passes to a TAFKAL80ETC concert', 10, 49));

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(50);

    item = update(new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(50);
  });
});
