import Test from "../../test.mjs";

export default class TestScopeTest extends Test {
  constructor(args = {}) {
    super({
      ...args,
      name: "TestScopeTest",
    });
  }

  /** @override */
  _run(scope) {
    scope.when("assert", (scope) => {
      scope.when("equals", (scope) => {

        scope.given("true, true", (scope) => {
          const a = true;
          const b = true;
          scope.then("does not throw", (scope) => {
            scope.assert.doesNotThrow(() => {
              scope.assert.equals(a, b);
            });
          });
        });
        
        scope.given("true, false", (scope) => {
          const a = true;
          const b = false;
          scope.then("throws", (scope) => {
            scope.assert.throws(() => {
              scope.assert.equals(a, b);
            });
          });
        });
        
        scope.given("{ a: 0 }, { a: 0 }", (scope) => {
          const a = { a: 0 };
          const b = { a: 0 };
          scope.then("does not throw", (scope) => {
            scope.assert.doesNotThrow(() => {
              scope.assert.equals(a, b);
            });
          });
        });
        
        scope.given("{ a: 0 }, { b: 1 }", (scope) => {
          const a = { a: 0 };
          const b = { b: 1 };
          scope.then("throws", (scope) => {
            scope.assert.throws(() => {
              scope.assert.equals(a, b);
            });
          });
        });
        
        scope.given("[1, 2, 3], [1, 2, 3]", (scope) => {
          const a = [1, 2, 3];
          const b = [1, 2, 3];
          scope.then("does not throw", (scope) => {
            scope.assert.doesNotThrow(() => {
              scope.assert.equals(a, b);
            });
          });
        });
        
        scope.given('[1, 2, 3], ["1", "2", "3"]', (scope) => {
          const a = [1, 2, 3];
          const b = ["1", "2", "3"];
          scope.then("throws", (scope) => {
            scope.assert.throws(() => {
              scope.assert.equals(a, b);
            });
          });
        });
        
        scope.given("[0, { c: 1 }, [2, 3]], [0, { c: 1 }, [2, 3]]", (scope) => {
          const a = [0, { c: 1 }, [2, 3]];
          const b = [0, { c: 1 }, [2, 3]];
          scope.then("does not throw", (scope) => {
            scope.assert.doesNotThrow(() => {
              scope.assert.equals(a, b);
            });
          });
        });
        
        scope.given('[0, { c: 1 }, [2, 3]], [0, { c: 2 }, [2, 3]]', (scope) => {
          const a = [0, { c: 1 }, [2, 3]];
          const b = [0, { c: 2 }, [2, 3]];
          scope.then("throws", (scope) => {
            scope.assert.throws(() => {
              scope.assert.equals(a, b);
            });
          });
        });

      });

      scope.when("isUndefined", (scope) => {

        scope.given("false", (scope) => {
          scope.then("should throw", (scope) => {
            scope.assert.throws(() => {
              scope.assert.isUndefined(false);
            });
          });
        });

        scope.given("null", (scope) => {
          scope.then("should throw", (scope) => {
            scope.assert.throws(() => {
              scope.assert.isUndefined(null);
            });
          });
        });

        scope.given("undefined", (scope) => {
          scope.then("should not throw", (scope) => {
            scope.assert.doesNotThrow(() => {
              scope.assert.isUndefined(undefined);
            });
          });
        });

      });

      scope.when("isNotUndefined", (scope) => {

        scope.given("false", (scope) => {
          scope.then("should not throw", (scope) => {
            scope.assert.doesNotThrow(() => {
              scope.assert.isNotUndefined(false);
            });
          });
        });

        scope.given("null", (scope) => {
          scope.then("should not throw", (scope) => {
            scope.assert.doesNotThrow(() => {
              scope.assert.isNotUndefined(null);
            });
          });
        });

        scope.given("undefined", (scope) => {
          scope.then("should throw", (scope) => {
            scope.assert.throws(() => {
              scope.assert.isNotUndefined(undefined);
            });
          });
        });

      });
    });
  }
}
