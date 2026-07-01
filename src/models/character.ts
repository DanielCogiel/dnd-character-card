/** Atrybuty bazowe (Ability Scores) */
export type AbilityName =
  | "strength"
  | "dexterity"
  | "constitution"
  | "intelligence"
  | "wisdom"
  | "charisma";

export interface AbilityScores {
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
}

/** Umiejętności (Skills) — 18 umiejętności z arkusza 5E */
export type SkillName =
  | "acrobatics"
  | "animalHandling"
  | "arcana"
  | "athletics"
  | "deception"
  | "history"
  | "insight"
  | "intimidation"
  | "investigation"
  | "medicine"
  | "nature"
  | "perception"
  | "performance"
  | "persuasion"
  | "religion"
  | "sleightOfHand"
  | "stealth"
  | "survival";

export type ProficiencyLevel = "none" | "proficient" | "expertise";

export type SkillProficiencies = Record<SkillName, ProficiencyLevel>;

export type SavingThrowProficiencies = Record<AbilityName, boolean>;

/** Dane identyfikacyjne i tło postaci (górna sekcja arkusza) */
export interface CharacterIdentity {
  name: string;
  playerName: string;
  race: string;
  subrace: string;
  class: string;
  level: number;
  background: string;
  alignment: string;
  experience: number;
}

/** Rzuty obronne na śmierć (Death Saves) */
export interface DeathSaves {
  successes: number;
  failures: number;
}

/** Statystyki bojowe — AC, HP, inicjatywa, szybkość, kości życia */
export interface CombatStats {
  armorClass: number;
  initiative: number;
  speed: number;
  hitPointMaximum: number;
  currentHitPoints: number;
  temporaryHitPoints: number;
  hitDice: string;
  deathSaves: DeathSaves;
}

/** Premia do biegłości, inspiracja, pasywna Percepcja */
export interface ProficiencyInfo {
  bonus: number;
  inspiration: boolean;
  passivePerception: number;
}

/** Pojedynczy atak (Attacks & Spellcasting) */
export interface Attack {
  name: string;
  attackBonus: string;
  damage: string;
}

/** Waluta — CP, SP, EP, GP, PP */
export interface Currency {
  cp: number;
  sp: number;
  ep: number;
  gp: number;
  pp: number;
}

/** Ekwipunek i dodatkowe biegłości / języki */
export interface Equipment {
  items: string;
  otherProficienciesAndLanguages: string;
}

/** Cechy, zdolności rasowe i klasowe */
export interface CharacterFeatures {
  featuresAndTraits: string;
  additionalFeaturesAndTraits: string;
}

/** Osobowość postaci — cechy, ideały, więzi, wady */
export interface Personality {
  traits: string;
  ideals: string;
  bonds: string;
  flaws: string;
}

/** Wygląd fizyczny postaci */
export interface CharacterAppearance {
  age: string;
  height: string;
  weight: string;
  eyes: string;
  hair: string;
  skin: string;
  description: string;
  symbol: string;
}

/** Historia, skarb i sojusznicy */
export interface CharacterStory {
  backstory: string;
  treasure: string;
  alliesAndOrganizations: string;
}

/** Pojedyncze zaklęcie */
export interface Spell {
  name: string;
  level: number;
  prepared: boolean;
}

/** Sloty zaklęć na dany poziom (1–9) */
export interface SpellSlotLevel {
  total: number;
  expended: number;
}

/** Sekcja rzucania zaklęć (strona 3 arkusza) */
export interface Spellcasting {
  class: string;
  ability: AbilityName;
  spellSaveDc: number;
  spellAttackBonus: number;
  cantrips: Spell[];
  spells: Spell[];
  slots: Record<number, SpellSlotLevel>;
}

/** Pełna karta postaci D&D 5E */
export interface Character {
  identity: CharacterIdentity;
  abilities: AbilityScores;
  combat: CombatStats;
  proficiency: ProficiencyInfo;
  savingThrows: SavingThrowProficiencies;
  skills: SkillProficiencies;
  attacks: Attack[];
  currency: Currency;
  equipment: Equipment;
  features: CharacterFeatures;
  personality: Personality;
  appearance: CharacterAppearance;
  story: CharacterStory;
  spellcasting?: Spellcasting;
}
