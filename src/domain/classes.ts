import { Character } from "./character";
import { InsufficientManaError } from "./errors";

export class Warrior extends Character {
  constructor(name: string) {
    super(name, 120, 18);
  }

  public specialAbility(target: Character): string {
    const bonus = Math.floor(this.attackPower * 1.5);
    target.takeDamage(bonus);
    return `${this.name} uses Cleave! ${bonus} damage to ${target.name}`;
  }
}

export class Mage extends Character {
  private _mana: number;
  constructor(name: string) {
    super(name, 80, 10);
    this._mana = 50;
  }

  public specialAbility(target: Character): string {
    const cost = 20;
    if (this._mana < cost) {
      throw new InsufficientManaError(`${this.name} doesn't have enough mana!`);
    }
    this._mana -= cost;
    const damage = this.attackPower * 3;
    target.takeDamage(damage);
    return `${this.name} casts Fireball! ${damage} damage to ${target.name}`;
  }
}

export class Rogue extends Character {
  constructor(name: string) {
    super(name, 90, 14);
  }
  public specialAbility(target: Character): string {
    const crit = this.attackPower * 2;
    target.takeDamage(crit);
    return `${this.name} lands a Backstab! ${crit} critical damage to ${target.name}`;
  }
}

export class Cleric extends Character {
  private _mana: number;
  constructor(name: string) {
    super(name, 100, 8);
    this._mana = 60;
  }

  public specialAbility(target: Character): string {
    const cost = 15;
    if (this._mana < cost) {
      return `${this.name} doesn't have enough mana!`;
    }
    this._mana -= cost;
    const healAmount = this.attackPower * 3;
    target.heal(healAmount);
    return `${this.name} casts Holy Light! Heals ${target.name} for ${healAmount} HP.`;
  }
}

export class Boss extends Character {
  private _mana: number;
  constructor(name: string) {
    super(name, 500, 50);
    this._mana = 500;
  }

  public specialAbility(target: Character): string {
    const cost = 30;
    if (this._mana < cost) {
      return `${this.name} doesn't have enough mana!`;
    }
    this._mana -= cost;
    const damage = this.attackPower * 2;
    target.takeDamage(damage);
    return `${this.name} casts Fire! ${damage} damage to ${target.name}`;
  }
}
