import { LocalizableConstantEntry } from "./constant-entry.mjs";

/**
 * Represents a (chat message) visibility mode. 
 */
export class VisibilityMode extends LocalizableConstantEntry {}

/**
 * Represents all system-defined visibility modes. 
 * 
 * @property {VisibilityMode} public Visible to everyone. 
 * @property {VisibilityMode} self Only visible to the user themself. 
 * @property {VisibilityMode} gm Only visible to the user themself and 
 * all game master users. 
 * 
 * @constant
 */
export const VISIBILITY_MODES = {
  public: new VisibilityMode({
    name: "public",
    localizableName: "system.general.messageVisibility.public"
  }),
  self: new VisibilityMode({
    name: "self",
    localizableName: "system.general.messageVisibility.self"
  }),
  gm: new VisibilityMode({
    name: "gm",
    localizableName: "system.general.messageVisibility.gm"
  }),
};
