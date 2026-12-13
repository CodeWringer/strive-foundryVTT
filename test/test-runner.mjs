import Test from "./test.mjs";

export default class TestRunner {
  /**
   * Test definitions/constructor functions. 
   * @type {Array<Test>}
   */
  #tests;

  /**
   * Test instances. 
   * @type {Array<Test>}
   * @private
   */
  #testInstances = [];
  /**
   * Returns the run tests. 
   * @type {Array<Test>}
   * @private
   */
  get tests() { return this.#testInstances; }

  /**
   * @param {Object} args 
   * @param {Array<Test> | undefined} args.tests 
   */
  constructor(args = {}) {
    this.#tests = args.tests ?? [];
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
    const sorted = this.#tests.concat([]);

    // TODO

    return sorted;
  }
}
