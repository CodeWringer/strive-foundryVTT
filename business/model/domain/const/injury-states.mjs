import { LocalizableConstantEntry } from "./constant-entry.mjs";

/**
 * Represents an injury state. 
 */
export class InjuryState extends LocalizableConstantEntry {}

/**
 * Represents the defined injury states.
 * 
 * @property {InjuryState} active 
 * @property {InjuryState} treated
 * 
 * @constant
 */
export const INJURY_STATES = {
  active: new InjuryState({
    name: "active",
    localizableName: "system.item.injury.state.active",
    icon: "ico ico-injury-state-active"
  }),
  treated: new InjuryState({
    name: "treated",
    localizableName: "system.item.injury.state.treated",
    icon: "ico ico-injury-state-treated"
  }),
};
