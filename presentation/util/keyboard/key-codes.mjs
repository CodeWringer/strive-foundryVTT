import { LocalizableConstantEntry } from "../../../business/model/domain/const/constant-entry.mjs"

/**
 * Represents a character attribute. 
 */
export class KeyCode extends LocalizableConstantEntry {
  /**
   * @param {Object} args 
   * @param {String} args.name Internal name. This is how the `ConstantEntry` 
   * can be uniquely identified. 
   * 
   * @param {String} args.localizableName Localization key. 
   * E.g. `"system.a.b.c"`
   * @param {String | undefined} args.icon A CSS class or HTML literal. 
   * E.g. `"fas fa-trash"`, e.g. `"<i class="ico my-ico"></i>"`
   * 
   * @param {Number} args.value Key-code. 
   */
  constructor(args = {}) {
    super(args);
    this.value = args.value;
  }
}

/**
 * Represents key codes. 
 * @constant
 */
export const KEY_CODES = {
  enter: new KeyCode({
    name: "enter",
    localizableName: "system.keyCode.enter",
    value: 13,
  }),
  escape: new KeyCode({
    name: "escape",
    localizableName: "system.keyCode.escape",
    value: 27,
  }),
  e: new KeyCode({
    name: "e",
    localizableName: "system.keyCode.e",
    value: 69,
  }),
  s: new KeyCode({
    name: "s",
    localizableName: "system.keyCode.s",
    value: 83,
  }),
  space: new KeyCode({
    name: "space",
    localizableName: "system.keyCode.space",
    value: 32,
  }),
}

/**
 * Represents a character attribute. 
 */
export class ModifierKeyCode extends LocalizableConstantEntry {
  /**
   * @param {Object} args 
   * @param {String} args.name Internal name. This is how the `ConstantEntry` 
   * can be uniquely identified. 
   * 
   * @param {String} args.localizableName Localization key. 
   * E.g. `"system.a.b.c"`
   * @param {String | undefined} args.icon A CSS class or HTML literal. 
   * E.g. `"fas fa-trash"`, e.g. `"<i class="ico my-ico"></i>"`
   * 
   * @param {Number} args.value Key-code. 
   */
  constructor(args = {}) {
    super(args);
    this.value = args.value;
  }
}

/**
 * Represents modifier key codes. 
 * @constant
 */
export const MODIFIER_KEY_CODES = {
  ctrl: new ModifierKeyCode({
    name: "ctrl",
    localizableName: "system.keyCode.ctrl",
    value: 17,
  }),
  alt: new ModifierKeyCode({
    name: "alt",
    localizableName: "system.keyCode.alt",
    value: 18,
  }),
}
