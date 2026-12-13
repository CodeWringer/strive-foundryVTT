import Test from "./test.mjs";

/**
 * Defines and runs a suite of tests sequentially. 
 */
export default class TestRunner {
  /**
   * Test definitions/constructor functions. 
   * @type {Array<Test>}
   */
  #testDefinitions;

  /**
   * Test instances. 
   * @type {Array<Test>}
   * @private
   */
  #testInstances = [];
  /**
   * Returns the tests that were run. 
   * @type {Array<Test>}
   * @readonly
   */
  get tests() { return this.#testInstances; }

  /**
   * @param {Object} args 
   * @param {Array<Test> | undefined} args.tests A list of the **class definitions / constructors** of 
   * the tests that are to be run. 
   */
  constructor(args = {}) {
    this.#testDefinitions = args.tests ?? [];
  }

  /**
   * Executes all tests of this runner, and returns their results. 
   * @returns {Promise<void>}
   * @async
   */
  async run() {
    const sortedTests = this.#sortTests();

    for await (const testConstructor of sortedTests) {
      const testInstance = new testConstructor();
      this.#testInstances.push(testInstance);
      await testInstance.run();
    }
  }

  /**
   * Returns a precedence-sorted list of tests. 
   * @returns {Array<Test>}
   */
  #sortTests() {
    const sorted = this.#testDefinitions.concat([]);

    // TODO #788

    return sorted;
  }
}
