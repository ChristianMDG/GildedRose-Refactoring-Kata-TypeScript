import { Item, GildedRose } from '../../app/gilded-rose';

function updateOnce(name: string, sellIn: number, quality: number): Item {
  const app = new GildedRose([new Item(name, sellIn, quality)]);
  app.updateQuality();
  return app.items[0];
}

describe('GildedRose - tests de caractérisation', () => {
  it('a normal item loses one quality point per day', () => {
    const item = updateOnce('+5 Dexterity Vest', 10, 20);

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(19);
  });
});
