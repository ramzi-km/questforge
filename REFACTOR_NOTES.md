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

`Inventory` and item execution depend on the `Usable` and `Equippable` interfaces rather than branching on or hardcoding concrete item classes like `HealthPotion` or `Weapon`. Full constructor/service injection (such as factories, loggers, or save adapters) remains a target for upcoming levels.

**Before**

```typescript
// Coupling inventory/action logic directly to concrete item classes
if (item instanceof HealthPotion) {
  item.apply(target);
} else if (item instanceof Weapon) {
  item.equip(target);
}

```

**After**

```typescript
// Inventory holds Usable | Equippable abstractions and invokes the matching interface contract
export type InventoryItem = Usable | Equippable;

// In Inventory.use(): item is narrowed to Usable and calls item.apply(target)
// In Inventory.equip(): item is narrowed to Equippable and calls item.equip(target)

```