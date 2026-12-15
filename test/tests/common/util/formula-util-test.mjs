import { FormulaUtil } from "../../../../common/util/formula-utility.mjs";
import Test from "../../../test.mjs";

export default class FormulaUtilTest extends Test {
  constructor(args = {}) {
    super({
      ...args,
      name: "FormulaUtilTest",
    });
  }

  /** @override */
  _run(scope) {
    const formulaUtil = FormulaUtil;

    scope.given({ given: "33.11", }, (scope) => {
      
      scope.when("eval", (scope) => {
        const r = formulaUtil.eval(scope.context.given);
        scope.then("result should be", { expected: 33.11, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.given({ given: "(33.11 - 5) / 2", }, (scope) => {

      scope.when("eval", (scope) => {
        const r = formulaUtil.eval(scope.context.given);
        scope.then("result should be", { expected: 14.055, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.given({ given: "10 - 7 / -2 * 2", }, (scope) => {
      
      scope.when("eval", (scope) => {
        const r = formulaUtil.eval(scope.context.given);
        scope.then("result should be", { expected: 17, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.given({ given: "-33.11 - 3 - ((10 - 7 / 2 * 2) / 3) / 2 + 2 * 2", }, (scope) => {
      
      scope.when("eval", (scope) => {
        const r = formulaUtil.eval(scope.context.given);

        scope.then("result should be", { expected: -32.61, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.given({ given: "(3 * +2 + (7 - (-  1))) / -2", }, (scope) => {
      
      scope.when("eval", (scope) => {
        const r = formulaUtil.eval(scope.context.given);

        scope.then("result should be", { expected: -7, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });
  }
}
