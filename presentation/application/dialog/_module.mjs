import BaseDialogViewModel from "./base-dialog/base-dialog-viewmodel.mjs";
import BaseDialog from "./base-dialog/base-dialog.mjs";
import CustomDialog from "./base-dialog/custom-dialog/custom-dialog.mjs";
import StructuredDialogViewModel from "./base-dialog/structured-dialog/structured-dialog-viewmodel.mjs";
import ConfirmableModalDialog from "./confirmable-modal-dialog/confirmable-modal-dialog.mjs";
import MigratorDialogViewModel from "./migrator-dialog/migrator-dialog-viewmodel.mjs";
import MigratorDialog from "./migrator-dialog/migrator-dialog.mjs";
import ModalDialog from "./modal-dialog/modal-dialog.mjs";
import UiDebugDialog from "./ui-debug-dialog/ui-debug-dialog.mjs";
import VisibilityChoiceDialog from "./visibility-choice-dialog/visibility-choice-dialog.mjs";

/**
 * Wraps the `presentation.application.dialog` module, which contains all 
 * general and special purpose dialogs. 
 */
export const dialog = {
  BaseDialogViewModel: BaseDialogViewModel,
  BaseDialog: BaseDialog,
  StructuredDialogViewModel: StructuredDialogViewModel,
  CustomDialog: CustomDialog,
  ModalDialog: ModalDialog,
  ConfirmableModalDialog: ConfirmableModalDialog,
  VisibilityChoiceDialog: VisibilityChoiceDialog,
  UiDebugDialog: UiDebugDialog,
  MigratorDialog: MigratorDialog,
  MigratorDialogViewModel: MigratorDialogViewModel,
};
