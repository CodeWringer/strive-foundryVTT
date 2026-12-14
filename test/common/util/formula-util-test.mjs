import { FormulaUtil } from "../../../common/util/formula-utility.mjs";
import Test from "../../test.mjs";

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

    scope.given('33.11', (scope) => {
      const given = "33.11";

      scope.when("eval", (scope) => {
        const r = formulaUtil.eval(given);

        scope.then("result should be 33.11", () =>
          r === 33.11
        );
      });
    });

    scope.given('(33.11 - 5) / 2', (scope) => {
      const given = "(33.11 - 5) / 2";

      scope.when("eval", (scope) => {
        const r = formulaUtil.eval(given);

        scope.then("result should be 14.055", () =>
          r === 14.055
        );
      });
    });

    scope.given('10 - 7 / -2 * 2', (scope) => {
      const given = "10 - 7 / -2 * 2";

      scope.when("eval", (scope) => {
        const r = formulaUtil.eval(given);

        scope.then("result should be 17", () =>
          r === 17
        );
      });
    });

    scope.given('-33.11 - 3 - ((10 - 7 / 2 * 2) / 3) / 2 + 2 * 2', (scope) => {
      const given = "-33.11 - 3 - ((10 - 7 / 2 * 2) / 3) / 2 + 2 * 2";

      scope.when("eval", (scope) => {
        const r = formulaUtil.eval(given);

        scope.then("result should be -32.61", () =>
          r === -32.61
        );
      });
    });

    scope.given('(3 * +2 + (7 - (-  1))) / -2', (scope) => {
      const given = "(3 * +2 + (7 - (-  1))) / -2";

      scope.when("eval", (scope) => {
        const r = formulaUtil.eval(given);

        scope.then("result should be -7", () =>
          r === -7
        );
      });
    });
  }
}
