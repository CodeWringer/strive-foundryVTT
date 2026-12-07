import { TEMPLATES } from "../../templates.mjs";
import CustomDialog from "../base-dialog/custom-dialog/custom-dialog.mjs";
import DamageDesignerDialogViewModel from "./damage-designer-dialog-viewmodel.mjs";

/**
 * A dialog to discover damage numbers. 
 * 
 * @abstract
 */
export default class DamageDesignerDialog extends CustomDialog {
  /** @override */
  static PARTS = {
    form: {
      template: TEMPLATES.application.dialog.damageDesigner,
    },
  }

  /** @override */
  static DEFAULT_OPTIONS = {
    ...super.DEFAULT_OPTIONS,
    position: { width: 1200, height: 800, },
  }

  /** @override */
  get title() { return "Damage Designer"; }

  /** @override */
  get id() { return "damage-designer-dialog"; }

  /** @override */
  createViewModel() {
    return new DamageDesignerDialogViewModel({
      ui: this,
      isEditable: true,
    });
  }
}
