import { LocalizableConstantEntry } from "./constant-entry.mjs";

/**
 * Represents a damage type. 
 */
export class DamageType extends LocalizableConstantEntry {}

/**
 * Represents the defined damage types.
 * 
 * @property {DamageType} pure The "pure" damage type.
 * @property {DamageType} acid The "acid" damage type. 
 * @property {DamageType} bleeding The "bleeding" damage type. 
 * @property {DamageType} bludgeoning The "bludgeoning" damage type. 
 * @property {DamageType} burning The "burning" damage type. 
 * @property {DamageType} electrical The "electrical" damage type. 
 * @property {DamageType} freezing The "freezing" damage type. 
 * @property {DamageType} piercing The "piercing" damage type. 
 * @property {DamageType} poison The "poison" damage type. 
 * @property {DamageType} slashing The "slashing" damage type. 
 * 
 * @constant
 */
export const DAMAGE_TYPES = {
  pure: new DamageType({
    name: "pure",
    localizableName: "system.damageType.pure.label",
    localizableAbbreviation: "system.damageType.pure.abbreviation",
    icon: "ico-god-finger-solid"
  }),
  acid: new DamageType({
    name: "acid",
    localizableName: "system.damageType.acid.label",
    localizableAbbreviation: "system.damageType.acid.abbreviation",
    icon: "ico-damage-type-acid-solid"
  }),
  bleeding: new DamageType({
    name: "bleeding",
    localizableName: "system.damageType.bleeding.label",
    localizableAbbreviation: "system.damageType.bleeding.abbreviation",
    icon: "ico-damage-type-bleeding-solid"
  }),
  bludgeoning: new DamageType({
    name: "bludgeoning",
    localizableName: "system.damageType.bludgeoning.label",
    localizableAbbreviation: "system.damageType.bludgeoning.abbreviation",
    icon: "ico-damage-type-bludgeon-solid"
  }),
  burning: new DamageType({
    name: "burning",
    localizableName: "system.damageType.burning.label",
    localizableAbbreviation: "system.damageType.burning.abbreviation",
    icon: "ico-damage-type-burning-solid"
  }),
  electrical: new DamageType({
    name: "electrical",
    localizableName: "system.damageType.electrical.label",
    localizableAbbreviation: "system.damageType.electrical.abbreviation",
    icon: "ico-damage-type-electrical-solid"
  }),
  freezing: new DamageType({
    name: "freezing",
    localizableName: "system.damageType.freezing.label",
    localizableAbbreviation: "system.damageType.freezing.abbreviation",
    icon: "ico-damage-type-freezing-solid"
  }),
  piercing: new DamageType({
    name: "piercing",
    localizableName: "system.damageType.piercing.label",
    localizableAbbreviation: "system.damageType.piercing.abbreviation",
    icon: "ico-damage-type-piercing-solid"
  }),
  poison: new DamageType({
    name: "poison",
    localizableName: "system.damageType.poison.label",
    localizableAbbreviation: "system.damageType.poison.abbreviation",
    icon: "ico-damage-type-poisoning-solid"
  }),
  slashing: new DamageType({
    name: "slashing",
    localizableName: "system.damageType.slashing.label",
    localizableAbbreviation: "system.damageType.slashing.abbreviation",
    icon: "ico-damage-type-slash-solid"
  }),
};
