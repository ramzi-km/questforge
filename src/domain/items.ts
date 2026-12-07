import { Usable, Equippable } from "./item";
import { Character } from "./character";

export class HealthPotion implements Usable {
  constructor(private readonly _healAmount: number = 25) {}

  public apply(character: Character): string {
    character.heal(this._healAmount);
    return `${character.name} drinks a potion and heals ${this._healAmount} HP!`;
  }
}

export class Weapon implements Equippable {
  constructor(
    public name: string,
    private readonly _bonusAttack: number,
  ) {}

  public equip(character: Character): string {
    character.attackPower += this._bonusAttack;
    return `${character.name} equips ${this.name} (+${this._bonusAttack} ATK)`;
  }
}

export class Armor implements Equippable {
  constructor(
    public name: string,
    private readonly _bonusDefense: number,
  ) {}

  public equip(character: Character): string {
    character.defense += this._bonusDefense;
    return `${character.name} equips ${this.name} (+${this._bonusDefense} DEF)`;
  }
}
