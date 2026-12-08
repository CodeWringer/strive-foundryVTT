import { TEMPLATES } from "../../../templates.mjs";
import BaseDialog from "../base-dialog.mjs";
import StructuredDialogViewModel from "./structured-dialog-viewmodel.mjs";

/**
 * A dialog with a set structure, represented by the `sections` property. 
 */
export default class StructuredDialog extends BaseDialog {
  /** @override */
  static PARTS = {
    form: {
      template: TEMPLATES.application.dialog.base_structured,
    },
  }

  /**
   * @param {Object} args 
   * @param {String | undefined} args.title Localized string for the dialog title. 
   * @param {String | undefined} args.initialFocus Independent ID of the 
   * child `ViewModel` to put initial focus on. 
   * @param {Function | undefined} args.onClose A function to invoke upon the 
   * closing of the dialog. Receives this dialog instance as its only argument. 
   * 
   * @param {Array<DynamicComponent> | undefined} args.sections The sections that will 
   * be rendered as content of the dialog. 
   */
  constructor(args = {}) {
    super(args);
    
    this.sections = args.sections ?? [];
  }

  /**
   * Returns the `ViewModel` instance for this dialog. 
   * @returns {StructuredDialogViewModel}
   * @override
   */
  createViewModel() {
    return new StructuredDialogViewModel({
      ui: this,
      isEditable: true,
      sections: this.sections,
      initialFocus: this.initialFocus,
    });
  }
}
