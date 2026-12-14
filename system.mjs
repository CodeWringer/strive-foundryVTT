// Root Globals
import { common } from "./common/_module.mjs";
import { business } from "./business/_module.mjs";
import { WorldSystemVersion } from "./business/migration/world-system-version.mjs";
import { presentation } from "./presentation/_module.mjs";
import { test } from "./test/_module.mjs";
// Utility
import VersionCode from "./business/migration/version-code.mjs";
// Migration
import MigratorInitiator from "./business/migration/migrator-initiator.mjs";
import { GameSystemUserSettings } from "./business/setting/game-system-user-settings.mjs";
import CustomProseMirrorMenu from "./presentation/application/component/input-rich-text/custom-prose-mirror-menu.mjs";
import BaseAnimation from "./presentation/animation/base-anim.mjs";
import MigratorDialog from "./presentation/application/dialog/migrator-dialog/migrator-dialog.mjs";
import ModalDialog from "./presentation/application/dialog/modal-dialog/modal-dialog.mjs";
import DynamicComponent from "./presentation/application/component/dynamic-component/dynamic-component.mjs";
import { StringUtil } from "./common/util/string-utility.mjs";
import UiDebugDialog from "./presentation/application/dialog/ui-debug-dialog/ui-debug-dialog.mjs";
import DicePoolDesignerDialog from "./presentation/application/dialog/dice-pool-designer-dialog/dice-pool-designer-dialog.mjs";
import DamageDesignerDialog from "./presentation/application/dialog/damage-designer-dialog/damage-designer-dialog.mjs";
// Test
import TestRunner from "./test/test-runner.mjs";
import { TEST_RESULTS } from "./test/test-results.mjs";

/* -------------------------------------------- */
/*  Initialization                              */
/* -------------------------------------------- */

Hooks.once('init', function () {
  // Ensure the system's namespace exists. 
  // Adds system specific logic to the global namespace. 
  game.strive = {
    // Module namespaces. Each contains a description of its purpose. 
    common: common,
    business: business,
    presentation: presentation,
    test: test,

    /**
     * Used to log system specific notifications. 
     * @type {ConsoleLogger}
     * @readonly
     */
    logger: new common.logging.ConsoleLogger(common.logging.LOG_LEVELS.ERROR),

    /**
     * @type {Boolean}
     * @private
     */
    _debug: false,
    /**
     * @type {Boolean}
     */
    get debug() { return this._debug },
    /**
     * @param {Boolean} value
     */
    set debug(value) {
      this._debug = value;
      if (value === true) {
        this.logger = new common.logging.ConsoleLogger(common.logging.LOG_LEVELS.VERBOSE);
      } else {
        this.logger = new common.logging.ConsoleLogger(common.logging.LOG_LEVELS.ERROR);
      }
    },

    /**
     * Returns the formatted current active version of STRIVE. 
     * @type {String}
     * @readonly
     */
    get version() { return WorldSystemVersion.get().toString(); },

    /**
     * If `true`, rule reminders and explanations will be shown.
     * @type {Boolean}
     */
    enableReminders: true,

    /**
     * If `true`, unusable Expertises (i. e., Expertises with a higher Level requirement 
     * than their parent Skill's Level) will be displayed normally. Otherwise, they will 
     * be somewhat hidden, so as not to get in the way. 
     * @type {Boolean}
     */
    enableUnusableExpertiseExpansion: false,

    /**
     * The global collection of view models. 
     * 
     * Any newly instantiated view models will be added to this list. Then, during their activateListeners-call, 
     * they'll pull (remove) themselves from this list and add themselves to their corresponding owner. 
     * An owner could be an {ActorSheet} or {ItemSheet}. 
     * @type {ViewModelCollection}
     * @readonly
     */
    viewModels: new presentation.application.viewModel.ViewModelCollection(),
    /**
     * The global view states map. 
     * 
     * @type {Map<String, Object>}
     * @readonly
     */
    viewStates: new Map(),

    /**
     * Global list of all* currently active animations. 
     * 
     * Exceptions are all infinite animations, e. g. a loading spinner, if it is 
     * handled purely via css. 
     * 
     * @type {Array<BaseAnimation>}
     * @readonly
     */
    activeAnims: [],

    /**
     * Registered extenders. A class may have any number of extenders applied to it, 
     * which is why the Map's value is an array of extenders. 
     * 
     * To register an extender, use `game.strive.util.extender.addExtender(clazz, extender)`
     * 
     * @type {Map<any, Array<Object>>}
     * @readonly
     */
    extenders: new Map(),
  };

  // Module setup. 
  business.init();
  presentation.init();
});

