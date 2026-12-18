import Document from "../../../business/model/document/document.mjs"
import { ChatUtil } from "../../util/chat-utility.mjs"
import VisibilityChoiceDialog from "../dialog/visibility-choice-dialog/visibility-choice-dialog.mjs"
import BaseSheetViewModel from "../view-model/base-sheet-viewmodel.mjs"
import ViewModel from "../view-model/view-model.mjs"

/**
 * Represents the abstract base class for all view models that represent 
 * an item sheet. 
 * 
 * @extends BaseSheetViewModel
 * 
 * @abstract Inheritors MUST override: 
 * * `static get TEMPLATE`
 * * `get clazz`
 * 
  * Inheritors _may_ override:
 * * `get hotKeys`
 * * `async activateListeners(html)`
 */
export default class BaseActorSheetViewModel extends BaseSheetViewModel {
  /** @override */
  get clazz() { return BaseActorSheetViewModel; }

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
  }

  /**
   * Sends a link to the represented document to chat. 
   * @returns {Promise<void>}
   * @async
   */
  async sendToChat() {
    const dialog = await new VisibilityChoiceDialog().renderAndAwait();

    if (dialog.confirmed) {
      const visibilityMode = dialog.value;

      ChatUtil.sendToChat({
        renderedContent: `@UUID[Item.${this.document.id}]{${this.document.name}}`,
        visibilityMode: visibilityMode,
      });
    }
  }

  /** @override @inheritdoc */
  async activateListeners(html) {
    await super.activateListeners(html);
  }
}
