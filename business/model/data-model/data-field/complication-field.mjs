import { UuidUtil } from "../../../../common/util/uuid-utility.mjs";
import { FoundrySchemaFields } from "../../../../foundry-interop/data-model-wrapper.mjs";

/**
 * Declares a Complication of a Project or of an Asset. 
 * 
 * @param {FoundrySchemaFields.StringField} id
 * @param {FoundrySchemaFields.StringField} name
 * @param {FoundrySchemaFields.HTMLField} description
 * @param {FoundrySchemaFields.StringField} img
 * 
 * @extends FoundrySchemaFields.SchemaField
 */
export default class ComplicationField extends FoundrySchemaFields.SchemaField {
  constructor(options = {}) {
    const fields = {
      id: new FoundrySchemaFields.StringField({
        nullable: false,
        required: true,
        initial: UuidUtil.createUuid(),
      }),
      name: new FoundrySchemaFields.StringField({
        nullable: false,
        required: true,
        initial: "",
      }),
      description: new FoundrySchemaFields.HTMLField({
        nullable: false,
        required: true,
        initial: "",
      }),
      img: new FoundrySchemaFields.StringField({
        nullable: false,
        initial: "",
      }),
    };
    super(fields, options);
  }
}