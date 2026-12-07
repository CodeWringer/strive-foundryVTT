import { TEMPLATES } from "../../templates.mjs";
import CustomDialog from "../base-dialog/custom-dialog/custom-dialog.mjs";
import DicePoolDesignerDialogViewModel from "./dice-pool-designer-dialog-viewmodel.mjs";

/**
 * A dialog to discover dice probabilities and dice pool distribution curves. 
 */
export default class DicePoolDesignerDialog extends CustomDialog {
  /** @override */
  static PARTS = {
    form: {
      template: TEMPLATES.application.dialog.dicePoolDesigner,
    },
  }

  /** @override */
  static DEFAULT_OPTIONS = {
    ...super.DEFAULT_OPTIONS,
    position: { width: 1200, height: 800, },
  }

  /** @override */
  get id() { return "dice-pool-designer-dialog"; }

  /** @override */
  get title() { return "Dice Pool Designer"; }

  /** @override */
  createViewModel() {
    return new DicePoolDesignerDialogViewModel({
      ui: this,
      isEditable: true,
    });
  }
}
