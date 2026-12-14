import { ValidationUtil } from "../common/util/validation-utility.mjs";
import AssertionError from "./assertion-error.mjs";
import { TEST_RESULTS as TEST_BLOCK_RESULTS } from "./test-results.mjs";
import TestScopeResult from "./test-scope-result.mjs";

/**
 * Represents a hierarchical structure of a `Test`'s scopes. Each scope has its own executable 
 * code block and a descriptive name. The main API of this type are exposed through `given()`, 
 * `when()` and `then()`. 
 */
export default class TestScope {
  /**
   * @type {TestScopeResult | undefined}
   * @private
   */
  #result;
  /**
   * Returns the result of this scope. 
   * 
   * Note this will only become non-undefined after the code `block` has actually run!
   * @type {TestScopeResult | undefined}
   * @readonly
   */
  get result() {
    let state = TEST_BLOCK_RESULTS.SUCCEEDED;

    if (ValidationUtil.isDefined(this.#result)) {
      state = this.#result.state;
    }

    let isAnySubscopeUnsuccessful = false;
    for (const subscope of this.#subscopes) {
      if (ValidationUtil.isDefined(subscope.result) && subscope.result.state !== TEST_BLOCK_RESULTS.SUCCEEDED) {
        isAnySubscopeUnsuccessful = true;
        break;
      }
    }

    if (state === TEST_BLOCK_RESULTS.SUCCEEDED && isAnySubscopeUnsuccessful) {
      state = TEST_BLOCK_RESULTS.PARTIALLY_SUCCEEDED;
    }

    return new TestScopeResult({
      description: this.#result.description,
      state: state,
      error: this.#result.error,
    });
  }

  /**
   * @type {Array<TestScope>}
   * @private
   */
  #subscopes = [];
  /**
   * Returns all sub-scopes of this scope. 
   * @type {Array<TestScope>}
   * @readonly
   */
  get subscopes() { return this.#subscopes; }

  /**
   * Creates a new instance. 
   * 
   * ONLY use this to create a new instance if absolutely necessary! Under normal circumstances, 
   * you should NOT NEED to create instances manually! Use the `given()`, `when()` and `then()` 
   * methods on instances provided by your `Test`!
   * @param {Object} args 
   * @param {TestScope | undefined} args.parentScope Parent scope, if there is one. 
   * @param {String | undefined} args.description The description of this scope. 
   * @param {Function<Any> | undefined} args.block The code block of this scope. 
   */
  constructor(args = {}) {
    this.parentScope = args.parentScope;
    this.description = args.description ?? "";
    this.block = args.block ?? (() => { });
  }

  /**
   * Creates and executes a new "Given" sub-scope. 
   * 
   * Typically used to set-up variables for use sub-scopes. 
   * @param {String} description Description of the new scope. 
   * @param {Function<Any>} block The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * @returns {Promise<void>}
   * @async
   * @example
   * ```
   * scope.given("My description", (scope) => {
   *   // ...
   * });
   * ```
   */
  async given(description, block) {
    return await this.#runSubScope(`Given ${description}`, block);
  }

  /**
   * Creates and executes a new "When" sub-scope. 
   * 
   * Typically used to run a particular piece of the system-under-test, for example by calling 
   * one of its methods and storing the result in a variable. 
   * @param {String} description Description of the new scope. 
   * @param {Function<Any>} block The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * @returns {Promise<void>}
   * @async
   * @example
   * ```
   * scope.when("My description", (scope) => {
   *   // ...
   * });
   * ```
   */
  async when(description, block) {
    return await this.#runSubScope(`When ${description}`, block);
  }

  /**
   * Creates and executes a new "Then" sub-scope. 
   * 
   * Typically used to validate the result of the system-under-test. 
   * @param {String} description Description of the new scope. 
   * @param {Function<Boolean>} assertion A function that must return a `Boolean` value. 
   * Note this function receives no arguments and thus also does NOT offer the `given()`, 
   * `when()` and `then()` API. This is expected to be a leaf-function, at the end of a scope 
   * hierarchy. 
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
   * Creates and executes a new "Then" sub-scope, expecting an error to be thrown. 
   * 
   * Typically used to validate the result of the system-under-test. 
   * @param {Function<void>} block The code block that when run is expected to throw an error. 
   * @returns {Promise<void>}
   * @async
   */
  async thenItThrows(block) {
    return await this.#runSubScope("Then it throws", async () => {
      try {
        await block();
      } catch (error) {
        return;
      }
      throw new AssertionError("Should have thrown, but didn't");
    });
  }

  /**
   * Executes the code block of this scope. 
   * 
   * DON'T EXECUTE THIS FUNCTION unless you are absolutely sure it won't brick something! 
   * It is only exposed to allow the root scope of a `Test` to correctly run. 
   * @returns {Promise<void>}
   * @async
   * @package
   */
  async _run() {
    try {
      await this.block(this);
      this.#result = new TestScopeResult({
        description: this.description,
        state: TEST_BLOCK_RESULTS.SUCCEEDED,
      });
    } catch (error) {
      this.#result = new TestScopeResult({
        description: this.description,
        state: TEST_BLOCK_RESULTS.FAILED,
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
    const subscope = new TestScope({
      parentScope: this,
      description: description,
      block: block,
    });
    this.#subscopes.push(subscope);
    return await subscope._run();
  }
}
