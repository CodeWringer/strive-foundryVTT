/**
 * @property {String} description 
 * @property {Number} state 
 * See `TEST_RESULTS`
 * @property {Error | null} error
 */
export default class TestScopeResult {
  /**
   * @param {Object} args 
   * @param {String} args.description 
   * @param {Number} args.state 
   * See `TEST_RESULTS`
   * @param {Error | null} args.error
   */
  constructor(args = {}) {
    this.description = args.description;
    this.state = args.state;
    this.error = args.error ?? null;
  }
}
