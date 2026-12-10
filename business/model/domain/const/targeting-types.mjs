import { LocalizableConstantEntry } from "./constant-entry.mjs";

/**
 * Represents an attack's targeting type. 
 */
export class TargetingType extends LocalizableConstantEntry {}

/**
 * Represents the defined attack types.
 * 
 * @property {TargetingType} none
 * @property {TargetingType} singleTarget
 * @property {TargetingType} areaOfEffect
 * @property {TargetingType} multipleSingleTarget
 * 
 * @constant
 */
export const TARGETING_TYPES = {
  none: new TargetingType({
    name: "none",
    localizableName: "system.targetingType.none",
    icon: "ico ico-crossed-circle",
  }),
  singleTarget: new TargetingType({
    name: "singleTarget",
    localizableName: "system.targetingType.singleTarget",
    icon: "ico ico-targeting-type-single",
  }),
  areaOfEffect: new TargetingType({
    name: "areaOfEffect",
    localizableName: "system.targetingType.areaOfEffect",
    icon: "ico ico-targeting-type-aoe",
  }),
  multipleSingleTarget: new TargetingType({
    name: "multipleSingleTarget",
    localizableName: "system.targetingType.multipleSingleTarget",
    icon: "ico ico-targeting-type-multi",
  }),
};
