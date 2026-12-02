import GameSystemSettings from "../../../../business/setting/game-system-settings.mjs";
import { GameSystemUserSettings } from "../../../../business/setting/game-system-user-settings.mjs";
import { LIST_ITEM_EXPANSION_MODES } from "../../../../business/setting/list-item-expansion-modes.mjs";
import { StringUtil } from "../../../../common/util/string-utility.mjs";
import InputNumberSpinnerViewModel from "../../component/input-number-spinner/input-number-spinner-viewmodel.mjs";
import InputRichTextViewModel from "../../component/input-rich-text/input-rich-text-viewmodel.mjs";
import { LIST_HEADER_TYPES } from "../../component/list/list-header-types.mjs";
import { TEMPLATES } from "../../templates.mjs";
import ViewModel, { ViewModelToolTipDefinition } from "../../view-model/view-model.mjs";
import BaseItemContentViewModel from "../base/base-item-content-viewmodel.mjs";
import ComplicationListViewModel from "../complication/complication-list-viewmodel.mjs";

export default class AssetContentViewModel extends BaseItemContentViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.item.asset.content; }

  /** @override */
  get clazz() { return AssetContentViewModel; }

  /**
   * @param {Object} args
   * @param {String | undefined} args.id Optional. Id used for the HTML element's id and name attributes. 
   * @param {ViewModel | undefined} args.parent Optional. Parent ViewModel instance of this instance. 
   * If undefined, then this ViewModel instance may be seen as a "root" level instance. A root level instance 
   * is expected to be associated with an actor sheet or item sheet or journal entry or chat message and so on.
   * @param {Boolean | undefined} args.isEditable If true, the sheet is editable. 
   * 
   * @param {AssetDocument} args.document The represented transient document instance. 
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
    this.vmBulk = new InputNumberSpinnerViewModel({
      id: "vmBulk",
      parent: this,
      isEditable: this.isEditable,
      value: this.document.bulk,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.asset.bulk"),
        element: "> > > .bulk",
      }),
      onChange: (newValue) => {
        this.document.bulk = newValue;
      },
    });
    this.vmQuality = new InputNumberSpinnerViewModel({
      id: "vmQuality",
      parent: this,
      isEditable: this.isEditable,
      value: this.document.quality,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.asset.quality"),
        element: "> > > .quality",
      }),
      onChange: (newValue) => {
        this.document.quality = newValue;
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
