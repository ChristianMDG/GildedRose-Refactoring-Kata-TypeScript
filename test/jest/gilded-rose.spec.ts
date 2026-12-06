import { Item, GildedRose } from '../../app/gilded-rose';

const BRIE = 'Aged Brie';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const NORMAL = '+5 Dexterity Vest';
const CONJURED = 'Conjured Mana Cake';

function updateOnce(name: string, sellIn: number, quality: number): Item {
  const app = new GildedRose([new Item(name, sellIn, quality)]);
  app.updateQuality();
  return app.items[0];
}

describe('article normal', () => {
  it.each([
    ['perd 1 de qualité par jour', 10, 20, 9, 19],
    ['perd 2 de qualité une fois la date passée', 0, 10, -1, 8],
    ['ne descend jamais sous 0', 5, 0, 4, 0],
    ['ne descend pas sous 0 le jour de péremption', 0, 1, -1, 0],
  ])('%s', (_desc, sellIn, quality, expSellIn, expQuality) => {
    const item = updateOnce(NORMAL, sellIn, quality);
    expect(item.sellIn).toBe(expSellIn);
    expect(item.quality).toBe(expQuality);
  });
});
