import { TARGETING_TYPES } from "../../../../business/model/domain/const/targeting-types.mjs";
import { LIST_ITEM_EXPANSION_MODES } from "../../../../business/setting/list-item-expansion-modes.mjs";
import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import VisibilityRule from "../../../model/visibility-rule.mjs";
import { ChoicesUtil } from "../../../util/choices-utility.mjs";
import GradedEffectListViewModel from "../../component/graded-effect/graded-effect-list-viewmodel.mjs";
import InputDropDownViewModel from "../../component/input-choice/input-dropdown/input-dropdown-viewmodel.mjs";
import InputNumberSpinnerViewModel from "../../component/input-number-spinner/input-number-spinner-viewmodel.mjs";
import InputReferenceViewModel from "../../component/input-reference/input-reference-viewmodel.mjs";
import InputRichTextViewModel from "../../component/input-rich-text/input-rich-text-viewmodel.mjs";
import InputTextFieldViewModel from "../../component/input-textfield/input-textfield-viewmodel.mjs";
import { TEMPLATES } from "../../templates.mjs";
import ViewModel, { ViewModelToolTipDefinition } from "../../view-model/view-model.mjs";
import BaseItemContentViewModel from "../base/base-item-content-viewmodel.mjs";
import GameSystemSettings from "../../../../business/setting/game-system-settings.mjs";
import { GameSystemUserSettings } from "../../../../business/setting/game-system-user-settings.mjs";
import MomentumActionListViewModel from "../momentum-action/momentum-action-list.mjs";
import ExpertiseListViewModel from "../expertise/expertise-list.mjs";
import { ITEM_TYPES } from "../../../../business/model/domain/const/item-types.mjs";

