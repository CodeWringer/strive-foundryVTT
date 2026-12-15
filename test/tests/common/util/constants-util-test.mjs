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

    scope.given({ given: { a: 1, b: 2, c: 3 }, }, (scope) => {

      scope.when("enrichConstant", (scope) => {
        scope.then("initially doesn't have an asArray method", (scope) => {
          scope.assert.isUndefined(scope.context.given.asArray);
        });

        constantsUtil.enrichConstant(scope.context.given);

        scope.then("given now has an asArray method", (scope) => {
          scope.assert.isNotUndefined(scope.context.given.asArray);
        });

        scope.when("asArray is called", (scope) => {
          const r = scope.context.given.asArray();

          scope.then("result has 3 elements and is", { expected: [1, 2, 3], }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });
      });
    });

    scope.given({ given: { a: 1, b: 2, c: 3 }, }, (scope) => {

      scope.when("getAsArray", (scope) => {
        scope.then("initially doesn't have an asArray method", (scope) => {
          scope.assert.isUndefined(scope.context.given.asArray);
        });
        
        const r = constantsUtil.getAsArray(scope.context.given);
        
        scope.then("given still doesn't have an asArray method", (scope) => {
          scope.assert.isUndefined(scope.context.given.asArray);
        });

        scope.then("result has 3 elements and is", { expected: [1, 2, 3], }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });
  }
}
