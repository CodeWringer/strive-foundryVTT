import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { TEMPLATES } from "../../templates.mjs";
import { BaseActorSheet } from "../base-actor-sheet.mjs";
import PcActorSheetViewModel from "./pc-actor-sheet-viewmodel.mjs";

/**
 * NPC Actor sheet class. 
 */
export class PcActorSheet extends BaseActorSheet {
  /** @override */
  static DEFAULT_OPTIONS = {
    ...super.DEFAULT_OPTIONS,
    actions: {
      ...super.DEFAULT_OPTIONS.actions,
      roll: {
        buttons: [0],
        handler: (event, element) => {
          const id = $(element).parent().parent().attr("id");
          const viewModel = game.strive.viewModels.get(id);
          viewModel.roll();
        },
      },
    },
  }

  /** @override */
  static PARTS = {
    form: {
      template: TEMPLATES.application.actor.pc,
    },
  }

  /** @override */
  get localizedDocumentType() { return StringUtil.getLoca("system.actor.pc.pc"); }

  /**
   * @param {Document} document 
   * @returns {PcActorSheetViewModel}
   * @override
   */
  createViewModel(document) {
    return new PcActorSheetViewModel({
      id: document.id,
      document: document,
      sheet: this,
    });
  }
}
