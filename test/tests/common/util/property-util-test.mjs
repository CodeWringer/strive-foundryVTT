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

      scope.given({ given: "a.b.c",}, (scope) => {
        const r = util.splitPropertyPath(scope.context.given);
        scope.then("result should have 3 elements that are", { expected: ["a", "b", "c"], }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "a.b[2].c", }, (scope) => {
        const r = util.splitPropertyPath(scope.context.given);
        scope.then("result should have 4 elements that are", { expected: ["a", "b", 2, "c"], }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.when("getByPath", (scope) => {
      scope.given({ given: { a: { b: { c: 2 } } }, }, (scope) => {

        scope.when("getting a valid path", { path: "a.b.c", }, (scope) => {
          const r = util.getByPath(scope.context.given, scope.context.path);
          scope.then("result should be", { expected: 2, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });

        scope.when("getting an invalid path", { path: "a.b.d", }, (scope) => {
          const r = util.getByPath(scope.context.given, scope.context.path);
          scope.then("result should be undefined", (scope) => {
            scope.assert.isUndefined(r);
          });
        });
      });

      scope.given({ given: { a: { b: [ { c: 33, }, { c: 42, } ] } }, }, (scope) => {
        
        scope.when("getting a valid path", { path: "a.b[1].c", }, (scope) => {
          const r = util.getByPath(scope.context.given, scope.context.path);
          scope.then("result should be", { expected: 42, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });

        scope.when("getting an invalid path", { path: "a.b[3].c", }, (scope) => {
          const r = util.getByPath(scope.context.given, scope.context.path);
          scope.then("result should be undefined", (scope) => {
            scope.assert.isUndefined(r);
          });
        });
      });
    });

    scope.when("setByPath", (scope) => {
      scope.given({ given: { a: { b: { c: 2 } } }, }, (scope) => {
        
        scope.when({ path: "a.b.c", value: 4, }, (scope) => {
          util.setByPath(scope.context.given, scope.context.path, scope.context.value);
          scope.then(`result should be ${scope.context.value}`, (scope) => {
            scope.assert.equals(scope.context.given.a.b.c, scope.context.value);
          });
        });

        scope.when("setting an invalid path", { path: "a.b.d.e", value: 5, }, (scope) => {
          util.setByPath(scope.context.given, scope.context.path, scope.context.value, );
          scope.then("it has substituted empty objects", (scope) => {
            scope.assert.isNotUndefined(scope.context.given.a.b.d);
            scope.assert.equals(scope.context.given.a.b.d.e, scope.context.value);
          });
        });
      });

      scope.given({ given: { a: { b: [ { c: 33, }, { c: 42, } ] } }, }, (scope) => {
        
        scope.when({ path: "a.b[1].c", value: 1, }, (scope) => {
          util.setByPath(scope.context.given, scope.context.path, scope.context.value);
          scope.then("result should be 1", (scope) => {
            scope.assert.equals(scope.context.given.a.b[1].c, scope.context.value);
          });
        });

        scope.when({ path: "a.b[1].d", value: 2, }, (scope) => {
          util.setByPath(scope.context.given, scope.context.path, scope.context.value);
          scope.then("d exists and is equal to 2", (scope) => {
            scope.assert.equals(scope.context.given.a.b[1].d, scope.context.value);
          });
        });

        scope.when("setting non-existent element", { path: "a.b[3]", }, (scope) => {
          scope.then("it throws", (scope) => {
            scope.assert.throws(() => {
              util.setByPath(scope.context.given, scope.context.path, { c: 2 });
            });
          });
        });
      });
    });

    scope.when("deleteNestedProperty", (scope) => {
      scope.given({ given: { a: { b: { c: 2 } } }, }, (scope) => {

        scope.when({ path: "a.b.c", }, (scope) => {
          const r = util.deleteNestedProperty(scope.context.given, scope.context.path);
          scope.then("c should be undefined", (scope) => {
            scope.assert.equals(r, true);
            scope.assert.isUndefined(scope.context.given.a.b.c);
          });
        });

        scope.when("deleting an invalid path", { path: "a.b.d", }, (scope) => {
          const r = util.deleteNestedProperty(scope.context.given, scope.context.path);
          scope.then("it didn't delete anything", (scope) => {
            scope.assert.equals(r, false);
          });
        });
      });

      scope.given({ given: { a: { b: [{ c: 1 }, { c: 2 }] } }, }, (scope) => {

        scope.when("deleting the first element", { path: "a.b[0]", }, (scope) => {
          util.deleteNestedProperty(scope.context.given, scope.context.path);
          scope.then("result should have 1 element and the first element should now be", { expected: [{ c: 2 }], }, (scope) => {
            scope.assert.equals(scope.context.given.a.b, scope.context.expected);
          });
        });
      });
    });
  }
}
