import { ChatUtil } from "./chat-utility.mjs";
import { ChoicesUtil } from "./choices-utility.mjs";
import ClipboardHandler from "./clipboard-handler.mjs";
import HandlebarsWrapper from "./handlebars-wrapper.mjs";
import { KEY_CODES, MODIFIER_KEY_CODES } from "./keyboard/key-codes.mjs";
import { KEYBOARD } from "./keyboard/keyboard.mjs";
import { SheetUtil } from "./sheet-utility.mjs";

/**
 * Wraps the `presentation.util` module. 
 */
export const util = {
  keyboard: {
    KEY_CODES: KEY_CODES,
    MODIFIER_KEY_CODES: MODIFIER_KEY_CODES,
    KEYBOARD: KEYBOARD,
  },
  ClipboardHandler: ClipboardHandler,
  HandlebarsWrapper: HandlebarsWrapper,
  sheet: SheetUtil,
  chat: ChatUtil,
  choices: ChoicesUtil,
  /**
   * Initialization to be called during the system's "ready" hook. 
   */
  ready: () => {
    KEYBOARD.init();
  },
  setup: () => {
    // Initialize global Handlebars helpers and partials.
    HandlebarsWrapper.initHandlebarsHelpers();
  },
};
