import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { UuidUtil } from "../../../../common/util/uuid-utility.mjs";
import { FoundrySchemaFields } from "../../../../foundry-interop/data-model-wrapper.mjs";
import ReferenceField from "./reference-field.mjs";

/**
 * Declares a property location, with asset references. 
 * 
 * @property {FoundrySchemaFields.StringField} id 
 * @property {FoundrySchemaFields.StringField} name 
 * @property {FoundrySchemaFields.ArrayField<ReferenceField>} assets 
 * 
 * @extends FoundrySchemaFields.SchemaField
 */
export default class PropertyLocationField extends FoundrySchemaFields.SchemaField {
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
        initial: StringUtil.getLoca("system.item.asset.location.unknownLocation"),
      }),
      assets: new FoundrySchemaFields.ArrayField(new ReferenceField(), {
        nullable: false,
        initial: [],
      }),
    };
    super(fields, options);
  }
}