import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { TEMPLATES } from "../../templates.mjs";
import ModalDialog from "../modal-dialog/modal-dialog.mjs";
import MigratorDialogViewModel from "./migrator-dialog-viewmodel.mjs";

/**
 * Encapsulates the main migration dialog. 
 * 
 * @extends ModalDialog 
 */
export default class MigratorDialog extends ModalDialog {
  /** @override */
  static DEFAULT_OPTIONS = {
    ...super.DEFAULT_OPTIONS,
    position: { width: 600, height: 470, },
  }

  /** @override */
  static PARTS = {
    form: {
      template: TEMPLATES.application.dialog.migrator,
    },
  }

  /** @override */
  get id() { return "migrator-dialog"; }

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
      title: StringUtil.getLoca("system.migration.title"),
    });
  }

  /** @override */
  createViewModel() {
    return new MigratorDialogViewModel({
      ui: this,
      isEditable: true,
    });
  }
}
