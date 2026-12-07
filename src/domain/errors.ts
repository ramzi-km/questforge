export class QuestForgeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class DeadCharacterError extends QuestForgeError {}

export class InsufficientManaError extends QuestForgeError {}

export class InvalidActionError extends QuestForgeError {}

export class InventoryEmptyError extends QuestForgeError {}
