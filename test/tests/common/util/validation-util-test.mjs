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
      scope.given({ given: { a: 2, b: "null", c: null } }, (scope) => {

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

    scope.when("validateOrThrow", (scope) => {
      scope.given({ given: { a: 2, b: "null" } }, (scope) => {

        scope.when({ props: ["a", "b"], }, (scope) => {
          scope.then("it doesn't throw", (scope) => {
            scope.assert.doesNotThrow(() => {
              util.validateOrThrow(scope.context.given, scope.context.props)
            });
          });
        });

        scope.when({ props: ["c"], }, (scope) => {
          scope.then("it throws", (scope) => {
            scope.assert.throws(() => {
              util.validateOrThrow(scope.context.given, scope.context.props)
            });
          });
        });
      });
    });

    scope.when("isObject", (scope) => {
      
      scope.given({ given: { a: 2, b: "null" } }, (scope) => {
        const r = util.isObject(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: 42 }, (scope) => {
        const r = util.isObject(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "42" }, (scope) => {
        const r = util.isObject(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: [42] }, (scope) => {
        const r = util.isObject(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: (() => {}) }, (scope) => {
        const r = util.isObject(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.when("isArray", (scope) => {
      
      scope.given({ given: { a: 2, b: "null" } }, (scope) => {
        const r = util.isArray(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: 42 }, (scope) => {
        const r = util.isArray(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "42" }, (scope) => {
        const r = util.isArray(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: [42] }, (scope) => {
        const r = util.isArray(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: (() => {}) }, (scope) => {
        const r = util.isArray(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.when("isFunction", (scope) => {
      
      scope.given({ given: { a: 2, b: "null" } }, (scope) => {
        const r = util.isFunction(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: 42 }, (scope) => {
        const r = util.isFunction(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "42" }, (scope) => {
        const r = util.isFunction(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: [42] }, (scope) => {
        const r = util.isFunction(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: (() => {}) }, (scope) => {
        const r = util.isFunction(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.when("isNumber", (scope) => {
      
      scope.given({ given: { a: 2, b: "null" } }, (scope) => {
        const r = util.isNumber(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: 42 }, (scope) => {
        const r = util.isNumber(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "42" }, (scope) => {
        const r = util.isNumber(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: [42] }, (scope) => {
        const r = util.isNumber(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: (() => {}) }, (scope) => {
        const r = util.isNumber(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.when("isString", (scope) => {
      
      scope.given({ given: { a: 2, b: "null" } }, (scope) => {
        const r = util.isString(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: 42 }, (scope) => {
        const r = util.isString(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "42" }, (scope) => {
        const r = util.isString(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: [42] }, (scope) => {
        const r = util.isString(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: (() => {}) }, (scope) => {
        const r = util.isString(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.when("isBlank", (scope) => {
      
      scope.given({ given: 42 }, (scope) => {
        const r = util.isBlank(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "42" }, (scope) => {
        const r = util.isBlank(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: null }, (scope) => {
        const r = util.isBlank(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "" }, (scope) => {
        const r = util.isBlank(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "  " }, (scope) => {
        const r = util.isBlank(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

    });

    scope.when("isBlankOrUndefined", (scope) => {
      
      scope.given({ given: 42 }, (scope) => {
        const r = util.isBlankOrUndefined(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "42" }, (scope) => {
        const r = util.isBlankOrUndefined(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: null }, (scope) => {
        const r = util.isBlank(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "" }, (scope) => {
        const r = util.isBlankOrUndefined(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "  " }, (scope) => {
        const r = util.isBlankOrUndefined(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

    });

    scope.when("isNotBlankOrUndefined", (scope) => {
      
      scope.given({ given: 42 }, (scope) => {
        const r = util.isNotBlankOrUndefined(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "42" }, (scope) => {
        const r = util.isNotBlankOrUndefined(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: null }, (scope) => {
        const r = util.isBlank(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "" }, (scope) => {
        const r = util.isNotBlankOrUndefined(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "  " }, (scope) => {
        const r = util.isNotBlankOrUndefined(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

    });

    scope.when("isIterable", (scope) => {
      
      scope.given({ given: 42 }, (scope) => {
        const r = util.isIterable(scope.context.given);
        scope.then("result is false", { expected: false, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
      
      scope.given({ given: [42] }, (scope) => {
        const r = util.isIterable(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
      
      scope.given({ given: new Map() }, (scope) => {
        const r = util.isIterable(scope.context.given);
        scope.then("result is true", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

    });
  }
}
