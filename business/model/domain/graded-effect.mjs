import Persistable from "./persistable.mjs";
import { COMPARISON_OPERATORS, ComparisonOperator } from "./const/comparison-operators.mjs";
import { COMPARISON_TARGET_TYPES } from "./const/comparison-target-types.mjs";
import ComparisonTarget from "./comparison-target.mjs";
import Modifier from "./modifier.mjs";
import { Callbacks } from "../../../common/model/callbacks.mjs";

/**
 * Represents a graded effect. 
 * 
 * @property {ComparisonOperator} comparisonOperator 
 * @property {Number} threshold 
 * @property {ComparisonTarget} comparisonTarget 
 * @property {String | null} unstructured Free form text that may represent 
 * any effect, but without program support. 
 * @property {Array<Modifier>} modifiers Fire-and-forget modifiers that 
 * will be applied by this effect. 
 * 
 * @extends Persistable
 */
export default class GradedEffect extends Persistable {
  /** @override */
  static fromDto(dto) {
    return new GradedEffect({
      comparisonOperator: COMPARISON_OPERATORS[dto.comparisonOperator],
      threshold: dto.threshold,
      comparisonTarget: ComparisonTarget.fromDto(dto.comparisonTarget),
      unstructured: dto.unstructured,
      modifiers: dto.modifiers.map(it => Modifier.fromDto(it)),
    });
  }

  /**
   * @type {ComparisonOperator}
   * @private
   */
  #comparisonOperator = null;
  get comparisonOperator() { return this.#comparisonOperator; }
  set comparisonOperator(value) {
    const old = this.#comparisonOperator;
    this.#comparisonOperator = value;
    this.onChange.invoke("comparisonOperator", value, old);
  }

  /**
   * @type {Number}
   * @private
   */
  #threshold = 0;
  get threshold() { return this.#threshold; }
  set threshold(value) {
    const old = this.#threshold;
    this.#threshold = value;
    this.onChange.invoke("threshold", value, old);
  }

  /**
   * @type {ComparisonTarget}
   * @private
   */
  #comparisonTarget = null;
  get comparisonTarget() { return this.#comparisonTarget; }
  set comparisonTarget(value) {
    const old = this.#comparisonTarget;
    this.#comparisonTarget = value;
    this.onChange.invoke("comparisonTarget", value, old);
  }

  /**
   * @type {String | null}
   * @private
   */
  #unstructured = null;
  get unstructured() { return this.#unstructured; }
  set unstructured(value) {
    const old = this.#unstructured;
    this.#unstructured = value;
    this.onChange.invoke("unstructured", value, old);
  }

  /**
   * @param {Object} args 
   * @param {ComparisonOperator | undefined} args.comparisonOperator 
   * @param {Number | undefined} args.threshold 
   * @param {ComparisonTarget | undefined} args.comparisonTarget 
   * @param {String | undefined} args.unstructured Free form text that may represent 
   * any effect, but without program support. 
   * @param {Array<Modifier> | undefined} args.modifiers Fire-and-forget modifiers that 
   * will be applied by this effect. 
   * @param {Function<void> | undefined} args.onChange Invoked when any property value changes. Arguments: 
   * * `fieldName: String` - Name of the field/property on this instance that was changed. 
   * * `newValue: Any` - Value after the change, and the current value. 
   * * `oldValue: Any` - Value prior to the change. 
   */
  constructor(args = {}) {
    super(args);
    
    this.#comparisonOperator = args.comparisonOperator ?? COMPARISON_OPERATORS.less_equals;
    this.#threshold = args.threshold ?? 0;
    this.#comparisonTarget = args.comparisonTarget ?? new ComparisonTarget({
      type: COMPARISON_TARGET_TYPES.hit,
    });
    this.#unstructured = args.unstructured ?? null;
    this.modifiers = args.modifiers ?? [];

    this.onChange = new Callbacks();
    this.onChange.add(args.onChange);
  }

  /** @override */
  toDto() {
    return {
      comparisonOperator: this.comparisonOperator.name,
      threshold: this.threshold,
      comparisonTarget: this.comparisonTarget.toDto(),
      unstructured: this.unstructured,
      modifiers: this.modifiers.map(it => it.toDto()),
    };
  }
}
