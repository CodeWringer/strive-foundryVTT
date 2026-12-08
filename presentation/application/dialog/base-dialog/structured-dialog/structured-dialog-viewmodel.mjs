import { TEMPLATES } from "../../../templates.mjs";
import ViewModel from "../../../view-model/view-model.mjs";
import DynamicComponent from "../../../component/dynamic-component/dynamic-component.mjs";
import { ValidationUtil } from "../../../../../common/util/validation-utility.mjs";
import BaseDialogViewModel from "../base-dialog-viewmodel.mjs";

/**
 * @extends ViewModel
 * 
 * @abstract Inheritors MUST override: 
 * * `static get TEMPLATE`
 * * `get clazz`
 * 
 * @property {String | undefined} initialFocus
 * @property {Array<DynamicComponent>} sections
 */
export default class StructuredDialogViewModel extends BaseDialogViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.dialog.baseStructured; }

  /** @override */
  get clazz() { return StructuredDialogViewModel; }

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
   * * default `parent.isEditable` or `false`. 
   * @param {Boolean | undefined} args.showSecrets `true`, if GM or user-specific secrets contained by this 
   * view model are to be shown. 
   * * default `parent.showSecrets` or `false`
   * 
   * @param {BaseDialog} args.ui A reference to the parent dialog instance. 
   * @param {String | undefined} args.initialFocus Independent ID of the 
   * child `ViewModel` to put initial focus on. 
   * 
   * @param {Array<DynamicComponent> | undefined} args.sections Defines dynamic 
   * content to render in the dialog. 
   */
  constructor(args = {}) {
    super(args);

    this.sections = args.sections ?? [];
  }

  /** @override */
  async activateListeners(html) {
    await super.activateListeners(html);

    await this.#renderSections();
    for (const section of this.renderedSections) {
      const sectionElm = this.element.find(`#${section.viewModel.id}`);
      await section.viewModel.activateListeners(sectionElm);
    }
  }

  /**
   * @returns {Promise<void>}
   * @async
   */
  async #renderSections() {
    this.renderedSections = [];
    for (const section of this.sections) {
      const result = await section.render(this);
      this.renderedSections.push(result);

      if (ValidationUtil.isDefined(result.viewModel)) {
        this[result.viewModel.independentId] = result.viewModel;
      }
     
      this.element.append(result.rendered);
    }
  }
}
