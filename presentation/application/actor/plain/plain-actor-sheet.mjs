import { TEMPLATES } from "../../templates.mjs";
import { BaseActorSheet } from "../base-actor-sheet.mjs";
import PlainActorSheetViewModel from "./plain-actor-sheet-viewmodel.mjs";

/**
 * Plain Actor sheet class. 
 */
export default class PlainActorSheet extends BaseActorSheet {
  /** @override */
  static PARTS = {
    form: {
      template: TEMPLATES.application.actor.plain,
    },
  }

  /** @override */
  get localizedDocumentType() { return StringUtil.getLoca("system.actor.plain.plain"); }

  /**
   * @param {Document} document 
   * @returns {PlainActorSheetViewModel}
   * @override
   */
  createViewModel(document) {
    return new PlainActorSheetViewModel({
      id: document.id,
      document: document,
      sheet: this,
    });
  }
}
