import { StringUtil } from "../../../common/util/string-utility.mjs";
import FoundryWrapper from "../../../foundry-interop/foundry-wrapper.mjs";
import BaseActorSheetViewModel from "./base-actor-sheet-viewmodel.mjs";

/**
 * Abstract base Actor sheet class. 
 * 
 * @abstract Inheritors MUST override:
 * * `get localizedDocumentType`
 * * `static PARTS`

 * Inheritors _should_ override:
 * * `createViewModel()`
 * 
 * Inheritors _may_ override:
 * * `get title`
 */
export class BaseActorSheet extends FoundryWrapper.HandlebarsApplicationMixin(FoundryWrapper.ActorSheetV2) {
  /** @override */
  static DEFAULT_OPTIONS = {
    position: { width: 700, height: 700, },
    classes: ["strive", "sheet", "actor", "strive-regular-font"],
    tag: "form",
    window: {
      resizable: true,
    },
    actions: {
      sendToChat: {
        buttons: [0],
        handler: (event, element) => {
          const id = $(element).parent().parent().attr("id");
          const viewModel = game.strive.viewModels.get(id);
          viewModel.sendToChat();
        },
      },
    },
  }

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
  get title() {
    let loca = this.localizedDocumentType;
    if ((this.viewModel ?? {}).isEditable) {
      loca = StringUtil.format(
        StringUtil.getLoca("system.edit.editingSheet"),
        loca,
      );
    }
    return loca.toUpperCase();
  }

  /**
   * Returns the localized document sub-type. 
   * 
   * E. g. `"Language"`
   * @type {String}
   * @override
   * @readonly
   * @abstract
   */
  get localizedDocumentType() { throw new Error("Not implemented"); }

  /**
   * @type {Boolean}
   * @readonly
   */
  get isOwner() { return ((this.actor ?? this.item) ?? {}).isOwner ?? false; }

  /**
   * @param {Document} document 
   * @returns {BaseActorSheetViewModel}
   * 
   * @virtual Inheritors _should_ override this to provide their own, more specific 
   * view model instance! 
   */
  createViewModel(document) {
    return new BaseActorSheetViewModel({
      id: document.id,
      document: document,
      sheet: this,
    });
  }

  /** @override */
  async close() {
    if (ValidationUtil.isDefined(this.viewModel)) {
      this.viewModel.dispose();
      this.viewModel = null;
    }
    return super.close();
  }

  /** 
   * Returns an object that represents sheet and enriched item data. 
   * 
   * Enriched means, it contains derived data and convenience properties. 
   * 
   * This method is called *before* the sheet is rendered. 
   * @returns {Object} The enriched context object. 
   * @override 
   */
  async _prepareContext(options) {
    const context = await super._prepareContext(options)
    const document = context.document.getEnhancedDocument();

    // Ensure view model. 
    this.viewModel = this.createViewModel(document);
    this.viewModel.viewState.read();
    context.viewModel = this.viewModel;

    return context;
  }

  /** @override */
  _getFrameButtons() {
    const controls = super._getFrameButtons();
    return [
      {
        action: "sendToChat",
        icon: "ico ico-speech-bubble",
        label: "system.sendToChat",
      },
    ].concat(controls);
  }

  /** @override */
  async _postRender(context, options) {
    this.#html = context.viewModel.sheet.form;

    await this.viewModel.activateListeners(this.#html);

    return await super._postRender(context, options);
  }
}
