import { StringUtil } from "../../../../common/util/string-utility.mjs";
import Test from "../../../test.mjs";

export default class StringUtilTest extends Test {
  constructor(args = {}) {
    super({
      ...args,
      name: "StringUtilTest",
    });
  }

  /** @override */
  _run(scope) {
    const util = StringUtil;

    scope.when("format", (scope) => {

      const given1 = "Hello, %s!";
      const replacement1 = "Bob";
      scope.given(`"${given1}", "${replacement1}"`, (scope) => {
        const r = util.format(given1, replacement1);
        const expected = "Hello, Bob!";
        
        scope.then(`results in "${expected}"`, (scope) => {
          scope.assert.equals(r, expected);
        });
      });
      
      const given2 = "Hello, %s! Are you %s?";
      const replacement2 = "well";
      scope.given(`"${given2}", "${replacement1}", "${replacement2}"`, (scope) => {
        const r = util.format(given2, replacement1, replacement2);
        const expected = "Hello, Bob! Are you well?";

        scope.then(`results in "${expected}"`, (scope) => {
          scope.assert.equals(r, expected);
        });
      });

      scope.given(`"${given1}" without replacements`, (scope) => {
        const r = util.format(given1);

        scope.then(`results in "${given1}"`, (scope) => {
          scope.assert.equals(r, given1);
        });
      });

    });

    scope.when("format2", (scope) => {

      const given1 = "Hello, %{firstName}!";
      const replacement1 = { firstName: "Bob" };
      scope.given(`"${given1}", ${JSON.stringify(replacement1)}`, (scope) => {
        const r = util.format2(given1, replacement1);
        const expected = "Hello, Bob!";

        scope.then(`results in "${expected}"`, (scope) => {
          scope.assert.equals(r, expected);
        });
      });

      const given2 = "Hello, %{name1}! Goodbye, %{name2}!";
      const replacement2 = { name1: "Bob", name2: "Bobette" };
      scope.given(`"${given2}", ${JSON.stringify(replacement2)}`, (scope) => {
        const r = util.format2(given2, replacement2);
        const expected = "Hello, Bob! Goodbye, Bobette!";

        scope.then(`results in "${expected}"`, (scope) => {
          scope.assert.equals(r, expected);
        });
      });

    });

    scope.when("escapeHtml", (scope) => {

      const given = `<a href="./here&a='3'?c='4'"></a>`;
      scope.given(given, (scope) => {
        const r = util.escapeHtml(given);
        const expected = "&lt;a href&#x3D;&quot;.&#x2F;here&amp;a&#x3D;&#39;3&#39;?c&#x3D;&#39;4&#39;&quot;&gt;&lt;&#x2F;a&gt;";

        scope.then(`results in "${expected}"`, (scope) => {
          scope.assert.equals(r, expected);
        });
      });

    });

    scope.when("matches", (scope) => {

      const given = "33.11";
      const givenRegex = /^-?\d+(\.\d+)?$/;
      scope.given(`${given}, ${givenRegex}`, (scope) => {
        const r = util.matches(given, givenRegex);
        const expected = true;

        scope.then(`results in ${expected}`, (scope) => {
          scope.assert.equals(r, expected);
        });
      });

      const given2 = "abc";
      const givenRegex2 = /\d+/;
      scope.given(`${given2}, ${givenRegex2}`, (scope) => {
        const r = util.matches(given2, givenRegex2);
        const expected = false;

        scope.then(`results in ${expected}`, (scope) => {
          scope.assert.equals(r, expected);
        });
      });

    });

    scope.when("findClosing", (scope) => {
      // TODO #788
    });

    scope.when("findOpening", (scope) => {
      // TODO #788
    });
  }
}
