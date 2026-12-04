import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { UuidUtil } from "../../../../common/util/uuid-utility.mjs";
import { FoundrySchemaFields } from "../../../../foundry-interop/data-model-wrapper.mjs";
import { TARGETING_TYPES } from "../../domain/const/targeting-types.mjs";
import GradedEffectField from "./graded-effect-field.mjs";
import ReferenceField from "./reference-field.mjs";

/**
 * Declares an Expertise. 
 * 
 * @property {FoundrySchemaFields.StringField} id 
 * @property {FoundrySchemaFields.StringField} img 
 * @property {FoundrySchemaFields.StringField} name 
 * @property {FoundrySchemaFields.HTMLField} description 
 * @property {FoundrySchemaFields.HTMLField} gmNotes 
 * @property {FoundrySchemaFields.NumberField} requiredLevel 
 * @property {FoundrySchemaFields.SchemaField} itemOrders 
 * @property {FoundrySchemaFields.NumberField} actionPoints
 * @property {FoundrySchemaFields.NumberField} distance
 * @property {FoundrySchemaFields.StringField} targetingType 
 * @property {FoundrySchemaFields.StringField} obstacle
 * @property {FoundrySchemaFields.StringField} opposedBy
 * @property {FoundrySchemaFields.SchemaField} gradedEffects 
 * @property {FoundrySchemaFields.ArrayField<GradedEffectField>} gradedEffects.entries 
 * 
 * @extends FoundrySchemaFields.SchemaField
 */
export default class ExpertiseField extends FoundrySchemaFields.SchemaField {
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
      name: new FoundrySchemaFields.StringField({
        nullable: false,
        initial: StringUtil.getLoca("system.item.expertise.defaultName"),
      }),
      description: new FoundrySchemaFields.HTMLField({
        blank: true,
        nullable: false,
        initial: "",
      }),
      gmNotes: new FoundrySchemaFields.HTMLField({
        nullable: true,
      }),
      requiredLevel: new FoundrySchemaFields.NumberField({
        nullable: false,
        required: true,
        integer: true,
        initial: 0,
        min: 0,
      }),
      itemOrders: new FoundrySchemaFields.SchemaField({}),
      actionPoints: new FoundrySchemaFields.NumberField({
        nullable: false,
        required: true,
        integer: true,
        initial: 0,
        min: 0,
      }),
      distance: new FoundrySchemaFields.NumberField({
        nullable: false,
        required: true,
        integer: true,
        initial: 0,
        min: 0,
      }),
      targetingType: new FoundrySchemaFields.StringField({
        nullable: false,
        initial: TARGETING_TYPES.none.name,
      }),
      obstacle: new FoundrySchemaFields.StringField({}),
      opposedBy: new ReferenceField({
        nullable: true,
        initial: null,
      }),
      gradedEffects: new FoundrySchemaFields.ArrayField(new GradedEffectField()),
    };
    super(fields, options);
  }
}
