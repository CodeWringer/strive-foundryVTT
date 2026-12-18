import { ITEM_TYPES } from "../../../business/model/domain/const/item-types.mjs";
import FoundryWrapper from "../../../foundry-interop/foundry-wrapper.mjs";
import BaseSheetViewModel from "../view-model/base-sheet-viewmodel.mjs";
import AssetContentViewModel from "./asset/asset-content-viewmodel.mjs";
import AssetHeaderViewModel from "./asset/asset-header-viewmodel.mjs";
import AssetItemSheetViewModel from "./asset/asset-item-sheet-viewmodel.mjs";
import AssetItemSheet from "./asset/asset-item-sheet.mjs";
import BaseItemContentViewModel from "./base/base-item-content-viewmodel.mjs";
import BaseItemHeaderViewModel from "./base/base-item-header-viewmodel.mjs";
import BaseItemSheetViewModel from "./base/sheet/base-item-sheet-viewmodel.mjs";
import BaseItemSheet from "./base/sheet/base-item-sheet.mjs";
import ComplicationContentViewModel from "./complication/complication-content-viewmodel.mjs";
import ComplicationHeaderViewModel from "./complication/complication-header-viewmodel.mjs";
import ComplicationItemSheetViewModel from "./complication/complication-item-sheet-viewmodel.mjs";
import ComplicationItemSheet from "./complication/complication-item-sheet.mjs";
import ExpertiseContentViewModel from "./expertise/expertise-content-viewmodel.mjs";
import ExpertiseHeaderViewModel from "./expertise/expertise-header-viewmodel.mjs";
import ExpertiseItemSheetViewModel from "./expertise/expertise-item-sheet-viewmodel.mjs";
import ExpertiseItemSheet from "./expertise/expertise-item-sheet.mjs";
import FateCardContentViewModel from "./fate-card/fate-card-content-viewmodel.mjs";
import FateCardHeaderViewModel from "./fate-card/fate-card-header-viewmodel.mjs";
import FateCardItemSheetViewModel from "./fate-card/fate-card-item-sheet-viewmodel.mjs";
import FateCardItemSheet from "./fate-card/fate-card-item-sheet.mjs";
import HealthConditionContentViewModel from "./health-condition/health-condition-content-viewmodel.mjs";
import HealthConditionHeaderViewModel from "./health-condition/health-condition-header-viewmodel.mjs";
import HealthConditionItemSheetViewModel from "./health-condition/health-condition-item-sheet-viewmodel.mjs";
import HealthConditionItemSheet from "./health-condition/health-condition-item-sheet.mjs";
import IllnessContentViewModel from "./illness/illness-content-viewmodel.mjs";
import IllnessHeaderViewModel from "./illness/illness-header-viewmodel.mjs";
import IllnessItemSheetViewModel from "./illness/illness-item-sheet-viewmodel.mjs";
import IllnessItemSheet from "./illness/illness-item-sheet.mjs";
import InjuryContentViewModel from "./injury/injury-content-viewmodel.mjs";
import InjuryHeaderViewModel from "./injury/injury-header-viewmodel.mjs";
import InjuryItemSheetViewModel from "./injury/injury-item-sheet-viewmodel.mjs";
import InjuryItemSheet from "./injury/injury-item-sheet.mjs";
import LanguageContentViewModel from "./language/language-content-viewmodel.mjs";
import LanguageHeaderViewModel from "./language/language-header-viewmodel.mjs";
import LanguageItemSheetViewModel from "./language/language-item-sheet-viewmodel.mjs";
import LanguageItemSheet from "./language/language-item-sheet.mjs";
import MomentumActionContentViewModel from "./momentum-action/momentum-action-content-viewmodel.mjs";
import MomentumActionHeaderViewModel from "./momentum-action/momentum-action-header-viewmodel.mjs";
import MomentumActionItemSheetViewModel from "./momentum-action/momentum-action-item-sheet-viewmodel.mjs";
import MomentumActionItemSheet from "./momentum-action/momentum-action-item-sheet.mjs";
import MutationContentViewModel from "./mutation/mutation-content-viewmodel.mjs";
import MutationHeaderViewModel from "./mutation/mutation-header-viewmodel.mjs";
import MutationItemSheetViewModel from "./mutation/mutation-item-sheet-viewmodel.mjs";
import MutationItemSheet from "./mutation/mutation-item-sheet.mjs";
import ProjectContentViewModel from "./project/project-content-viewmodel.mjs";
import ProjectHeaderViewModel from "./project/project-header-viewmodel.mjs";
import ProjectItemSheetViewModel from "./project/project-item-sheet-viewmodel.mjs";
import ProjectItemSheet from "./project/project-item-sheet.mjs";
import RecipeContentViewModel from "./recipe/recipe-content-viewmodel.mjs";
import RecipeHeaderViewModel from "./recipe/recipe-header-viewmodel.mjs";
import RecipeItemSheetViewModel from "./recipe/recipe-item-sheet-viewmodel.mjs";
import RecipeItemSheet from "./recipe/recipe-item-sheet.mjs";
import SkillContentViewModel from "./skill/skill-content-viewmodel.mjs";
import SkillHeaderViewModel from "./skill/skill-header-viewmodel.mjs";
import SkillItemSheetViewModel from "./skill/skill-item-sheet-viewmodel.mjs";
import SkillItemSheet from "./skill/skill-item-sheet.mjs";
import TraitContentViewModel from "./trait/trait-content-viewmodel.mjs";
import TraitHeaderViewModel from "./trait/trait-header-viewmodel.mjs";
import TraitItemSheetViewModel from "./trait/trait-item-sheet-viewmodel.mjs";
import TraitItemSheet from "./trait/trait-item-sheet.mjs";

