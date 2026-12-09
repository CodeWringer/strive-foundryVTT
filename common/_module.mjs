import { ArrayUtil } from "./util/array-utility.mjs"
import { ConstantsUtil } from "./util/constants-utility.mjs"
import { PropertyUtil } from "./util/property-utility.mjs"
import { StringUtil } from "./util/string-utility.mjs"
import { UuidUtil } from "./util/uuid-utility.mjs"
import { ValidationUtil } from "./util/validation-utility.mjs"
import { ExtenderUtil } from "./util/extender-util.mjs"
import { LOG_LEVELS } from "./logging/log-levels.mjs"
import { ConsoleLogger } from "./logging/console-logger.mjs"
import { FormulaUtil } from "./util/formula-utility.mjs"
import { Callbacks } from "./model/callbacks.mjs"
import Observable from "./model/observable.mjs"

/**
 * Contains all shared classes and utilities that find use in the other modules, 
 * and which cannot be cleanly integrated into them. 
 */
export const common = {
  /**
   * Contains all the global singleton utilities for various, stateless purposes. 
   */
  util: {
    array: ArrayUtil,
    constants: ConstantsUtil,
    extender: ExtenderUtil,
    property: PropertyUtil,
    string: StringUtil,
    uuid: UuidUtil,
    validation: ValidationUtil,
    formula: FormulaUtil,
  },
  logging: {
    ConsoleLogger: ConsoleLogger,
    LOG_LEVELS: LOG_LEVELS,
  },
  model: {
    Callbacks: Callbacks,
    Observable: Observable,
  },
};
