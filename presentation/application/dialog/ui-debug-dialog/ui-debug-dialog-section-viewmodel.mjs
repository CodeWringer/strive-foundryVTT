import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import ButtonViewModel from "../../component/button/button-viewmodel.mjs";
import DynamicComponent from "../../component/dynamic-component/dynamic-component.mjs";
import { TEMPLATES } from "../../templates.mjs";
import ViewModel from "../../view-model/view-model.mjs";

export default class UiDebugDialogSectionViewModel extends ViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.dialog.uiDebug.section; }

  /** @override */
  get clazz() { return UiDebugDialogSectionViewModel; }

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
   * @param {Boolean | undefined} args.visible
   * * default `true`
   * @param {ViewModelToolTipDefinition | undefined} args.toolTip Creates a tool tip definition.
   * @param {Boolean | undefined} args.showSecrets `true`, if GM or user-specific secrets contained by this 
   * view model are to be shown. 
   * * default `parent.showSecrets` or `false`
   * 
   * @param {DynamicComponent} args.dynamicComponent
   */
  constructor(args = {}) {
    super(args);
    ValidationUtil.validateOrThrow(args, ["dynamicComponent"]);

    this.dynamicComponent = args.dynamicComponent;
    this.vmSwitchToEdit = new ButtonViewModel({
      id: "vmSwitchToEdit",
      parent: this,
      content: '<i class="ico ico-edit md"></i>',
      isEditable: true,
      onClick: () => {
        this.vmDynamic.isEditable = true;
      },
    });
    this.vmSwitchToRead = new ButtonViewModel({
      id: "vmSwitchToRead",
      parent: this,
      content: '<i class="ico ico-floppy md"></i>',
      isEditable: true,
      onClick: () => {
        this.vmDynamic.isEditable = false;
      },
    });
  }

  /** @override */
  async activateListeners(html) {
    await super.activateListeners(html);

    const result = await this.dynamicComponent.render(this);
    this.vmDynamic = result.viewModel;

    const placeholderElm = this.element.find("> div > .placeholder");
    placeholderElm.replaceWith(result.rendered);

    const dynamicElm = this.element.find(`> div > #${result.viewModel.id}`);
    await result.viewModel.activateListeners(dynamicElm);
  }
}
