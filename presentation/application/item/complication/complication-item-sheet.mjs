import { StringUtil } from "../../../../common/util/string-utility.mjs";
import GeneralDocumentApplication from "../../general/general-document-application.mjs";
import { TEMPLATES } from "../../templates.mjs";
import ComplicationItemSheetViewModel from "./complication-item-sheet-viewmodel.mjs";

export default class ComplicationItemSheet extends GeneralDocumentApplication {
  /** @override */
  static PARTS = {
    form: {
      template: TEMPLATES.application.item.base.sheet,
    },
  }

  /** @override */
  get localizedDocumentType() {
    return StringUtil.getLoca("system.item.complication.complication");
  }

  /**
   * @param {Object} args 
   * @param {Document} args.document 
   * @returns {ComplicationItemSheetViewModel}
   * @override
   */
  createViewModel(args) {
    return new ComplicationItemSheetViewModel({
      id: this.id,
      document: args.document,
      sheet: this,
    });
  }
}
