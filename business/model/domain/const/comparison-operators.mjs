import { LocalizableConstantEntry } from "./constant-entry.mjs";

/**
 * Represents a comparion operator. 
 */
export class ComparisonOperator extends LocalizableConstantEntry {}

/**
 * @constant
 * @property {ComparisonOperator} less_than 
 * @property {ComparisonOperator} less_equals 
 * @property {ComparisonOperator} equals 
 * @property {ComparisonOperator} greater_than 
 * @property {ComparisonOperator} greater_equals 
 */
export const COMPARISON_OPERATORS = {
  less_than: new ComparisonOperator({
    name: "less_than",
    localizableName: "system.general.comparisonOperator.lessThan",
    icon: "ico ico-less-than",
  }),
  less_equals: new ComparisonOperator({
    name: "less_equals",
    localizableName: "system.general.comparisonOperator.lessEquals",
    icon: "ico ico-less-than-equals",
  }),
  equals: new ComparisonOperator({
    name: "equals",
    localizableName: "system.general.comparisonOperator.equals",
    icon: "ico ico-equals",
  }),
  greater_than: new ComparisonOperator({
    name: "greater_than",
    localizableName: "system.general.comparisonOperator.greaterThan",
    icon: "ico ico-greater-than",
  }),
  greater_equals: new ComparisonOperator({
    name: "greater_equals",
    localizableName: "system.general.comparisonOperator.greaterEquals",
    icon: "ico ico-greater-than-equals",
  }),
};
