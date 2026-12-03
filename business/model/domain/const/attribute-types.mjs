import { LocalizableConstantEntry } from "./constant-entry.mjs";

/**
 * Represents a character attribute classification (whether it is core, favored, secondary or penalized). 
*/
export class AttributeType extends LocalizableConstantEntry {}

/**
 * A global constant for the Attribute classifications. 
 * 
 * @constant
 * @property {AttributeType} secondary 
 * @property {AttributeType} core 
 * @property {AttributeType} favored 
 * @property {AttributeType} penalized 
 */
export const ATTRIBUTE_TYPES = {
  normal: new AttributeType({
    name: "normal",
    localizableName: "system.domain.attribute.type.normal",
  }),
  core: new AttributeType({
    name: "core",
    localizableName: "system.domain.attribute.type.core",
    icon: "ico ico-buff-themed",
  }),
  favored: new AttributeType({
    name: "favored",
    localizableName: "system.domain.attribute.type.favored",
    icon: "ico ico-buff-themed",
  }),
  penalized: new AttributeType({
    name: "penalized",
    localizableName: "system.domain.attribute.type.penalized",
    icon: "ico ico-debuff-themed",
  }),
};