Hooks.once('setup', function () {
  presentation.setup();
});

Hooks.once("ready", function () {
  business.ready();
  presentation.ready();

  // Fetch and apply settings.
  game.strive.debug = new business.setting.GameSystemSetting({
    key: business.setting.GameSystemUserSettings.KEY_TOGGLE_DEBUG,
    scope: business.setting.SETTING_SCOPES.USER,
  }).value;

  game.strive.enableReminders = new business.setting.GameSystemSetting({
    key: business.setting.GameSystemUserSettings.KEY_TOGGLE_REMINDERS,
    scope: business.setting.SETTING_SCOPES.USER,
  }).value;

  game.strive.enableUnusableExpertiseExpansion = new business.setting.GameSystemSetting({
    key: business.setting.GameSystemUserSettings.KEY_TOGGLE_UNUSABLE_EXPERTISE_VISIBILITY,
    scope: business.setting.SETTING_SCOPES.USER,
  }).value;

  // Migration check. 
  const migrator = new MigratorInitiator();

  if (migrator.isApplicable() === true) {
    if (game.user.isGM === true) {
      new MigratorDialog().renderAndAwait(true);
    } else {
      // Display warning to non-GM. 
      new ModalDialog({
        title: StringUtil.getLoca("system.migration.titleMigrationRequired"),
        sections: [
          new DynamicComponent({
            html: `<p class="warning">${StringUtil.getLoca("system.migration.migrationRequiredUserWarning")}</p>`
          })
        ],
      }).renderAndAwait(true);
    }
  } else {
    game.strive.logger.debug("Version up to date - skipping migrations");
    // Ensure the current system version is saved. 
    WorldSystemVersion.set(migrator.finalMigrationVersion);
  }

  // Register dev dialogs, if necessary.
  if (game.strive.debug) {
    game.strive.runMigration = async function (fromVersion) {
      // Fake world system version. Without this, migrators might not run. 
      const fakeVersion = VersionCode.fromString(fromVersion);
      await WorldSystemVersion.set(fakeVersion);

      if (game.user.isGM === true) {
        new MigratorDialog().renderAndAwait(true);
      }
    };
    
    game.strive.runTests = async function () {
      const testRunner = new TestRunner({
        tests: test.TESTS,
      });

      await testRunner.run();

      let total = 0;
      let succeeded = 0;
      let skipped = 0;
      let failed = 0;

      const recursivelyReportSubScopeResults = (scope, depth = 0) => {
        let depthIndents = "";
        for (let i = 0; i < depth; i++) {
          depthIndents = `${depthIndents}  `;
        }

        const isLeaf = scope.subscopes.length === 0;
        if (isLeaf) {
          total++;
        }

        if (scope.result.state === TEST_RESULTS.FAILED) {
          game.strive.logger.error(`${depthIndents}❌ ${scope.result.description}`);
          game.strive.logger.error(scope.result.error);
          if (isLeaf) {
            failed++;
          }
        } else if (scope.result.state === TEST_RESULTS.PARTIALLY_SUCCEEDED) {
          game.strive.logger.warning(`${depthIndents}⚠️ ${scope.result.description}`);
        } else if (scope.result.state === TEST_RESULTS.SKIPPED) {
          game.strive.logger.warning(`${depthIndents}❔ ${scope.result.description}`);
          if (isLeaf) {
            skipped++;
          }
        } else {
          game.strive.logger.debug(`${depthIndents}✅ ${scope.result.description}`);
          if (isLeaf) {
            succeeded++;
          }
        }

        for (const subscope of scope.subscopes) {
          recursivelyReportSubScopeResults(subscope, depth + 1);
        }
      };

      for (const test of testRunner.tests) {
        recursivelyReportSubScopeResults(test.rootScope);
      }

      game.strive.logger.debug(`total tests ran: ${total}, succeeded ✅: ${succeeded}, skipped ❔: ${skipped}, failed ❌: ${failed}`);
    };

    game.strive.showUiDebugDialog = () => {
      new UiDebugDialog().renderAndAwait(true);
    };
    game.strive.showDiceDialog = () => {
      new DicePoolDesignerDialog().renderAndAwait(true);
    };
    game.strive.showDamageDialog = () => {
      new DamageDesignerDialog().renderAndAwait(true);
    };
  }
});

