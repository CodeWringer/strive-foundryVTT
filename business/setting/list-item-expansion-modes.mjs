import { LocalizableConstantEntry } from "../model/domain/const/constant-entry.mjs";

/**
 * Represents a list expansion mode.
 */
export class ListItemExpansionMode extends LocalizableConstantEntry {}

export const LIST_ITEM_EXPANSION_MODES = {
  /** Expand into a separate window. */
  window: new ListItemExpansionMode({
    name: "window",
    localizableName: "system.settings.listItemExpansionMode.window",
  }),
  /** Expand into its parent sheet. Effectively turns the list item into an 'accordion' control. */
  inline: new ListItemExpansionMode({
    name: "inline",
    localizableName: "system.settings.listItemExpansionMode.inline",
  }),
  /** Expand into its parent sheet. Effectively turns the list item into an 'accordion' control. */
  inline_locked: new ListItemExpansionMode({
    name: "inline_locked",
    localizableName: "system.settings.listItemExpansionMode.inline_locked",
  }),
}
