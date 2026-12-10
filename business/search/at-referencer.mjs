import { PropertyUtil } from "../../common/util/property-utility.mjs";
import { ValidationUtil } from "../../common/util/validation-utility.mjs";

/**
 * Provides a means of resolving "@"-references, using a given document. 
 * 
 * For a document to support the `AtReferencer`, it must implement a `resolveReference` method, 
 * which is expected to return the resolved reference, or `undefined`, with the following arguments. 
 * How it resolves a reference is ultimately its own business, but you can reasonably expect that when 
 * a human-readable name is available, that it should be used for resolution. 
 * * `reference: String` - A string that represents the term to search for, which may contain a 
 * localized type specification. E.g. `"Asset:Heavy Armor"`
 */
export default class AtReferencer {
  /**
   * The regular expression pattern used to identify all `@`-references. 
   * 
   * @type {String}
   * @constant
   * @static
   * @readonly
   */
  static REGEX_PATTERN_AT_REFERENCE = /@[^\s$]+/g;

  /**
   * The regular expression pattern used to find out if an `@`-reference 
   * contains a property path. 
   * 
   * @type {String}
   * @constant
   * @static
   * @readonly
   */
  static REGEX_PATTERN_PROPERTY_PATH = /(\.|\[)[^\s-/*+]+/ig;

  /**
   * Returns the property values identified by the `@`-denoted references in the given string, 
   * from the given document. 
   * @param {object} args
   * @param {String} args.str A string containing `@`-denoted references. 
   * * E. g. `"@strength"` or localized `"@Stärke"`. 
   * * If a reference contains spaces, they must be replaced with underscores. 
   * E. g. `"@Heavy_Armor"`, instead of `"@Heavy Armor"`
   * * *May* contain property paths! E. g. `@a_fate_card.cost.miFP`. 
   * @param {Object} args.source The object to try and resolve the references in. 
   * @returns {Map<String, Any | undefined>} A map of the reference key, including the `@`-symbol, to its resolved reference. 
   * * Only contains unique entries. No reference is included more than once. 
   */
  resolveReferences(args = {}) {
    const result = new Map();

    // Get all references from the given string. 
    const references = this.getReferencesIn(args.str);
    if (references.length === 0) {
      return result;
    }
    
    // Resolve each reference, one by one. 
    for (const reference of references) {
      // Only consider as yet unhandled references. 
      if (result.has(reference)) continue;

      const resolvedReference = this.resolveReference({
        reference: reference,
        source: args.source,
      });
      result.set(reference, resolvedReference);
    }

    return result;
  }

  /**
   * Tries to return a match for the given reference, within the given document. 
   * 
   * Expects the source to implement a `resolveReference` method, which is expected to return 
   * the resolved reference, or `undefined`, with the following arguments. How it resolves a 
   * reference is ultimately its own business, but you can reasonably expect that when a 
   * human-readable name is available, that it should be used for resolution. 
   * * `reference: String` - A string that represents the term to search for, which may contain a 
   * localized type specification. E.g. `"Asset:Heavy Armor"`
   * @param {object} args
   * @param {String} args.reference A `@`-denoted reference. 
   * * E. g. `"@strength"` or localized `"@Stärke"`. 
   * * If the reference contains spaces, they must be replaced with underscores. 
   * E. g. `"@Heavy_Armor"`, instead of `"@Heavy Armor"`
   * * *May* contain property paths! E. g. `@a_fate_card.cost.miFP`. 
   * * *May* contain localized type specification, which should narrow the search resolution! 
   * E. g. `@Fate-Card:a_fate_card`. 
   * @param {Object} args.source The object to try and resolve the references in. 
   * @returns {Any | undefined} The matched reference or undefined, 
   * if no match was found. 
   */
  resolveReference(args) {
    // Determine if the reference contains a property path. If so, it will be removed from the reference, 
    // and handled separately, below. 
    const hasPropertyPathMatch = args.reference.match(AtReferencer.REGEX_PATTERN_PROPERTY_PATH);
    const hasPropertyPath = ValidationUtil.isDefined(hasPropertyPathMatch);
    const reference = hasPropertyPath ? args.reference.substring(0, hasPropertyPathMatch.index) : args.reference;
    const sanitizedReference = reference
      .substring(1) // Substring(1) to remove the `@`. 
      .replaceAll("_", " ");
    
    // Resolve the reference itself. 
    let resolved;
    if (ValidationUtil.isDefined(args.source.resolveReference) && ValidationUtil.isFunction(args.source.resolveReference)) {
      // Let the source object handle resolution. 
      resolved = args.source.resolveReference(sanitizedReference);
    } else {
      // Try to resolve without help from the source, by looking through its property names and 
      // selecting its value, if it matches. This is expected to be more of a fallback, and is 
      // not the preferred path. 
      for (const propertyName in args.source) {
        if (!Object.hasOwn(args.source, propertyName)) continue;
        const comparableReference = sanitizedReference.toLowerCase();

        const comparablePropertyName = propertyName.toLowerCase();
        if (comparableReference != comparablePropertyName) continue;
        
        resolved = args.source[propertyName];
        break;
      }
    }

    // Handle a potential property path. 
    if (hasPropertyPath) {
      const propertyPath = args.reference.substring(hasPropertyPathMatch.index);
      return PropertyUtil.getByPath(resolved, propertyPath);
    }

    return undefined;
  }

  /**
   * Returns all `@` denoted references found in the given string. 
   * @param {String} str A string to look in for references. 
   * @returns {Array<String>}
   */
  getReferencesIn(str) {
    const references = str.match(AtReferencer.REGEX_PATTERN_AT_REFERENCE);
    if (references === undefined || references === null) {
      return [];
    } else {
      return references;
    }
  }
}