/**
 * Contains all dedicated windows, dialogs, sheets, components and the `ViewModel` system. 
 */
export const item = {
  sheet: {
    BaseItemSheet: BaseItemSheet,
    AssetItemSheet: AssetItemSheet,
    FateCardItemSheet: FateCardItemSheet,
    HealthConditionItemSheet: HealthConditionItemSheet,
    InjuryItemSheet: InjuryItemSheet,
    IllnessItemSheet: IllnessItemSheet,
    MutationItemSheet: MutationItemSheet,
    LanguageItemSheet: LanguageItemSheet,
    ProjectItemSheet: ProjectItemSheet,
    RecipeItemSheet: RecipeItemSheet,
    SkillItemSheet: SkillItemSheet,
    ExpertiseItemSheet: ExpertiseItemSheet,
    ComplicationItemSheet: ComplicationItemSheet,
    MomentumActionItemSheet: MomentumActionItemSheet,
    TraitItemSheet: TraitItemSheet,
  },
  viewModel: {
    base: {
      BaseItemHeaderViewModel: BaseItemHeaderViewModel,
      BaseItemContentViewModel: BaseItemContentViewModel,
      BaseItemSheetViewModel: BaseItemSheetViewModel,
      BaseSheetViewModel: BaseSheetViewModel,
    },
    asset: {
      AssetItemSheetViewModel: AssetItemSheetViewModel,
      AssetHeaderViewModel: AssetHeaderViewModel,
      AssetContentViewModel: AssetContentViewModel,
    },
    fateCard: {
      FateCardItemSheetViewModel: FateCardItemSheetViewModel,
      FateCardHeaderViewModel: FateCardHeaderViewModel,
      FateCardContentViewModel: FateCardContentViewModel,
    },
    healthCondition: {
      HealthConditionContentViewModel: HealthConditionContentViewModel,
      HealthConditionHeaderViewModel: HealthConditionHeaderViewModel,
      HealthConditionItemSheetViewModel: HealthConditionItemSheetViewModel,
    },
    injury: {
      InjuryItemSheetViewModel: InjuryItemSheetViewModel,
      InjuryHeaderViewModel: InjuryHeaderViewModel,
      InjuryContentViewModel: InjuryContentViewModel,
    },
    illness: {
      IllnessContentViewModel: IllnessContentViewModel,
      IllnessHeaderViewModel: IllnessHeaderViewModel,
      IllnessItemSheetViewModel: IllnessItemSheetViewModel,
    },
    language: {
      LanguageItemSheetViewModel: LanguageItemSheetViewModel,
      LanguageHeaderViewModel: LanguageHeaderViewModel,
      LanguageContentViewModel: LanguageContentViewModel,
    },
    mutation: {
      MutationContentViewModel: MutationContentViewModel,
      MutationHeaderViewModel: MutationHeaderViewModel,
      MutationItemSheetViewModel: MutationItemSheetViewModel,
    },
    project: {
      ProjectItemSheetViewModel: ProjectItemSheetViewModel,
      ProjectHeaderViewModel: ProjectHeaderViewModel,
      ProjectContentViewModel: ProjectContentViewModel,
    },
    recipe: {
      RecipeItemSheetViewModel: RecipeItemSheetViewModel,
      RecipeHeaderViewModel: RecipeHeaderViewModel,
      RecipeContentViewModel: RecipeContentViewModel,
    },
    skill: {
      SkillItemSheetViewModel: SkillItemSheetViewModel,
      SkillHeaderViewModel: SkillHeaderViewModel,
      SkillContentViewModel: SkillContentViewModel,
    },
    expertise: {
      ExpertiseItemSheetViewModel: ExpertiseItemSheetViewModel,
      ExpertiseContentViewModel: ExpertiseContentViewModel,
      ExpertiseHeaderViewModel: ExpertiseHeaderViewModel,
    },
    momentumAction: {
      MomentumActionItemSheetViewModel: MomentumActionItemSheetViewModel,
      MomentumActionContentViewModel: MomentumActionContentViewModel,
      MomentumActionHeaderViewModel: MomentumActionHeaderViewModel,
    },
    complication: {
      ComplicationItemSheetViewModel: ComplicationItemSheetViewModel,
      ComplicationContentViewModel: ComplicationContentViewModel,
      ComplicationHeaderViewModel: ComplicationHeaderViewModel,
    },
    trait: {
      TraitItemSheetViewModel: TraitItemSheetViewModel,
      TraitHeaderViewModel: TraitHeaderViewModel,
      TraitContentViewModel: TraitContentViewModel,
    },
  },
  /**
   * Ensures sheets are registered.
   */
  init: async () => {
    // Register sheet application classes. 
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.asset,
      sheet: AssetItemSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.fate_card,
      sheet: FateCardItemSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.health_condition,
      sheet: HealthConditionItemSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.injury,
      sheet: InjuryItemSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.illness,
      sheet: IllnessItemSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.mutation,
      sheet: MutationItemSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.language,
      sheet: LanguageItemSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.project,
      sheet: ProjectItemSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.recipe,
      sheet: RecipeItemSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.skill,
      sheet: SkillItemSheet,
    });
    FoundryWrapper.registerSheet({
      registry: FoundryWrapper.collections.documents.items,
      type: ITEM_TYPES.trait,
      sheet: TraitItemSheet,
    });
  },
};
