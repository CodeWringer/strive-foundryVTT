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

      scope.when("str is blank", (scope) => {
        scope.then("it throws", (scope) => {
          scope.assert.throws(() => {
            util.findClosing("", StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS);
          });
        });
      });

      scope.when("char is undefined", (scope) => {
        scope.then("it throws", (scope) => {
          scope.assert.throws(() => {
            util.findClosing("abc<def>", undefined);
          });
        });
      });

      scope.given("'abc<def>ghi'", (scope) => {
        const given = "abc<def>ghi";

        scope.when("StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS", (scope) => {
          const r = util.findClosing(given, StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS);
          scope.then("r is 7", (scope) => {
            scope.assert.equals(r, 7);
          });
        });
        
        scope.when("StringUtil.MATCHABLE_CHARS.BRACKETS", (scope) => {
          const r = util.findClosing(given, StringUtil.MATCHABLE_CHARS.BRACKETS);
          scope.then("r is -1", (scope) => {
            scope.assert.equals(r, -1);
          });
        });
      });

      scope.given("'ab<[cdef>]ghi'", (scope) => {
        const given = "ab<[cdef>]ghi";

        scope.when("StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS", (scope) => {
          const r = util.findClosing(given, StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS);
          scope.then("r is 8", (scope) => {
            scope.assert.equals(r, 8);
          });
        });

        scope.when("StringUtil.MATCHABLE_CHARS.BRACKETS", (scope) => {
          const r = util.findClosing(given, StringUtil.MATCHABLE_CHARS.BRACKETS);
          scope.then("r is 9", (scope) => {
            scope.assert.equals(r, 9);
          });
        });
      });

      scope.given("'ab(cde(fghi))'", (scope) => {
        const given = "ab(cde(fghi))";

        scope.when("StringUtil.MATCHABLE_CHARS.PARENTHESES, index = 0", (scope) => {
          const r = util.findClosing(given, StringUtil.MATCHABLE_CHARS.PARENTHESES, 0);
          scope.then("r is 12", (scope) => {
            scope.assert.equals(r, 12);
          });
        });

        scope.when("StringUtil.MATCHABLE_CHARS.PARENTHESES, index = 3", (scope) => {
          const r = util.findClosing(given, StringUtil.MATCHABLE_CHARS.PARENTHESES, 3);
          scope.then("r is 11", (scope) => {
            scope.assert.equals(r, 11);
          });
        });
      });

    });

    scope.when("findOpening", (scope) => {

      scope.when("str is blank", (scope) => {
        scope.then("it throws", (scope) => {
          scope.assert.throws(() => {
            util.findOpening("", StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS);
          });
        });
      });

      scope.when("char is undefined", (scope) => {
        scope.then("it throws", (scope) => {
          scope.assert.throws(() => {
            util.findOpening("abc<def>", undefined);
          });
        });
      });

      scope.given("'abc<def>ghi'", (scope) => {
        const given = "abc<def>ghi";

        scope.when("StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS, index = 7", (scope) => {
          const r = util.findOpening(given, StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS, 7);
          scope.then("r is 3", (scope) => {
            scope.assert.equals(r, 3);
          });
        });
        
        scope.when("StringUtil.MATCHABLE_CHARS.BRACKETS", (scope) => {
          const r = util.findOpening(given, StringUtil.MATCHABLE_CHARS.BRACKETS);
          scope.then("r is -1", (scope) => {
            scope.assert.equals(r, -1);
          });
        });
      });

      scope.given("'ab<[cdef>]ghi'", (scope) => {
        const given = "ab<[cdef>]ghi";

        scope.when("StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS, index = 8", (scope) => {
          const r = util.findOpening(given, StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS, 8);
          scope.then("r is 2", (scope) => {
            scope.assert.equals(r, 2);
          });
        });

        scope.when("StringUtil.MATCHABLE_CHARS.BRACKETS, index = 9", (scope) => {
          const r = util.findOpening(given, StringUtil.MATCHABLE_CHARS.BRACKETS, 9);
          scope.then("r is 3", (scope) => {
            scope.assert.equals(r, 3);
          });
        });
      });

      scope.given("'ab(cde(fghi))'", (scope) => {
        const given = "ab(cde(fghi))";

        scope.when("StringUtil.MATCHABLE_CHARS.PARENTHESES, index = 12", (scope) => {
          const r = util.findOpening(given, StringUtil.MATCHABLE_CHARS.PARENTHESES, 12);
          scope.then("r is 2", (scope) => {
            scope.assert.equals(r, 2);
          });
        });

        scope.when("StringUtil.MATCHABLE_CHARS.PARENTHESES, index = 11", (scope) => {
          const r = util.findOpening(given, StringUtil.MATCHABLE_CHARS.PARENTHESES, 11);
          scope.then("r is 6", (scope) => {
            scope.assert.equals(r, 6);
          });
        });
      });

    });
  }
}
