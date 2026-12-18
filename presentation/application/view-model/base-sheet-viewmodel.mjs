import { StringUtil } from "../../../common/util/string-utility.mjs";
import { ValidationUtil } from "../../../common/util/validation-utility.mjs";
import HotKey from "../../util/hot-key.mjs";
import { KEYBOARD } from "../../util/keyboard/keyboard.mjs";
import Tooltip from "../component/tooltip/tooltip.mjs";
import DocumentViewModel from "./document-viewmodel.mjs";
import ViewModel from "./view-model.mjs";

/**
 * Represents the abstract base implementation of a sheet view model. 
 * 
 * @extends DocumentViewModel
 * 
 * @abstract Inheritors MUST override: 
 * * `static get TEMPLATE`
 * * `get clazz`
 * 
 * Inheritors _may_ override:
 * * `get hotKeys`
 * 
 * @property {Document} document The underlying data document instance. 
 * This represents a concrete Actor or Item document instance. 
 * @property {Number} _scrollValue Cached scroll value of the sheet. 
 * * Private
 */
export default class BaseSheetViewModel extends DocumentViewModel {
  /**
   * Returns `true`, if the sheet represented by this `ViewModel` is currently focused. 
   * @type {Boolean}
   */
  get isFocusedWindow() { return (game.strive.viewStates.get("focusedWindow") === this.id) ?? false; }
  /**
   * Sets whether the sheet represented by this `ViewModel` is currently focused. 
   * 
   * Only one can be focused, globally. 
   * @param {Boolean} value
   */
  set isFocusedWindow(value) {
    if (value) {
      game.strive.viewStates.set("focusedWindow", this.id);
      if (ValidationUtil.isDefined(this.element)) {
        this.element.addClass("focus");
      }
    } else if (this.isFocusedWindow) {
      game.strive.viewStates.set("focusedWindow", null);
      if (ValidationUtil.isDefined(this.element)) {
        this.element.removeClass("focus");
      }
    }

    for (const [key, viewModel] of game.strive.viewModels) {
      if (key !== this.id) {
        if (ValidationUtil.isDefined(viewModel.element)) {
          viewModel.element.removeClass("focus");
        }
      }
    }
  }

  /**
   * @type {Array<HotKey>}
   * @readonly
   * @virtual
   */
  get hotKeys() { return []; }
  /**
   * @type {Array<String>}
   * @private
   */
  #hotKeyListenerIds = [];

  /**
   * @param {Object} args The arguments object. 
   * @param {String | undefined} args.id Unique ID of this view model instance. 
   * 
   * If no value is provided, a shortened UUID will be generated for it. 
   * 
   * This string may not contain any special characters! Alphanumeric symbols, as well as hyphen ('-') and 
   * underscore ('_') are permitted, but no dots, brackets, braces, slashes, equal sign, and so on. Failing to comply to this 
   * naming restriction may result in DOM elements not being properly detected by the `activateListeners` method. 
   * @param {ViewModel | undefined} args.parent Parent ViewModel instance of this instance. 
   * If undefined, then this ViewModel instance may be seen as a "root" level instance. A root level instance 
   * is expected to be associated with an actor sheet or item sheet or journal entry or chat message and so on.
   * @param {Boolean | undefined} args.isEditable If true, the view model data is editable.
   * * Default `false`. 
   * @param {Boolean | undefined} args.visible
   * * default `true`
   * @param {ViewModelToolTipDefinition | undefined} args.toolTip Creates a tool tip definition.
   * 
   * @param {Document} args.document An associated data document. 
   * 
   * @param {ActorSheet | ItemSheet} args.sheet The parent sheet instance. 
   */
  constructor(args = {}) {
    super(args);
    ValidationUtil.validateOrThrow(args, ["sheet"]);

    this.sheet = args.sheet;

    // Register view state properties. 
    this.viewState.register("_scrollValue");

    // Prepare scroll value. 
    this.saveScrollPosition();

    game.strive.viewModels.set(this.id, this);
  }

  /** @override */
  update(args) {
    this.saveScrollPosition();

    super.update(args);
  }

  /**
   * Restores the cached scroll value. 
   * 
   * @protected
   */
  saveScrollPosition() {
    this._scrollValue = this.sheet.scrollValue ?? 0;
    this.viewState.write();
  }

  /**
   * Restores the cached scroll value. 
   * 
   * @protected
   */
  restoreScrollPosition() {
    this.sheet.scrollValue = this._scrollValue;
  }

  /** @override @inheritdoc */
  async activateListeners(html) {
    await super.activateListeners(html);

    this.restoreScrollPosition();
    this.isFocusedWindow = true;
    this.#setupHotKeys();

    this.element.click(() => {
      this.isFocusedWindow = true;
    });
  }

  /** @override */
  dispose() {
    this.document.discardUpdates();
    game.strive.viewModels.delete(this.id);

    for (const hotKeyListenerId of this.#hotKeyListenerIds) {
      KEYBOARD.offKeyDown(hotKeyListenerId);
    }

    // An extremely aggressive band-aid solution. But, this ensures lingering tool tip elements 
    // with (at least partially) dynamic IDs are always cleared properly. 
    Tooltip.removeAllToolTipElements();

    super.dispose();
  }

  /**
   * @private
   */
  #setupHotKeys() {
    for (const hotKey of this.hotKeys) {
      // Setup keyboard listener.
      const listenerId = KEYBOARD.onKeyDown({
        keyCodes: hotKey.keyCodes.map(it => it.value),
        modifier: (hotKey.modifier ?? {}).value,
        handler: hotKey.handler,
      });
      this.#hotKeyListenerIds.push(listenerId);

      // Ensure hot keys are displayed. 
      const elm = this.element.find(hotKey.selector);
      const ariaLabel = elm.attr("aria-label");
      const id = elm.attr("id");
      
      let hotKeyStr = "";
      for (const keyCode of hotKey.keyCodes) {
        if (ValidationUtil.isNotBlankOrUndefined(hotKeyStr)) {
          hotKeyStr = `${hotKeyStr}, `;
        }
        if (ValidationUtil.isDefined(hotKey.modifier)) {
          hotKeyStr = `${hotKeyStr}<span class='hotkey'>${StringUtil.getLoca(hotKey.modifier.localizableName)}</span> + <span class='hotkey'>${StringUtil.getLoca(keyCode.localizableName)}</span>`;
        }
      }

      if (ValidationUtil.isDefined(ariaLabel)) {
        elm.attr("aria-label", `${ariaLabel} ${hotKeyStr}`)
      }
      if (ValidationUtil.isDefined(id)) {
        for (const viewModel of game.strive.viewModels.values()) {
          const _viewModel = viewModel.find(id);
          if (ValidationUtil.isDefined(_viewModel)) {
            _viewModel.toolTipContent = `${_viewModel.toolTipContent}<br>${hotKeyStr}`
            break;
          }
        }
      }
    }
  }
}
