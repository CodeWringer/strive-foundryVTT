import { FoundrySchemaFields } from "../../../../foundry-interop/data-model-wrapper.mjs";

/**
 * Declares an attribute (on a Character). 
 * 
 * @param {FoundrySchemaFields.StringField} name Internal name of the attribute, e.g. "agility".
 * @param {FoundrySchemaFields.NumberField} level The current raw level of the attribute.
 * 
 * @extends FoundrySchemaFields.SchemaField
 */
export default class CharacterAttributeField extends FoundrySchemaFields.SchemaField {
  constructor(options = {}) {
    const fields = {
      name: new FoundrySchemaFields.StringField(),
      level: new FoundrySchemaFields.NumberField({
        required: true,
        nullable: false,
        initial: 1,
        min: 0,
      }),
    };
    super(fields, options);
  }
}