import { ITEM_TYPES } from "../../../../business/model/domain/const/item-types.mjs";
import GameSystemSettings from "../../../../business/setting/game-system-settings.mjs";
import { GameSystemUserSettings } from "../../../../business/setting/game-system-user-settings.mjs";
import { LIST_ITEM_EXPANSION_MODES } from "../../../../business/setting/list-item-expansion-modes.mjs";
import { StringUtil } from "../../../../common/util/string-utility.mjs";
import VisibilityRule from "../../../model/visibility-rule.mjs";
import InputNumberSpinnerViewModel from "../../component/input-number-spinner/input-number-spinner-viewmodel.mjs";
import InputReferenceViewModel from "../../component/input-reference/input-reference-viewmodel.mjs";
import InputRichTextViewModel from "../../component/input-rich-text/input-rich-text-viewmodel.mjs";
import { LIST_HEADER_TYPES } from "../../component/list/list-header-types.mjs";
import { TEMPLATES } from "../../templates.mjs";
import ViewModel, { ViewModelToolTipDefinition } from "../../view-model/view-model.mjs";
import BaseItemContentViewModel from "../base/base-item-content-viewmodel.mjs";
import ComplicationListViewModel from "../complication/complication-list-viewmodel.mjs";

export default class ProjectContentViewModel extends BaseItemContentViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.item.project.content; }

  /** @override */
  get clazz() { return ProjectContentViewModel; }

  /** @override */
  get visibilityRules() {
    return super.visibilityRules.concat([
      new VisibilityRule({
        selector: "> .complications",
        shouldBeHidden: () => !this.isEditable && this.document.complications.length < 1,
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
   * @param {ProjectDocument} args.document The represented transient document instance. 
   * @param {ActorSheet | ItemSheet} args.sheet The parent sheet instance. 
   */
  constructor(args = {}) {
    super(args);

    this.vmDescription = new InputRichTextViewModel({
      id: "vmDescription",
      parent: this,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.general.description"),
      }),
      value: this.document.description,
      onChange: (newValue) => {
        this.document.description = newValue;
      },
    });
    this.vmQuality = new InputNumberSpinnerViewModel({
      id: "vmQuality",
      parent: this,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.projectAndRecipe.quality"),
        element: "> div > div > .quality",
      }),
      min: 1,
      value: this.document.quality,
      onChange: (newValue) => {
        this.document.quality = newValue;
      },
    });
    this.vmPushes = new InputNumberSpinnerViewModel({
      id: "vmPushes",
      parent: this,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.project.pushes"),
        element: "> div > div > .pushes",
      }),
      min: 0,
      value: this.document.pushes,
      onChange: (newValue) => {
        this.document.pushes = newValue;
      },
    });
    this.vmProgressIncrement = new InputNumberSpinnerViewModel({
      id: "vmProgressIncrement",
      parent: this,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.projectAndRecipe.progress.increment.increment"),
        element: "> div > div > .progress-increment",
      }),
      min: 0,
      value: this.document.progress.increment,
      onChange: (newValue) => {
        this.document.progress.increment = newValue;
      },
    });
    this.vmProjectSkill = new InputReferenceViewModel({
      id: "vmProjectSkill",
      parent: this,
      acceptedTypes: [ITEM_TYPES.skill],
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.projectAndRecipe.skill"),
        element: "> div > .project-skill",
      }),
      value: this.document.projectSkill,
      onChange: (newValue) => {
        this.document.projectSkill = newValue;
      },
    });
    this.vmWorkRate = new InputNumberSpinnerViewModel({
      id: "vmWorkRate",
      parent: this,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.projectAndRecipe.workRate"),
        element: "> div > div > .work-rate",
      }),
      min: 0,
      value: this.document.workRate,
      onChange: (newValue) => {
        this.document.workRate = newValue;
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

    this.vmComplications = new ComplicationListViewModel({
      id: "vmComplications",
      parent: this,
      document: this.document,
      itemExpansionMode: itemExpansionMode,
      itemsInitiallyExpanded: itemsInitiallyExpanded,
      headerType: LIST_HEADER_TYPES.h1,
    });
  }
}
