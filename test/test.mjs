import { TEST_RESULTS } from "./test-results.mjs";
import TestScopeResult from "./test-scope-result.mjs";
import TestScope from "./test-scope.mjs";

/**
 * Defines an executable test. 
 * 
 * @abstract Inheritors MUST override:
 * * `async _run()`
 * 
 */
export default class Test {
  /**
   * @type {TestScope}
   * @private
   */
  #rootScope;
  /**
   * @type {TestScope}
   * @readonly
   */
  get rootScope() { return this.#rootScope; }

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
   * @param {Object} args 
   * @param {String | undefined} args.name Name of the test
   * @param {Array<Test> | undefined} args.requires Other tests that must precede this one's execution. 
   */
  constructor(args = {}) {
    this.name = args.name ?? "Anonymous";
    this.requires = args.requires ?? [];

    this.#rootScope = new TestScope({
      description: this.name,
      block: async () => {
        await this._run(this.#rootScope);
      },
    });
  }

  /**
   * Executes the test and returns its result. 
   * @returns {Promise<void>}
   * @async
   */
  async run() {
    for (const requirement of this.requires) {
      if (requirement.result === undefined || requirement.result.state !== TEST_RESULTS.SUCCEEDED) {
        this.#result = new TestScopeResult({
          description: this.name,
          state: TEST_RESULTS.SKIPPED,
        });
        return;
      }
    }

    await this.#rootScope._run();
    
    this.#result = this.#rootScope.result;
  }

  /**
   * Executes the test and returns its result. 
   * @param {TestScope} scope 
   * @returns {Promise<void>}
   * @abstract
   * @async
   * @protected
   */
  async _run(scope) { throw new Error("No Test body defined"); }
}
