import { Character } from "./character";

export interface Usable {
  apply(character: Character): string;
}

export interface Equippable {
  equip(character: Character): string;
}
