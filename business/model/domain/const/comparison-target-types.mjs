import { LocalizableConstantEntry } from "./constant-entry.mjs";

/**
 * A technical comparison type for use in graded effects. 
 */
export class ComparisonTargetType extends LocalizableConstantEntry {}

/**
 * @constant
 * @property {ComparisonTargetType} hit Requires no additional data. 
 * @property {ComparisonTargetType} attribute Requires an at-reference pointing 
 * at an Attribute. 
 */
export const COMPARISON_TARGET_TYPES = {
  hit: new ComparisonTargetType({
    name: "hit",
    localizableName: "system.general.comparisonTargetType.hit",
  }),
  attribute: new ComparisonTargetType({
    name: "attribute",
    localizableName: "system.general.comparisonTargetType.attribute",
  }),
};
