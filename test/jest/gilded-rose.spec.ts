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

describe('Aged Brie', () => {
  it.each([
    ['gagne 1 de qualité par jour', 10, 20, 9, 21],
    ['ne dépasse jamais 50', 10, 50, 9, 50],
    ['gagne 2 de qualité une fois la date passée', 0, 20, -1, 22],
    ['plafonne à 50 le jour de péremption', 0, 49, -1, 50],
    ['reste à 50 une fois la date passée', 0, 50, -1, 50],
  ])('%s', (_desc, sellIn, quality, expSellIn, expQuality) => {
    const item = updateOnce(BRIE, sellIn, quality);
    expect(item.sellIn).toBe(expSellIn);
    expect(item.quality).toBe(expQuality);
  });
});

describe('Backstage passes - paliers et expiration', () => {
  it.each([
    ['+1 quand il reste plus de 10 jours', 15, 20, 14, 21],
    ['+1 quand il reste exactement 11 jours', 11, 20, 10, 21],
    ['+2 quand il reste 10 jours', 10, 20, 9, 22],
    ['+2 quand il reste 6 jours', 6, 20, 5, 22],
    ['+3 quand il reste 5 jours', 5, 20, 4, 23],
    ['+3 quand il reste 1 jour', 1, 20, 0, 23],
    ['tombe à 0 une fois le concert passé', 0, 20, -1, 0],
  ])('%s', (_desc, sellIn, quality, expSellIn, expQuality) => {
    const item = updateOnce(BACKSTAGE, sellIn, quality);
    expect(item.sellIn).toBe(expSellIn);
    expect(item.quality).toBe(expQuality);
  });
});

describe('Backstage passes - plafond à 50', () => {
  it.each([
    ['palier 10 jours, départ 49', 10, 49, 9, 50],
    ['palier 5 jours, départ 49', 5, 49, 4, 50],
    ['palier 5 jours, départ 48', 5, 48, 4, 50],
    ['loin du concert, départ 50', 15, 50, 14, 50],
  ])('%s', (_desc, sellIn, quality, expSellIn, expQuality) => {
    const item = updateOnce(BACKSTAGE, sellIn, quality);
    expect(item.sellIn).toBe(expSellIn);
    expect(item.quality).toBe(expQuality);
  });
});

describe('Sulfuras', () => {
  it.each([
    ['ne change jamais', 10, 80],
    ['ne change pas à sellIn 0', 0, 80],
    ['ne change pas à sellIn négatif', -1, 80],
  ])('%s', (_desc, sellIn, quality) => {
    const item = updateOnce(SULFURAS, sellIn, quality);
    expect(item.sellIn).toBe(sellIn);
    expect(item.quality).toBe(quality);
  });
});

describe('Conjured (comportement actuel : traité comme un article normal)', () => {
  it('perd 1 de qualité par jour', () => {
    const item = updateOnce(CONJURED, 10, 20);
    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(19);
  });

  it('perd 2 de qualité une fois la date passée', () => {
    const item = updateOnce(CONJURED, 0, 10);
    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(8);
  });
});
