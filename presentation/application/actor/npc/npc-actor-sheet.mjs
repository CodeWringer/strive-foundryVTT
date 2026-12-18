import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { TEMPLATES } from "../../templates.mjs";
import { BaseActorSheet } from "../base-actor-sheet.mjs";
import NpcActorSheetViewModel from "./npc-actor-sheet-viewmodel.mjs";

/**
 * NPC Actor sheet class. 
 */
export class NpcActorSheet extends BaseActorSheet {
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
      template: TEMPLATES.application.actor.npc,
    },
  }

  /** @override */
  get localizedDocumentType() { return StringUtil.getLoca("system.actor.npc.npc"); }

  /**
   * @param {Document} document 
   * @returns {NpcActorSheetViewModel}
   * @override
   */
  createViewModel(document) {
    return new NpcActorSheetViewModel({
      id: document.id,
      document: document,
      sheet: this,
    });
  }

  /** @override */
  _getFrameButtons() {
    const controls = super._getFrameButtons();
    return [
      {
        action: "roll",
        icon: "ico ico-die-three",
        label: "system.roll.roll",
      },
    ].concat(controls);
  }
}
