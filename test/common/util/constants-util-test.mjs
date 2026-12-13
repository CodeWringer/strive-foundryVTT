import { ConstantsUtil } from "../../../common/util/constants-utility.mjs";
import Test from "../../test.mjs";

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
        scope.then("initially doesn't have an asArray method", () =>
          given.asArray === undefined
        );

        constantsUtil.enrichConstant(given);

        scope.then("given now has an asArray method", () =>
          given.asArray !== undefined
        );

        scope.when("asArray is called", (scope) => {
          const r = given.asArray();

          scope.then("result has 3 elements and is [1, 2, 3]", () => 
            r.length === 3 && r[0] === 1 && r[1] === 2 && r[2] === 3
          );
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
        scope.then("initially doesn't have an asArray method", () =>
          given.asArray === undefined
        );

        const r = constantsUtil.getAsArray(given);

        scope.then("given still doesn't have an asArray method", () =>
          given.asArray === undefined
        );

        scope.then("result has 3 elements and is [1, 2, 3]", () => 
          r.length === 3 && r[0] === 1 && r[1] === 2 && r[2] === 3
        );
      });
    });
  }
}
