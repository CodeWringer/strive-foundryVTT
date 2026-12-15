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
   * @type {Object}
   * @private
   */
  #context = {};
  /**
   * Returns a context `Object` that is available in this scope and 
   * passed to its subscopes. 
   * 
   * Inversely, includes the parent scope's context, which is flattened 
   * into _this_ context. 
   * @type {Object}
   * @readonly
   */
  get context() {
    if (ValidationUtil.isDefined(this.parentScope)) {
      return {
        ...this.parentScope.context,
        ...(this.#context ?? {}),
      };
    } else {
      return this.#context ?? {};
    }
  }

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
   * @param {Object | undefined} args.context The context that is available in this scope and 
   * passed to its subscopes. 
   */
  constructor(args = {}) {
    this.parentScope = args.parentScope;
    this.description = args.description ?? "";
    this.block = args.block ?? (() => { });
    this.#context = args.context ?? {};
  }

  /**
   * Creates and executes a new "Given" sub-scope. 
   * 
   * Typically used to set up variables for use in sub-scopes. 
   * 
   * @overload
   * @param {String} arg1 Description of the new scope. 
   * @param {Object} arg2 The context that is available in this scope and 
   * passed to its subscopes. 
   * @param {Function<void>} arg3 The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * @example
   * ```
   * scope.given("a valid object", { a: 2, b: 'A' }, (scope) => {
   *   const concat = `${scope.context.a}_${scope.context.b}`; // -> "2_A"
   *   // ...
   * });
   * ```
   * 
   * @overload
   * @param {String | Object} arg1 Description of the new scope OR 
   * the context that is available in this scope and passed to its subscopes. 
   * @param {Function<void>} arg2 The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * @example
   * ```
   * scope.given({ a: 2, b: 'A' }, (scope) => {
   *   const concat = `${scope.context.a}_${scope.context.b}`; // -> "2_A"
   *   // ...
   * });
   * ```
   * @example
   * ```
   * scope.given("nothing", (scope) => {
   *   // ...
   * });
   * ```
   * 
   * @overload
   * @param {Function<void>} arg1 The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * 
   * @returns {Promise<void>}
   * @async
   */
  async given(arg1, arg2, arg3) {
    return await this.#launchSubscopeWithOptionals("Given", arg1, arg2, arg3);
  }

  /**
   * Creates and executes a new "When" sub-scope. 
   * 
   * Typically used to set up variables for use in sub-scopes. 
   * 
   * @overload
   * @param {String} arg1 Description of the new scope. 
   * @param {Object} arg2 The context that is available in this scope and 
   * passed to its subscopes. 
   * @param {Function<void>} arg3 The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * @example
   * ```
   * scope.when("a valid object", { a: 2, b: 'A' }, (scope) => {
   *   const concat = `${scope.context.a}_${scope.context.b}`; // -> "2_A"
   *   // ...
   * });
   * ```
   * 
   * @overload
   * @param {String | Object} arg1 Description of the new scope OR 
   * the context that is available in this scope and passed to its subscopes. 
   * @param {Function<void>} arg2 The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * @example
   * ```
   * scope.when({ a: 2, b: 'A' }, (scope) => {
   *   const concat = `${scope.context.a}_${scope.context.b}`; // -> "2_A"
   *   // ...
   * });
   * ```
   * @example
   * ```
   * scope.when("My description", (scope) => {
   *   // ...
   * });
   * ```
   * 
   * @overload
   * @param {Function<void>} arg1 The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * 
   * @returns {Promise<void>}
   * @async
   */
  async when(arg1, arg2, arg3) {
    return await this.#launchSubscopeWithOptionals("When", arg1, arg2, arg3);
  }

  /**
   * Creates and executes a new "Then" sub-scope. 
   * 
   * Typically used to set up variables for use in sub-scopes. 
   * 
   * @overload
   * @param {String} arg1 Description of the new scope. 
   * @param {Object} arg2 The context that is available in this scope and 
   * passed to its subscopes. 
   * @param {Function<void>} arg3 The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * @example
   * ```
   * scope.then("a valid object", { a: 2, b: 'A' }, (scope) => {
   *   const concat = `${scope.context.a}_${scope.context.b}`; // -> "2_A"
   *   // ...
   * });
   * ```
   * 
   * @overload
   * @param {String | Object} arg1 Description of the new scope OR 
   * the context that is available in this scope and passed to its subscopes. 
   * @param {Function<void>} arg2 The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * @example
   * ```
   * scope.then({ a: 2, b: 'A' }, (scope) => {
   *   const concat = `${scope.context.a}_${scope.context.b}`; // -> "2_A"
   *   // ...
   * });
   * ```
   * @example
   * ```
   * scope.then("My description", (scope) => {
   *   // ...
   * });
   * ```
   * 
   * @overload
   * @param {Function<void>} arg1 The code block that belongs to this scope. Arguments: 
   * * `scope: TestScope` - A new sub-scope, which offers the `given()`, `when()` and `then()` API. 
   * 
   * @returns {Promise<void>}
   * @async
   */
  async then(arg1, arg2, arg3) {
    return await this.#launchSubscopeWithOptionals("Then", arg1, arg2, arg3);
  }

  /**
   * Provides a DSL for common assertions in testing. 
   * @readonly
   */
  assert = {
    /**
     * Asserts that both given objects are value-equal.
     * @param {Any} a Object to compare. 
     * @param {Any} b Object to compare with. 
     * @throws {AssertionError} On failed validation. 
     */
    equals: (a, b) => {
      if (ValidationUtil.isObject(a) && ValidationUtil.isObject(b)) {
        // Compare a against b.
        for (const propertyName in a) {
          if (!Object.hasOwn(a, propertyName)) continue;

          const property = a[propertyName];
          if (b[propertyName] === undefined) {
            throw new AssertionError(`${JSON.stringify(a)} and ${JSON.stringify(b)} are not equal`);
          }
          try {
            this.assert.equals(property, b[propertyName])
          } catch (error) {
            throw new AssertionError(`${JSON.stringify(a)} and ${JSON.stringify(b)} are not equal`);
          }
        }
        // Compare b against a.
        for (const propertyName in b) {
          if (!Object.hasOwn(b, propertyName)) continue;

          const property = b[propertyName];
          if (a[propertyName] === undefined) {
            throw new AssertionError(`${JSON.stringify(a)} and ${JSON.stringify(b)} are not equal`);
          }
          try {
            this.assert.equals(property, a[propertyName])
          } catch (error) {
            throw new AssertionError(`${JSON.stringify(a)} and ${JSON.stringify(b)} are not equal`);
          }
        }
      } else if (ValidationUtil.isArray(a) && ValidationUtil.isArray(b)) {
        if (a.length !== b.length) {
          throw new AssertionError(`${JSON.stringify(a)} and ${JSON.stringify(b)} are not equal`);
        }
        try {
          for (let i = 0; i < a.length; i++) {
            this.assert.equals(a[i], b[i]);
          }
        } catch (error) {
          throw new AssertionError(`${JSON.stringify(a)} and ${JSON.stringify(b)} are not equal`);
        }
      } else {
        if (a !== b) {
          throw new AssertionError(`${a} and ${b} are not equal`);
        }
      }
    },

    /**
     * Asserts that the given `value` is equal to `undefined`. 
     * @param {Any | undefined} value The value to verify. 
     * @throws {AssertionError} On failed validation. 
     */
    isUndefined(value) {
      if (value !== undefined) throw new AssertionError(`${value} is not undefined`);
    },

    /**
     * Asserts that the given `value` is NOT equal to `undefined`. 
     * @param {Any} value The value to verify. 
     * @throws {AssertionError} On failed validation. 
     */
    isNotUndefined(value) {
      if (value === undefined) throw new AssertionError(`${value} is undefined`);
    },

    /**
     * Asserts that the given `callback` throws an error. 
     * @param {Function<void>} callback A code-block that receives no arguments and 
     * is not expected to return anything. 
     * @throws {AssertionError} On failed validation. 
     */
    throws: async (callback) => {
      try {
        await callback();
      } catch (error) {
        return;
      }
      throw new AssertionError("Should have thrown, but didn't");
    },

    /**
     * Asserts that the given `callback` does NOT throw an error. 
     * @param {Function<void>} callback A code-block that receives no arguments and 
     * is not expected to return anything. 
     * @throws {AssertionError} On failed validation. 
     */
    doesNotThrow: async (callback) => {
      try {
        await callback();
      } catch (error) {
        throw new AssertionError("Should not have thrown, but did");
      }
    },
  };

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
   * @param {String} prefix 
   * @param {String | Object | Function<void>} arg1 
   * @param {Object | Function<void> | undefined} arg2 
   * @param {Function<void> | undefined} arg3 
   * @returns {Promise<void>}
   */
  async #launchSubscopeWithOptionals(prefix, arg1, arg2, arg3) {
    let description;
    let context;
    let block;

    if (arg1 !== undefined && arg2 !== undefined && arg3 !== undefined) {
      context = arg2;
      block = arg3;
      description = `${prefix} ${arg1}; ${JSON.stringify(context)}`;
    } else if (arg1 !== undefined && arg2 !== undefined) {
      if (ValidationUtil.isString(arg1)) {
        description = `${prefix} ${arg1}`;
      } else {
        context = arg1;
        description = `${prefix} ${JSON.stringify(context)}`;
      }
      block = arg2;
    } else if (arg1 !== undefined) {
      description = prefix;
      block = arg1;
    } else {
      throw new Error(`Bad '${prefix}' invocation - requires at least one argument`);
    }
    return await this.#runSubScope(description, context, block);
  }

  /**
   * Creates and executes a new sub-scope. 
   * @param {String | undefined} description Description of the new scope. 
   * @param {Object | undefined} context 
   * @param {Function<void>} block The code block that belongs to this scope.
   * @returns {Promise<void>}
   * @async
   * @private
   */
  async #runSubScope(description, context, block) {
    const subscope = new TestScope({
      parentScope: this,
      description: description,
      block: block,
      context: context,
    });
    this.#subscopes.push(subscope);
    return await subscope._run();
  }
}
