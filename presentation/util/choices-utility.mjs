import { ConstantsUtil } from "../../common/util/constants-utility.mjs";
import { StringUtil } from "../../common/util/string-utility.mjs";
import { ValidationUtil } from "../../common/util/validation-utility.mjs";
import ChoiceOption from "../model/choice-option.mjs";

/**
 * @constant
 */
export const ChoicesUtil = {
  /**
  * Returns an array of `ChoiceOption`s, based on the given constants object. 
  * @param {Object} constantsObject Any constants object.
  * @param {String | undefined} iconCssClass Additional CSS classes to add to the 
  * icon, if it is defined.
  * @returns {Array<ChoiceOption>}
  */
  getAsChoices: (constantsObject, iconCssClass) => {
    return ConstantsUtil._getAsArray(constantsObject, undefined, (entry) => {
      const localizedName = ValidationUtil.isDefined(entry.localizableName) 
        ? StringUtil.getLoca(entry.localizableName) 
        : undefined;
      const icon = entry.img ?? entry.icon;
  
      return new ChoiceOption({
        value: entry.name,
        localizedValue: localizedName,
        icon: icon,
        iconCssClass: iconCssClass,
      });
    });
  },
}
