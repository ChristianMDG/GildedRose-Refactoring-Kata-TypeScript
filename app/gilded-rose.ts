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
const AGED_BRIE = 'Aged Brie';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const MAX_QUALITY = 50;

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      updateItem(item);
    }
    return this.items;
  }
}

function increaseQuality(item: Item): void {
  if (item.quality < MAX_QUALITY) item.quality += 1;
}

function decreaseQuality(item: Item): void {
  if (item.quality > 0) item.quality -= 1;
}

function updateAgedBrie(item: Item): void {
  item.sellIn -= 1;
  increaseQuality(item);
  if (item.sellIn < 0) increaseQuality(item);
}

function updateBackstage(item: Item): void {
  increaseQuality(item);
  if (item.sellIn < 11) increaseQuality(item);
  if (item.sellIn < 6) increaseQuality(item);
  item.sellIn -= 1;
  if (item.sellIn < 0) item.quality = 0;
}
function updateNormal(item: Item): void {
  item.sellIn -= 1;
  decreaseQuality(item);
  if (item.sellIn < 0) decreaseQuality(item);
}

function updateItem(item: Item): void {
  switch (item.name) {
    case SULFURAS:
      return;
    case AGED_BRIE:
      updateAgedBrie(item);
      return;
    case BACKSTAGE:
      updateBackstage(item);
      return;
    default:
      updateNormal(item);
  }
}
