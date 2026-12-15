/**
 * Utility for working with constant objects. 
 * @constant
 */
export const ConstantsUtil = {
  /**
   * Names of the properties to skip when invoking `getAsArray`. 
   * 
   * @type {Array<String>}
   * @constant
   */
  excludes: ["asArray", "_asArray"],
  
  /**
   * Enriches the given constants object, by adding a "asArray" method to it. 
   * 
   * @param {Object} constantsObject Any constants object.
   */
  enrichConstant: function(constantsObject) {
    constantsObject.asArray = function() {
      return ConstantsUtil.getAsArray(constantsObject);
    };
  },
  
  /**
  * Returns an array elements, based on the given constants object. 
  * @param {Object} constantsObject Any constants object.
  * @returns {Array<Any>}
  */
  getAsArray: function(constantsObject) {
    const result = [];
    const excludes = ConstantsUtil.excludes;
  
    for (const entryName in constantsObject) {
      if (!constantsObject.hasOwnProperty(entryName)) continue;
      if (excludes.find(it => it === entryName) !== undefined) continue;
  
      const entry = constantsObject[entryName];
      result.push(entry);
    }
  
    return result;
  },
}
