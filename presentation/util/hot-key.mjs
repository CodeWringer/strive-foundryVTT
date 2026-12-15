import { ValidationUtil } from "../../common/util/validation-utility.mjs";
import { KeyCode, ModifierKeyCode } from "./keyboard/key-codes.mjs";

/**
 * Defines a hot-key. 
 */
export default class HotKey {
  /**
   * @param {Object} args 
   * @param {String} args.selector CSS selector to identify the hot-keyed element with. 
   * @param {Array<KeyCode> | undefined} args.keyCodes
   * * see `KEY_CODES`
   * @param {ModifierKeyCode | undefined} args.modifier
   * * see `MODIFIER_KEY_CODES`
   * @param {Function<void> | undefined} args.handler
   */
  constructor(args = {}) {
    ValidationUtil.validateOrThrow(args, ["selector"]);

    this.selector = args.selector;
    this.keyCodes = args.keyCodes ?? [];
    this.modifier = args.modifier;
    this.handler = args.handler ?? (() => {});
  }
}
