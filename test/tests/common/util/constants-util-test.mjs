import { ConstantsUtil } from "../../../../common/util/constants-utility.mjs";
import Test from "../../../test.mjs";

export default class ConstantsUtilTest extends Test {
  constructor(args = {}) {
    super({
      ...args,
      name: "ConstantsUtilTest",
    });
  }

  /** @override */
  _run(scope) {
    const constantsUtil = ConstantsUtil;

    scope.given("{ a: 1, b: 2, c: 3 }", (scope) => {
      const given = {
        a: 1,
        b: 2,
        c: 3,
      };

      scope.when("enrichConstant", (scope) => {
        scope.then("initially doesn't have an asArray method", (scope) => {
          scope.assert.isUndefined(given.asArray);
        });

        constantsUtil.enrichConstant(given);

        scope.then("given now has an asArray method", (scope) => {
          scope.assert.isNotUndefined(given.asArray);
        });

        scope.when("asArray is called", (scope) => {
          const r = given.asArray();

          scope.then("result has 3 elements and is [1, 2, 3]", (scope) => {
            scope.assert.equals(r, [1, 2, 3]);
          });
        });
      });
    });

    scope.given("{ a: 1, b: 2, c: 3 }", (scope) => {
      const given = {
        a: 1,
        b: 2,
        c: 3,
      };

      scope.when("getAsArray", (scope) => {
        scope.then("initially doesn't have an asArray method", (scope) => {
          scope.assert.isUndefined(given.asArray);
        });
        
        const r = constantsUtil.getAsArray(given);
        
        scope.then("given still doesn't have an asArray method", (scope) => {
          scope.assert.isUndefined(given.asArray);
        });

        scope.then("result has 3 elements and is [1, 2, 3]", (scope) => {
          scope.assert.equals(r, [1, 2, 3]);
        });
      });
    });
  }
}
