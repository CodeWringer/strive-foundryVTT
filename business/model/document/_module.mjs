import BaseActorDocument from "./actor/base-actor-document.mjs";
import TransientBaseCharacterActor from "./actor/character-actor-document.mjs";
import PlainActorDocument from "./actor/plain-actor-document.mjs";
import { GameSystemActor } from "./actor/actor.mjs";
import { GameSystemItem } from "./item/item.mjs";
import AssetDocument from "./item/asset-document.mjs";
import FateCardDocument from "./item/fate-card-document.mjs";
import HealthConditionDocument from "./item/health-condition-document.mjs";
import IllnessDocument from "./item/illness-document.mjs";
import InjuryDocument from "./item/injury-document.mjs";
import MutationDocument from "./item/mutation-document.mjs";
import ProjectDocument from "./item/project-document.mjs";
import TraitDocument from "./item/trait-document.mjs";
import LanguageDocument from "./item/language-document.mjs";
import SkillDocument from "./item/skill-document.mjs";
import RecipeDocument from "./item/recipe-document.mjs";
import CharacterActorDocument from "./actor/character-actor-document.mjs";
import { documentUpdater } from "./document-updater/_module.mjs";
import { dataBridge } from "./data-bridge/_module.mjs";
import MomentumActionDocument from "./item/momentum-action-document.mjs";
import ExpertiseDocument from "./item/expertise-document.mjs";
import ComplicationDocument from "./item/complication-document.mjs";
import { documentFetcher } from "./document-fetcher/_module.mjs";
import { GENERAL_DOCUMENT_TYPES } from "./general-document-types.mjs";

/**
 * Contains STRIVE's own document model. The classes herein serve as an 'enhanced' view 
 * on FoundryVTT's data-model. Each FoundryVTT data-model class has a STRIVE version within 
 * this namespace. These classes abstract away the data-model access, and may provide 
 * additional read-only convenience getters. 
 */
export const document = {
  dataBridge: dataBridge,
  fetcher: documentFetcher,
  updater: documentUpdater,
  GENERAL_DOCUMENT_TYPES: GENERAL_DOCUMENT_TYPES,
  actor: {
    BaseActorDocument: BaseActorDocument,
    TransientBaseCharacterActor: TransientBaseCharacterActor,
    PlainActorDocument: PlainActorDocument,
    CharacterActorDocument: CharacterActorDocument,
    GameSystemActor: GameSystemActor,
  },
  item: {
    GameSystemItem: GameSystemItem,
    AssetDocument: AssetDocument,
    FateCardDocument: FateCardDocument,
    HealthConditionDocument: HealthConditionDocument,
    IllnessDocument: IllnessDocument,
    InjuryDocument: InjuryDocument,
    LanguageDocument: LanguageDocument,
    MutationDocument: MutationDocument,
    ProjectDocument: ProjectDocument,
    RecipeDocument: RecipeDocument,
    SkillDocument: SkillDocument,
    TraitDocument: TraitDocument,
    MomentumActionDocument: MomentumActionDocument,
    ExpertiseDocument: ExpertiseDocument,
    ComplicationDocument: ComplicationDocument,
  },
  init() {
    documentFetcher.init();
    CONFIG.Actor.documentClass = GameSystemActor;
    CONFIG.Item.documentClass = GameSystemItem;
  },
};
