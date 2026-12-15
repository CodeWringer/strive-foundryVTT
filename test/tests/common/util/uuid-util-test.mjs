import { UuidUtil } from "../../../../common/util/uuid-utility.mjs";
import Test from "../../../test.mjs";

export default class UuidUtilTest extends Test {
  constructor(args = {}) {
    super({
      ...args,
      name: "UuidUtilTest",
    });
  }

  /** @override */
  _run(scope) {
    const util = UuidUtil;

    scope.when("createUuid", (scope) => {

      scope.given({ useProperFormat: false }, (scope) => {
        const r = util.createUuid(scope.context.useProperFormat);
        scope.then("it has length = 16", (scope) => {
          scope.assert.equals(r.length, 16);
        });
      });
      
      scope.given({ useProperFormat: true }, (scope) => {
        const r = util.createUuid(scope.context.useProperFormat);
        scope.then("it has length = 36", (scope) => {
          scope.assert.equals(r.length, 36);
        });
      });

    });

    scope.when("sanitizeId", (scope) => {

      scope.given({ given: "aBc$_d-ef123" }, (scope) => {
        const r = util.sanitizeId(scope.context.given);
        scope.then("r is 'aBcd-ef123'", (scope) => {
          scope.assert.equals(r, "aBcd-ef123");
        });
      });

    });
  }
}
