import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { UuidUtil } from "../../../../common/util/uuid-utility.mjs";
import { FoundrySchemaFields } from "../../../../foundry-interop/data-model-wrapper.mjs";

/**
 * Declares a Momentum Action. 
 * 
 * @property {FoundrySchemaFields.StringField} id
 * @property {FoundrySchemaFields.StringField} img
 * @property {FoundrySchemaFields.SchemaField} desperate
 * @property {FoundrySchemaFields.StringField} desperate.img
 * @property {FoundrySchemaFields.StringField} desperate.name
 * @property {FoundrySchemaFields.NumberField} desperate.cost
 * @property {FoundrySchemaFields.StringField} desperate.description
 * @property {FoundrySchemaFields.SchemaField} heroic
 * @property {FoundrySchemaFields.StringField} heroic.name
 * @property {FoundrySchemaFields.StringField} heroic.img
 * @property {FoundrySchemaFields.NumberField} heroic.cost
 * @property {FoundrySchemaFields.StringField} heroic.description
 * 
 * @extends FoundrySchemaFields.SchemaField
 */
export default class MomentumActionField extends FoundrySchemaFields.SchemaField {
  constructor(options = {}) {
    const fields = {
      id: new FoundrySchemaFields.StringField({
        nullable: false,
        required: true,
        initial: UuidUtil.createUuid(),
      }),
      img: new FoundrySchemaFields.StringField({
        nullable: false,
        initial: "",
      }),
      desperate: new FoundrySchemaFields.SchemaField({
        name: new FoundrySchemaFields.StringField({
          nullable: false,
          required: true,
          initial: StringUtil.getLoca("system.item.momentumAction.desperate.defaultName"),
        }),
        img: new FoundrySchemaFields.StringField({
          nullable: false,
          required: true,
          initial: "systems/strive/presentation/image/desperate-measure.svg",
        }),
        momentumChange: new FoundrySchemaFields.NumberField({
          nullable: false,
          required: true,
          initial: 0,
          integer: true,
        }),
        description: new FoundrySchemaFields.HTMLField({
          nullable: false,
          required: true,
          initial: "",
        }),
      }),
      heroic: new FoundrySchemaFields.SchemaField({
        name: new FoundrySchemaFields.StringField({
          nullable: false,
          required: true,
          initial: StringUtil.getLoca("system.item.momentumAction.heroic.defaultName"),
        }),
        img: new FoundrySchemaFields.StringField({
          nullable: false,
          required: true,
          initial: "systems/strive/presentation/image/heroic-act.svg",
        }),
        momentumChange: new FoundrySchemaFields.NumberField({
          nullable: false,
          required: true,
          initial: 0,
          integer: true,
        }),
        description: new FoundrySchemaFields.HTMLField({
          nullable: false,
          required: true,
          initial: "",
        }),
      }),
    };
    super(fields, options);
  }
}