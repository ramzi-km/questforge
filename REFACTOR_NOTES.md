# REFACTOR_NOTES.md — Level 8 (QuestForge)

## S — Single Responsibility Principle

Domain classes manage combat state and rules; `play.ts` handles output instead of logging inside domain methods.

**Before**

```typescript
public specialAbility(target: Character): void {
  const cost = 20;
  if (this.mana < cost) {
    throw new InsufficientManaError(`${this.name} needs ${cost} mana, has ${this.mana}`);
  }
  this.mana -= cost;
  target.takeDamage(this.attackPower * 3);
  console.log(`${this.name} casts Fireball!`);
}

```

**After**

```typescript
public specialAbility(target: Character): string {
  const cost = 20;
  if (this.mana < cost) {
    throw new InsufficientManaError(`${this.name} needs ${cost} mana, has ${this.mana}`);
  }
  this.mana -= cost;
  const damage = this.attackPower * 3;
  target.takeDamage(damage);
  return `${this.name} casts Fireball for ${damage} damage to ${target.name}!`;
}

```

## O — Open/Closed Principle

New `Usable` / `Equippable` items and `Character` subclasses extend behavior without modifying existing battle or inventory loops.

**Before**

```typescript
if (itemType === "potion") {
  target.heal(25);
} else if (itemType === "sword") {
  target.attackPower += 10;
}

```

**After**

```typescript
export class HealthPotion implements Usable {
  constructor(private readonly healAmount: number = 25) {}

  public apply(character: Character): string {
    character.heal(this.healAmount);
    return `${character.name} heals ${this.healAmount} HP!`;
  }
}

```

## L — Liskov Substitution Principle

Every `Character` subclass obeys `isAlive` and `takeDamage` / `heal` rules so any `Character` works anywhere a `Character` is expected.

**Before**

```typescript
public attack(target: Character): void {
  target.takeDamage(this.attackPower);
}

```

**After**

```typescript
public attack(target: Character): void {
  if (!this.isAlive) {
    throw new DeadCharacterError(`${this.name} is dead and cannot act.`);
  }
  target.takeDamage(this.attackPower);
}

```

## I — Interface Segregation Principle

Split `Item` into `Usable` (`apply`) and `Equippable` (`equip`) so `HealthPotion` only implements `apply` and `Weapon` only implements `equip`.

**Before**

```typescript
export interface Item {
  apply(character: Character): string;
  equip(character: Character): string;
}

```

**After**

```typescript
export interface Usable {
  apply(character: Character): string;
}

export interface Equippable {
  equip(character: Character): string;
}

```

## D — Dependency Inversion Principle

Callers and battle helpers depend on `Usable` or `Equippable` abstractions rather than hardcoding concrete item creation inside action logic.

**Before**

```typescript
public drinkPotion(hero: Character): string {
  const potion = new HealthPotion(25);
  return potion.apply(hero);
}

```

**After**

```typescript
public useConsumable(item: Usable, target: Character): string {
  return item.apply(target);
}

```