import ExpertiseDocument from "../../../../business/model/document/item/expertise-document.mjs";
import { SkillRollSchema } from "../../../../business/model/domain/dice/ability-roll/skill-roll-schema.mjs";
import { Sum, SumComponent } from "../../../../business/model/domain/summed-data.mjs";
import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import VisibilityRule from "../../../model/visibility-rule.mjs";
import AbilityLevelViewModel from "../../component/ability-level/ability-level-viewmodel.mjs";
import { TEMPLATES } from "../../templates.mjs";
import ViewModel, { ViewModelToolTipDefinition } from "../../view-model/view-model.mjs";
import BaseItemHeaderViewModel from "../base/base-item-header-viewmodel.mjs";

export default class ExpertiseHeaderViewModel extends BaseItemHeaderViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.item.expertise.header; }

  /** @override */
  get clazz() { return ExpertiseHeaderViewModel; }

  /**
   * @type {Number}
   * @readonly
   */
  get apCost() { return this.document.actionPoints.current ?? 0; }

  /**
   * @type {Boolean}
   * @readonly
   */
  get hasApCost() { return this.document.actionPoints.current > 0; }

  /** @override */
  get visibilityRules() {
    return super.visibilityRules.concat([
      new VisibilityRule({
        selector: ".ap-cost",
        shouldBeHidden: () => !this.hasApCost,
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
   * @param {Function | undefined} args.onNameClick Invoked when the name input is clicked. 
   * 
   * @param {ExpertiseDocument} args.document The represented transient document instance. 
   * @param {ActorSheet | ItemSheet} args.sheet The parent sheet instance. 
   */
  constructor(args = {}) {
    super(args);

    const diceCount = this.#getRollableDiceCount();
    this.vmLevel = new AbilityLevelViewModel({
      id: "vmLevel",
      parent: this,
      value: this.document.requiredLevel,
      diceCount: diceCount.total,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.expertise.level"),
      }),
      rollButtonToolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.expertise.roll"),
      }),
      onChange: (newValue) => {
        this.document.requiredLevel = newValue;
      },
      onRoll: async () => {
        const rollSchema = new SkillRollSchema({
          document: this.document.parentDocument,
        });
        const queried = await rollSchema.queryRollData();

        if (!ValidationUtil.isDefined(queried)) return; // User canceled. 

        const actor = this.document.parentDocument.parentDocument;

        const rollData = await rollSchema.getRollData(queried);
        const rollResult = await rollData.roll();
        await rollResult.sendToChat({
          visibilityMode: queried.visbilityMode,
          actor: actor,
          primaryTitle: actor.name,
          primaryImage: actor.img,
          secondaryTitle: this.document.name,
          secondaryImage: this.document.img,
        });
      },
    });

    this.vmApCost = new ViewModel({
      id: "ap-cost",
      parent: this,
      toolTip: new ViewModelToolTipDefinition({
        localized: StringUtil.getLoca("system.item.expertise.actionPoints"),
        element: "> .ap-cost",
      }),
    });
  }

  /**
   * @returns {Sum}
   * @private
   */
  #getRollableDiceCount() {
    const sumComps = [];
    const owningDocument = this.document.owningDocument;
    if (ValidationUtil.isDefined(owningDocument)) {
      const owningActor = owningDocument.owningDocument;

      if (ValidationUtil.isDefined(owningActor)) {
        for (const attribute of owningDocument.baseAttributes) {
          const level = (owningActor.attributes.find(it => it.name === attribute.name)).level;
          sumComps.push(new SumComponent(attribute.name, attribute.localizableName, level));
        }
      }
    }
    return new Sum(sumComps);
  }
}
