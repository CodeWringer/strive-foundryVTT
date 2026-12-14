import { PropertyUtil } from "../../../../common/util/property-utility.mjs";
import Test from "../../../test.mjs";

export default class PropertyUtilTest extends Test {
  constructor(args = {}) {
    super({
      ...args,
      name: "PropertyUtilTest",
    });
  }

  /** @override */
  _run(scope) {
    const util = PropertyUtil;

    scope.when("splitPropertyPath", (scope) => {
      scope.given('a.b.c', (scope) => {
        const given = "a.b.c";
        const r = util.splitPropertyPath(given);

        scope.then("result should have 3 elements that are ['a', 'b', 'c']", (scope) => {
          scope.assert.equals(r, ["a", "b", "c"]);
        });
      });

      scope.given('a.b[2].c', (scope) => {
        const given = "a.b[2].c";
        const r = util.splitPropertyPath(given);

        scope.then("result should have 4 elements that are ['a', 'b', 2, 'c']", (scope) => {
          scope.assert.equals(r, ["a", "b", 2, "c"]);
        });
      });
    });

    scope.when("getByPath", (scope) => {
      scope.given("{ a: { b: { c: 2 } } }", (scope) => {
        const given = {
          a: {
            b: {
              c: 2
            }
          }
        };

        scope.when("getting a valid path", (scope) => {
          const r = util.getByPath(given, "a.b.c");
          scope.then("result should be 2", (scope) => {
            scope.assert.equals(r, 2);
          });
        });

        scope.when("getting an invalid path", (scope) => {
          const r = util.getByPath(given, "a.b.d");
          scope.then("result should be undefined", (scope) => {
            scope.assert.isUndefined(r);
          });
        });
      });

      scope.given("{ a: { b: [{ c: 1 }, { c: 2 }] } }", (scope) => {
        const given = {
          a: {
            b: [
              {
                c: 33,
              },
              {
                c: 42,
              }
            ]
          }
        };

        scope.when("getting a valid path", (scope) => {
          const r = util.getByPath(given, "a.b[1].c");
          scope.then("result should be 42", (scope) => {
            scope.assert.equals(r, 42);
          });
        });

        scope.when("getting an invalid path", (scope) => {
          const r = util.getByPath(given, "a.b[3].c");
          scope.then("result should be undefined", (scope) => {
            scope.assert.isUndefined(r);
          });
        });
      });
    });

    scope.when("setByPath", (scope) => {
      scope.given("{ a: { b: { c: 2 } } }", (scope) => {
        const given = {
          a: {
            b: {
              c: 2
            }
          }
        };

        scope.when("setting c to 4", (scope) => {
          util.setByPath(given, "a.b.c", 4);
          scope.then("result should be 4", (scope) => {
            scope.assert.equals(given.a.b.c, 4);
          });
        });

        scope.when("setting an invalid path", (scope) => {
          util.setByPath(given, "a.b.d.e", 5);
          scope.then("it has substituted empty objects", (scope) => {
            scope.assert.isNotUndefined(given.a.b.d);
            scope.assert.equals(given.a.b.d.e, 5);
          });
        });
      });

      scope.given("{ a: { b: [{ c: 1 }, { c: 2 }] } }", (scope) => {
        const given = {
          a: {
            b: [
              {
                c: 33,
              },
              {
                c: 42,
              }
            ]
          }
        };

        scope.when("setting second element c to 1", (scope) => {
          util.setByPath(given, "a.b[1].c", 1);
          scope.then("result should be 1", (scope) => {
            scope.assert.equals(given.a.b[1].c, 1);
          });
        });

        scope.when("setting second element d to 2", (scope) => {
          util.setByPath(given, "a.b[1].d", 2);
          scope.then("d exists and is equal to 2", (scope) => {
            scope.assert.equals(given.a.b[1].d, 2);
          });
        });

        scope.when("setting non-existent element", (scope) => {
          scope.then("it throws", (scope) => {
            scope.assert.throws(() => {
              util.setByPath(given, "a.b[3]", { c: 2 });
            });
          });
        });
      });
    });

    scope.when("deleteNestedProperty", (scope) => {
      scope.given("{ a: { b: { c: 2 } } }", (scope) => {
        const given = {
          a: {
            b: {
              c: 2
            }
          }
        };

        scope.when("deleting c", (scope) => {
          const r = util.deleteNestedProperty(given, "a.b.c");
          scope.then("c should be undefined", (scope) => {
            scope.assert.equals(r, true);
            scope.assert.isUndefined(given.a.b.c);
          });
        });

        scope.when("deleting an invalid path", (scope) => {
          const r = util.deleteNestedProperty(given, "a.b.d");
          scope.then("it didn't delete anything", (scope) => {
            scope.assert.equals(r, false);
          });
        });
      });

      scope.given("{ a: { b: [{ c: 1 }, { c: 2 }] } }", (scope) => {
        const given = {
          a: {
            b: [
              {
                c: 33,
              },
              {
                c: 42,
              }
            ]
          }
        };

        scope.when("deleting the first element", (scope) => {
          util.deleteNestedProperty(given, "a.b[0]");
          scope.then("result should have 1 element and the first element should now be { c: 42 }", (scope) => {
            scope.assert.equals(given.a.b, [{
              c: 42,
            }]);
          });
        });
      });
    });
  }
}
