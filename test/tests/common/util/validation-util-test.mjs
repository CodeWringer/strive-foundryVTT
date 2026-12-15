import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import Test from "../../../test.mjs";

export default class ValidationUtilTest extends Test {
  constructor(args = {}) {
    super({
      ...args,
      name: "ValidationUtilTest",
    });
  }

  /** @override */
  _run(scope) {
    const util = ValidationUtil;

    scope.when("propertiesDefined", (scope) => {
      scope.given({ given: { a: 2, b: "null", c: null }}, (scope) => {
        
        scope.when({ arg: ['a', 'b'] }, (scope) => {
          const r = util.propertiesDefined(scope.context.given, scope.context.arg);
          scope.then("r is true", (scope) => {
            scope.assert.equals(r, true);
          });
        });
        
        scope.when({ arg: ['d'] }, (scope) => {
          const r = util.propertiesDefined(scope.context.given, scope.context.arg);
          scope.then("r is false", (scope) => {
            scope.assert.equals(r, false);
          });
        });

      });
    });

    scope.when("isDefined", (scope) => {
      scope.given({ a: 2, b: null }, (scope) => {

        scope.when("a", (scope) => {
          const r = util.isDefined(scope.context.a);
          scope.then("r is true", (scope) => {
            scope.assert.equals(r, true);
          });
        });
        
        scope.when("b", (scope) => {
          const r = util.isDefined(scope.context.b);
          scope.then("r is false", (scope) => {
            scope.assert.equals(r, false);
          });
        });

      });
    });
  }
}
