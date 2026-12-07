import { Warrior, Mage } from "./domain/classes";
import { QuestForgeError, InsufficientManaError, InventoryEmptyError, InvalidActionError } from "./domain/errors";

const mage = new Mage("Sylla");
const warrior = new Warrior("Bram");

try {
  mage.specialAbility(warrior);
  mage.specialAbility(warrior);
  mage.specialAbility(warrior); // Fails once mana drops below 20
} catch (error: unknown) {
  if (error instanceof InsufficientManaError) {
    console.warn(`[Mana Warning] ${error.message}`);
  } else if (error instanceof InventoryEmptyError) {
    console.warn(`[Bag Empty] ${error.message}`);
  } else if (error instanceof InvalidActionError) {
    console.warn(`[Invalid Slot] ${error.message}`);
  } else if (error instanceof QuestForgeError) {
    console.error(`[Game Error] ${error.message}`);
  } else {
    // Rethrow unexpected programming bugs instead of hiding them
    throw error;
  }
}