export default class SkillContentViewModel extends BaseItemContentViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.item.skill.content; }

  /** @override */
  get clazz() { return SkillContentViewModel; }

  get hasDynamicContent() {
    return this.document.gradedEffects.entries > 0
      || this.document.actionPoints.current > 0
      || !this.document.distance.current === 0
      || this.document.targetingType.enabled
      || this.document.obstacle.enabled
      ;
  }

  /** @override */
  get visibilityRules() {
    return super.visibilityRules.concat([
      new VisibilityRule({
        selector: "> div > .divider1",
        shouldBeHidden: () => !this.isEditable && !this.hasDynamicContent,
      }),
      new VisibilityRule({
        selector: "> div > .divider2",
        shouldBeHidden: () => !this.isEditable && !ValidationUtil.isDefined(this.document.obstacle.current) && !ValidationUtil.isDefined(this.document.opposedBy.current),
      }),
      new VisibilityRule({
        selector: "> div > .graded-effects",
        shouldBeHidden: () => !this.isEditable && this.document.gradedEffects.entries.length < 1,
      }),
      new VisibilityRule({
        selector: "> div > div > .action-points",
        shouldBeHidden: () => !this.isEditable && this.document.actionPoints.current < 1,
      }),
      new VisibilityRule({
        selector: "> div > div > .distance",
        shouldBeHidden: () => !this.isEditable && this.document.distance.current === 0,
      }),
      new VisibilityRule({
        selector: "> div > div > .targeting-type",
        shouldBeHidden: () => !this.isEditable && this.document.targetingType.current.name === TARGETING_TYPES.none.name,
      }),
      new VisibilityRule({
        selector: "> div > div > .obstacle",
        shouldBeHidden: () => !this.isEditable && !ValidationUtil.isDefined(this.document.obstacle.current),
      }),
      new VisibilityRule({
        selector: "> div > div > .opposedBy",
        shouldBeHidden: () => !this.isEditable && !ValidationUtil.isDefined(this.document.opposedBy.current),
      }),
      new VisibilityRule({
        selector: "> .expertises",
        shouldBeHidden: () => !this.isEditable && this.document.expertises.length === 0,
      }),
      new VisibilityRule({
        selector: "> .momentum-actions",
        shouldBeHidden: () => !this.isEditable && this.document.momentumActions.length === 0,
      }),
    ]);
  }

  /**
   * @param {Object} args
   * @param {String | undefined} args.id Optional. Id used for the HTML element's id and name attributes. 
   * @param {ViewModel | undefined} args.parent Optional. Parent ViewModel instance of this instance. 
   * If undefined, then this ViewModel instance may be seen as a "root" level instance. A root level instance 
   * is expected to be associated with an actor sheet or item sheet or journal entry or chat message and so on.
   * @param {Boolean | undefined} args.isEditable If true, the sheet is editable. 
   * 
   * @param {SkillDocument} args.document The represented transient document instance. 
   * @param {ActorSheet | ItemSheet} args.sheet The parent sheet instance. 
   */
  constructor(args = {}) {
    super(args);

    this.vmDescription = new InputRichTextViewModel({
      id: "vmDescription",
      parent: this,
      isEditable: this.isEditable,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.general.description"),
      }),
      value: this.document.description,
      onChange: (newValue) => {
        this.document.description = newValue;
      },
    });
    this.vmActionPoints = new InputNumberSpinnerViewModel({
      id: "vmActionPoints",
      parent: this,
      value: this.document.actionPoints.current,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.skill.actionPoints"),
        element: "> div > div > .action-points",
      }),
      onChange: (newValue) => {
        this.document.actionPoints.current = newValue;
      },
    });
    this.vmDistance = new InputNumberSpinnerViewModel({
      id: "vmDistance",
      parent: this,
      value: this.document.distance.current,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.skill.distance"),
        element: "> div > div > .distance",
      }),
      onChange: (newValue) => {
        this.document.distance.current = newValue;
      },
    });

    const targetingTypeOptions = ChoicesUtil.getAsChoices(TARGETING_TYPES, "xl");
    let currentTargetingType = targetingTypeOptions[0];
    if (ValidationUtil.isDefined(this.document.targetingType.current)) {
      currentTargetingType = targetingTypeOptions.find(it => it.value === this.document.targetingType.current.name);
    }
    this.vmTargetingType = new InputDropDownViewModel({
      id: "vmTargetingType",
      parent: this,
      value: currentTargetingType,
      options: targetingTypeOptions,
      showValue: false,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.format(
          StringUtil.getLoca("system.domain.targetingType.targetingTypeOf"),
          currentTargetingType.localizedValue,
        ),
        element: "> div > div > .targeting-type",
      }),
      onChange: (newValue) => {
        this.document.targetingType.current = TARGETING_TYPES[newValue.value];
      },
    });

    this.vmObstacle = new InputTextFieldViewModel({
      id: "vmObstacle",
      parent: this,
      value: this.document.obstacle.current,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.skill.obstacle"),
        element: "> div > div > .obstacle",
      }),
      onChange: (newValue) => {
        this.document.obstacle.current = newValue;
      },
    });
    this.vmOpposedBy = new InputReferenceViewModel({
      id: "vmOpposedBy",
      parent: this,
      value: this.document.opposedBy.current,
      acceptedTypes: [ITEM_TYPES.skill],
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.skill.opposedBy"),
        element: "> div > div > .opposed-by",
      }),
      onChange: (newValue) => {
        this.document.opposedBy.current = newValue;
      },
    });

    this.vmGradedEffects = new GradedEffectListViewModel({
      id: "vmGradedEffects",
      parent: this,
      value: this.document.gradedEffects.entries,
      onChange: (newValue) => {
        this.document.gradedEffects.entries = newValue;
      },
    });

    // Lists

    let itemsInitiallyExpanded = false;
    const itemExpansionModeRaw = GameSystemSettings.get(GameSystemUserSettings.KEY_LIST_ITEM_EXPANSION_MODE);
    let itemExpansionMode = LIST_ITEM_EXPANSION_MODES.asArray().find(it => it.name === itemExpansionModeRaw) ?? LIST_ITEM_EXPANSION_MODES.window;
    if (!this.isEmbedded && itemExpansionModeRaw === LIST_ITEM_EXPANSION_MODES.inline.name) {
      itemExpansionMode = LIST_ITEM_EXPANSION_MODES.inline_locked;
      itemsInitiallyExpanded = true;
    }

    this.vmExpertises = new ExpertiseListViewModel({
      id: "vmExpertises",
      parent: this,
      document: this.document,
      itemExpansionMode: itemExpansionMode,
      itemsInitiallyExpanded: itemsInitiallyExpanded,
    });

    this.vmMomentumActions = new MomentumActionListViewModel({
      id: "vmMomentumActions",
      parent: this,
      itemExpansionMode: itemExpansionMode,
      itemsInitiallyExpanded: itemsInitiallyExpanded,
      document: this.document,
    });
  }
}
