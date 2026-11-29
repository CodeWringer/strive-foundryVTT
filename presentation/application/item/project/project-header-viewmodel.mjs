import ProjectDocument from "../../../../business/model/document/item/project-document.mjs";
import { StringUtil } from "../../../../common/util/string-utility.mjs";
import VisibilityRule from "../../../model/visibility-rule.mjs";
import InputSplitNumberSpinnerViewModel from "../../component/input-split-number-spinner/input-split-number-spinner-viewmodel.mjs";
import { TEMPLATES } from "../../templates.mjs";
import ViewModel, { ViewModelToolTipDefinition } from "../../view-model/view-model.mjs";
import BaseItemHeaderViewModel from "../base/base-item-header-viewmodel.mjs";

export default class ProjectHeaderViewModel extends BaseItemHeaderViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.item.project.header; }

  /** @override */
  get clazz() { return ProjectHeaderViewModel; }

  /** @override */
  get visibilityRules() {
    return super.visibilityRules.concat([
      new VisibilityRule({
        selector: "> .progress",
        shouldBeHidden: () => !this.isEmbedded,
      }),
    ]);
  }

  /**
   * @param {Object} args
   * @param {String | undefined} args.id Optional. Id used for the HTML element's id and name attributes. 
   * @param {ViewModel | undefined} args.parent Optional. Parent ViewModel instance of this instance. 
   * If undefined, then this ViewModel instance may be seen as a "root" level instance. A root level instance 
   * is expected to be associated with an actor sheet or item sheet or journal entry or chat message and so on.
   * @param {Boolean | undefined} args.isEditable If true, the sheet is in edit mode. 
   * 
   * @param {ProjectDocument} args.document The represented transient document instance. 
   * @param {ActorSheet | ItemSheet} args.sheet The parent sheet instance. 
   */
  constructor(args = {}) {
    super(args);

    this.vmProgress = new InputSplitNumberSpinnerViewModel({
      id: "vmProgress",
      parent: this,
      isEditable: this.isEditable,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.project.progress.progress"),
        element: "> .progress",
      }),
      current: {
        value: this.document.progress.current,
        min: 0,
        allowEditing: this.document.isEmbedded,
      },
      maximum: {
        value: this.document.progress.total,
        min: 0,
      },
      onChange: (newValue) => {
        this.document.progress.current = newValue.current;
        this.document.progress.total = newValue.maximum;
      },
    });
  }
}
