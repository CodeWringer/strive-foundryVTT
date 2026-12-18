import { ACTOR_TYPES } from "../../../business/model/domain/const/actor-types.mjs";
import FoundryWrapper from "../../../foundry-interop/foundry-wrapper.mjs";
import BaseActorSheetViewModel from "./base-actor-sheet-viewmodel.mjs";
import { BaseActorSheet } from "./base-actor-sheet.mjs";
import NpcActorSheetViewModel from "./npc/npc-actor-sheet-viewmodel.mjs";
import { NpcActorSheet } from "./npc/npc-actor-sheet.mjs";
import PcActorSheetViewModel from "./pc/pc-actor-sheet-viewmodel.mjs";
import { PcActorSheet } from "./pc/pc-actor-sheet.mjs";
import PlainActorSheetViewModel from "./plain/plain-actor-sheet-viewmodel.mjs";
import PlainActorSheet from "./plain/plain-actor-sheet.mjs";

export const actor = {
  sheet: {
    BaseActorSheet: BaseActorSheet,
    PlainActorSheet: PlainActorSheet,
    NpcActorSheet: NpcActorSheet,
    PcActorSheet: PcActorSheet,
  },
  viewModel: {
    BaseActorSheetViewModel: BaseActorSheetViewModel,
    PlainActorSheetViewModel: PlainActorSheetViewModel,
    NpcActorSheetViewModel: NpcActorSheetViewModel,
    PcActorSheetViewModel: PcActorSheetViewModel,
  },
  /**
   * Ensures sheets are registered.
   */
  init: async () => {
    // Register sheet application classes. 
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.actors,
      type: ACTOR_TYPES.plain,
      sheet: PlainActorSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.actors,
      type: ACTOR_TYPES.npc,
      sheet: NpcActorSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.actors,
      type: ACTOR_TYPES.pc,
      sheet: PcActorSheet,
    });
  },
};
