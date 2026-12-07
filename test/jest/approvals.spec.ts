import { Item, GildedRose } from '@/gilded-rose';

function legacyItems(): Item[] {
  return [
    new Item('+5 Dexterity Vest', 10, 20),
    new Item('Aged Brie', 2, 0),
    new Item('Elixir of the Mongoose', 5, 7),
    new Item('Sulfuras, Hand of Ragnaros', 0, 80),
    new Item('Sulfuras, Hand of Ragnaros', -1, 80),
    new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', 10, 49),
    new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49),
  ];
}

function renderThirtyDays(items: Item[]): string {
  const gildedRose = new GildedRose(items);
  let output = 'OMGHAI!\n';

  for (let day = 0; day < 30; day++) {
    output += `-------- day ${day} --------\n`;
    output += 'name, sellIn, quality\n';
    for (const item of items) {
      output += `${item.name}, ${item.sellIn}, ${item.quality}\n`;
    }
    output += '\n';
    gildedRose.updateQuality();
  }

  return output;
}

describe('Gilded Rose Approval', () => {
  it('should foo', () => {
    const gildedRose = new GildedRose([new Item('foo', 0, 0)]);
    const items = gildedRose.updateQuality();

    expect(items).toMatchSnapshot();
  });

  it('should thirtyDays', () => {
    expect(renderThirtyDays(legacyItems())).toMatchSnapshot();
  });

  it('should legacy combinations', () => {
    const names = [
      '+5 Dexterity Vest',
      'Aged Brie',
      'Elixir of the Mongoose',
      'Sulfuras, Hand of Ragnaros',
      'Backstage passes to a TAFKAL80ETC concert',
    ];
    const sellIns = [-2, -1, 0, 1, 2, 5, 6, 10, 11, 12];
    const qualities = [0, 1, 2, 25, 49, 50, 80];
    let output = '';

    for (const name of names) {
      for (const sellIn of sellIns) {
        for (const quality of qualities) {
          const items = [new Item(name, sellIn, quality)];
          (new GildedRose(items)).updateQuality();
          const item = items[0];
          output += `${name}, ${sellIn}, ${quality} => ${item.sellIn}, ${item.quality}\n`;
        }
      }
    }

    expect(output).toMatchSnapshot();
  });
});