/* -------------------------------------------- */
/*  Other Hooks                                 */
/* -------------------------------------------- */

Hooks.on("renderChatMessageHTML", function (message, html, data) {
  // common.util.chat.handleRenderedChatMessage({
  //   message: message,
  //   html: html,
  //   data: data,
  // });
});

Hooks.on("deleteChatMessage", function (args) {
  // common.util.chat.handleDeletionOfChatMessage(args);
});

Hooks.on("hoverToken", function (token) {
  // presentation.canvas.token.TokenExtensions.updateTokenHover(token);
});

Hooks.on("drawToken", function (token) {
  // presentation.canvas.token.TokenExtensions.updateTokenCombatant(token);
});

Hooks.on("refreshToken", function (token) {
  // presentation.canvas.token.TokenExtensions.updateTokenHover(token);
  // presentation.canvas.token.TokenExtensions.updateTokenCombatant(token);
});

Hooks.on("updateToken", function (document, change, options, userId) {
  // presentation.canvas.token.TokenExtensions.updateTokenHover(document.object);
  // presentation.canvas.token.TokenExtensions.updateTokenCombatant(document.object);
});

Hooks.on("updateActor", function (document, change, options, userId) {
  ui.combat?.render();
});

Hooks.on("createCombatant", function (document, options, userId) {
  // presentation.canvas.token.TokenExtensions.updateTokenCombatant(document.token.object);
});

Hooks.on("renderCombatTracker", function (document, options, userId) {
  // presentation.canvas.token.TokenExtensions.updateTokenCombatants();
});

Hooks.on("createProseMirrorEditor", (_uuid, plugins, _options) => {
  const Menu = CustomProseMirrorMenu;
  const { defaultSchema } = foundry.prosemirror;
  const options = plugins.menu.options;
  plugins.menu = Menu.build(defaultSchema, options);
});

// Handle STRIVE setting changes. 
Hooks.on("striveSettingChanged", (args) => {
  const key = args[1];
  const newValue = args[2];

  if (key.includes(GameSystemUserSettings.KEY_USE_STRIVE_FONT)) {
    if (newValue) {
      $("body").addClass("strive-regular-font");
    } else {
      $("body").removeClass("strive-regular-font");
    }
  }

  if (key.includes(GameSystemUserSettings.KEY_TOGGLE_DEBUG)) {
    game.strive.debug = newValue;
  }

  if (key.includes(GameSystemUserSettings.KEY_TOGGLE_REMINDERS)) {
    game.strive.enableReminders = newValue;
  }

  if (key.includes(GameSystemUserSettings.KEY_TOGGLE_UNUSABLE_EXPERTISE_VISIBILITY)) {
    game.strive.enableUnusableExpertiseExpansion = newValue;
  }
});
