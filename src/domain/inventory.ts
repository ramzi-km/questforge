import { Equippable, Usable } from "./item";
import { Character } from "./character";
import { InvalidActionError, InventoryEmptyError } from "./errors";

export type InventoryItem = Usable | Equippable;

export class Inventory {
  private _items: InventoryItem[] = [];

  public add(item: InventoryItem): void {
    this._items.push(item);
  }

  public use(index: number, target: Character): string {
    if (this._items.length === 0) {
      throw new InventoryEmptyError(`${target.name}'s inventory is empty.`);
    }
    if (index < 0 || index >= this._items.length) {
      throw new InvalidActionError(`Invalid slot ${index}.`);
    }

    const item = this._items[index]!;
    if (!("apply" in item)) {
      throw new InvalidActionError(`${item.constructor.name} cannot be used.`);
    }

    this._items.splice(index, 1);
    return item.apply(target);
  }

  public equip(index: number, target: Character): string {
    if (this._items.length === 0) {
      throw new InventoryEmptyError(`${target.name}'s inventory is empty.`);
    }
    if (index < 0 || index >= this._items.length) {
      throw new InvalidActionError(`Invalid slot ${index}.`);
    }

    const item = this._items[index]!;
    if (!("equip" in item)) {
      throw new InvalidActionError(
        `${item.constructor.name} cannot be equipped.`,
      );
    }

    this._items.splice(index, 1);
    return item.equip(target);
  }

  public listItems(): string[] {
    return this._items.map((item) => item.constructor.name);
  }
}
