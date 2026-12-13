import { Callbacks } from "../../../../common/model/callbacks.mjs";
import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import FoundryWrapper from "../../../../foundry-interop/foundry-wrapper.mjs";
import BaseDialogViewModel from "./base-dialog-viewmodel.mjs";

/**
 * Abstract base class for system-specific custom dialogs. 
 * 
 * @extends ApplicationV2
 * 
 * @abstract Inheritors MUST override:
 * * `static PARTS`
 * 
 * Inheritors _should_ override:
 * * `get title`
 * * `get id`
 * * `createViewModel()`
 * 
 * Inheritors _may_ override:
 * * `static DEFAULT_OPTIONS`
 * * `close()`
 * * `_prepareContext()`
 * * `_postRender()`
 * 
 * @property {HTMLElement} content
 * @property {HTMLElement} html
 * @property {String} title
 * @property {Callbacks} onClose
 */
export default class BaseDialog extends FoundryWrapper.HandlebarsApplicationMixin(FoundryWrapper.ApplicationV2) {
  /** @override */
  static DEFAULT_OPTIONS = {
    position: { width: 400, height: 300, },
    classes: ["strive", "dialog", "strive-regular-font"],
    tag: "form",
    window: {
      resizable: true,
      minimizable: false,
    },
  }

  /**
   * @type {HTMLElement}
   * @private
   */
  #content = undefined
  /**
   * @type {HTMLElement}
   * @readonly
   */
  get content() { return this.#content; }

  /**
   * @type {HTMLElement}
   * @private
   */
  #html = undefined
  /**
   * @type {HTMLElement}
   * @readonly
   */
  get html() { return this.#html; }

  /** @override */
  get title() { return this._title; }

  /**
   * A unique ID to identify the dialog *type*. Foundry already handles giving 
   * dialog *instances* unique IDs. 
   * @override
   */
  get id() { return "dialog"; }

  /**
   * @type {Function<void>}
   * @private
   */
  #resolve;

  /**
   * @param {Object} args 
   * @param {String | undefined} args.title Localized string for the dialog title. 
   * @param {String | undefined} args.initialFocus Independent ID of the 
   * child `ViewModel` to put initial focus on. 
   * @param {Function | undefined} args.onClose A function to invoke upon the 
   * closing of the dialog. Receives this dialog instance as its only argument. 
   */
  constructor(args = {}) {
    super(args);

    this._title = args.title ?? "";
    this.initialFocus = args.initialFocus;

    this.onClose = new Callbacks();
    this.onClose.add(args.onClose);
  }

  /**
   * Returns the `ViewModel` instance for this dialog. 
   * @returns {BaseDialogViewModel}
   * @virtual
   */
  createViewModel() {
    return new BaseDialogViewModel({
      ui: this,
      isEditable: true,
      initialFocus: this.initialFocus,
    });
  }

  /** 
   * Invoked when the Application is closed. 
   * @override
   * @virtual
   */
  close(options) {
    super.close(options);

    if (ValidationUtil.isDefined(this.viewModel)) {
      this.viewModel.dispose();
    }
    this.onClose.invoke(this);
    this.#resolve(this);
  }

  /**
   * Renders this dialog and returns a promise that resolves when the dialog 
   * is closed. The dialog itself is the promise's payload. 
   * 
   * @param {Boolean} force Optional. 
   * * Default `true`. 
   * 
   * @returns {Promise<BaseDialog>} A promise that resolves when the dialog 
   * is closed. The dialog itself is the promise's payload. 
   * 
   * @async
   */
  async renderAndAwait(force = true) {
    this.render(force);

    return new Promise((resolve) => {
      this.#resolve = resolve;
    });
  }

  /**
   * Recurses through the `ViewModel` and its children and returns the one whose ID matches the given `id`. 
   * @param {String} id 
   * @returns {ViewModel | undefined}
   */
  find(id) {
    return this.viewModel.find(id);
  }

  /** 
   * Returns an object that represents sheet and enriched item data. 
   * 
   * Enriched means, it contains derived data and convenience properties. 
   * 
   * This method is called *before* the sheet is rendered. 
   * @returns {Object} The enriched context object. 
   * @override 
   * @virtual
   */
  async _prepareContext(options) {
    const context = await super._prepareContext(options)

    // Ensure view model. 
    this.viewModel = this.createViewModel();
    this.viewModel.viewState.read();
    context.viewModel = this.viewModel;

    return context;
  }

  /**
   * Invoked once the Application is rendered. 
   * @override
   * @virtual
   */
  async _postRender(context, options) {
    this.#html = $(context.viewModel.ui.form);
    if (!ValidationUtil.isDefined(this.#html) || this.#html.length === 0) {
      game.strive.logger.warning("Failed to acquire dialog element");
    }
    this.#content = $(this.html).find(".window-content");
    
    await this.viewModel.activateListeners(this.#html);
    return await super._postRender(context, options);
  }
}
