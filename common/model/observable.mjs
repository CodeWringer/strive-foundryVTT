import { Callbacks } from "./callbacks.mjs";

/**
 * Wraps a value whose changes can be observed via a `onChange` callback. 
 * 
 * @property {Any | null} value The current value. Changes to this invoke the `onChange` callback. 
 * @property {Any | null} default A default value to use in case `value` is undefined. 
 * 
 * @property {Callbacks} onChange Invoked when the value changes. Arguments: 
 * * `newValue: Any`
 * * `oldValue: Any`
 */
export default class Observable {
  /**
   * @type {Any | null}
   * @private
   */
  #value;
  /**
   * Returns the current value. 
   * @type {Any | null}
   */
  get value() { return this.#value; }
  /**
   * Sets the new value and invokes the `onChange` callback. 
   * @param {Any} value 
   */
  set value(value) {
    const old = this.#value;
    this.#value = value;
    this.onChange.invoke(value, old);
  }

  /**
   * @param {Object} args 
   * @param {Any | undefined} args.value 
   * * default `args.default` or `null`
   * @param {Any | undefined} args.default 
   * @param {Function<void> | undefined} args.onChange Invoked when the value changes. Arguments: 
   * * `newValue: Any`
   * * `oldValue: Any`
   */
  constructor(args = {}) {
    this.default = args.default ?? null;
    this.#value = args.value ?? this.default;

    this.onChange = new Callbacks();
    this.onChange.add(args.onChange);
  }
}
