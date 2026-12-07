import BaseDialogViewModel from "../base-dialog/base-dialog-viewmodel.mjs";
import BaseDialog from "../base-dialog/base-dialog.mjs";

/**
 * Abstract base class for system-specific custom dialogs. 
 * 
 * @abstract Inheritors MUST override:
 * `static PARTS`
 * `get title`
 * `createViewModel()`
 */
export default class CustomDialog extends BaseDialog {
  /**
   * Returns the localized window title. 
   * @type {String}
   * @readonly
   * @abstract
   */
  get title() { throw new Error("Not implemented"); }

  /**
   * @param {Object} args 
   */
  constructor(args = {}) {
    super(args);
  }

  /**
   * Returns the `ViewModel` instance for this dialog. 
   * @returns {BaseDialogViewModel}
   * @abstract
   */
  createViewModel() { throw new Error("Not implemented"); }
}
