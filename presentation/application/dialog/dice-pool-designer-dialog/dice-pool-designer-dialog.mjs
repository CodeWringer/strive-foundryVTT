import BaseDialog from "../base-dialog/base-dialog.mjs";
import DicePoolDesignerDialogViewModel from "./dice-pool-designer-dialog-viewmodel.mjs";

/**
 * A dialog to discover dice probabilities and dice pool distribution curves. 
 */
export default class DicePoolDesignerDialog extends BaseDialog {
  /** @override */
  get template() { return game.strive.const.TEMPLATES.DIALOG_DICE_POOL_DESIGNER; }

  /** @override */
  get title() { return "Dice Pool Designer"; }

  /** @override */
  get id() { return "dice-pool-designer-dialog"; }

  /** @override */
  createViewModel() {
    return new DicePoolDesignerDialogViewModel({
      ui: this,
      isEditable: true,
    });
  }
}
