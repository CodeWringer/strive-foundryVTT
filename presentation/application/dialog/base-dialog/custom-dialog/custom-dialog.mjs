import BaseDialog from "../base-dialog.mjs";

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
   * Returns the `ViewModel` instance for this dialog. 
   * @returns {ViewModel}
   * @abstract
   */
  createViewModel() { throw new Error("Not implemented"); }
}
