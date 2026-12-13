import { TEST_RESULTS } from "./test-results.mjs";
import TestScopeResult from "./test-scope-result.mjs";

export default class TestScope {
  /**
   * @type {TestScopeResult | undefined}
   * @private
   */
  #result;
  /**
   * @type {TestScopeResult | undefined}
   * @readonly
   */
  get result() { return this.#result; }

  /**
   * @type {Array<TestScope>}
   * @private
   */
  #subScopes = [];
  /**
   * @type {Array<TestScope>}
   * @readonly
   */
  get subScopes() { return this.#subScopes; }

  /**
   * @param {Object} args 
   * @param {TestScope | undefined} args.parentScope 
   * @param {String | undefined} args.description 
   * @param {Function<Any> | undefined} args.block 
   */
  constructor(args = {}) {
    this.parentScope = args.parentScope;
    this.description = args.description ?? "";
    this.block = args.block ?? (() => { });
  }

  /**
   * Creates and executes a new "Given" sub-scope. 
   * @param {String} description Description of the new scope. 
   * @param {Function<Any>} block The code block that belongs to this scope.
   * @returns {Promise<void>}
   * @async
   */
  async given(description, block) {
    return await this.#runSubScope(`Given ${description}`, block);
  }

  /**
   * Creates and executes a new "When" sub-scope. 
   * @param {String} description Description of the new scope. 
   * @param {Function<Any>} block The code block that belongs to this scope.
   * @returns {Promise<void>}
   * @async
   */
  async when(description, block) {
    return await this.#runSubScope(`When ${description}`, block);
  }

  /**
   * Creates and executes a new "Then" sub-scope. 
   * @param {String} description Description of the new scope. 
   * @param {Function<Boolean>} assertion A function that must return a `Boolean` value. 
   * @returns {Promise<void>}
   * @async
   */
  async then(description, assertion) {
    return await this.#runSubScope(`Then ${description}`, () => {
      const assertionResult = typeof assertion === "function"
        ? assertion()
        : false;

      if (!assertionResult) {
        // TODO #788 More granular error tracking, perhaps with a DSL that allows readable assertions like "scope.assertEquals(a, b)" and such; And should allow defining an expected vs. an actual value
        throw new AssertionError();
      }
    });
  }

  /**
   * Executes the code block of this scope. 
   * @returns {Promise<void>}
   * @async
   * @protected
   */
  async _run() {
    try {
      await this.block(this);
      this.#result = new TestScopeResult({
        description: this.description,
        state: TEST_RESULTS.SUCCEEDED,
      });
    } catch (error) {
      this.#result = new TestScopeResult({
        description: this.description,
        state: TEST_RESULTS.FAILED,
        error: error,
      });
    }
  }

  /**
   * Creates and executes a new sub-scope. 
   * @param {String} description Description of the new scope. 
   * @param {Function<Any>} block The code block that belongs to this scope.
   * @returns {Promise<void>}
   * @async
   * @private
   */
  async #runSubScope(description, block) {
    const subScope = new TestScope({
      parentScope: this,
      description: description,
      block: block,
    });
    this.#subScopes.push(subScope);
    return await subScope._run();
  }
}
