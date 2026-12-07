import { TEMPLATES } from "../../templates.mjs";
import BaseDialog from "../base-dialog/base-dialog.mjs";
import DicePoolDesignerDialogViewModel from "./dice-pool-designer-dialog-viewmodel.mjs";

/**
 * A dialog to discover dice probabilities and dice pool distribution curves. 
 */
export default class DicePoolDesignerDialog extends BaseDialog {
  /** @override */
  static PARTS = {
    form: {
      template: TEMPLATES.application.dialog.dice_pool_designer,
    },
  }

  /** @override */
  get id() { return "dice-pool-designer-dialog"; }

  /**
   * @param {Object} args 
   * @param {Boolean | undefined} args.easyDismissal If true, allows for easier dialog dismissal, 
   * by clicking anywhere on the backdrop element. Default `true`. 
   * @param {Function | undefined} args.closeCallback A function to invoke upon the closing 
   * of the dialog. Receives this dialog instance as its only argument. 
   * @param {String | undefined} args.localizedTitle Localized string for the dialog title. 
   */
  constructor(args = {}) {
    super({
      ...args,
      easyDismissal: false,
      title: "Dice Pool Designer",
    });
  }

  /** @override */
  createViewModel() {
    return new DicePoolDesignerDialogViewModel({
      ui: this,
      isEditable: true,
    });
  }
}
