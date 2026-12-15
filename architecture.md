# Overview
The `system.mjs` file is the entry point that FoundryVTT executes when the system is initialized. STRIVE's systems and globally available properties are all namespaced under `game.strive`. 

The code base is separated into these sub-namespaces:
* `business`: Handles all the server-side interaction with FoundryVTT. This is where FoundryVTT's data-model classes reside, alongside STRIVE's own document model. 
* `common`: Contains all shared classes and utilities that find use in the other modules, and which cannot be cleanly integrated into them. In a way, it 'sits in-between the chairs' and mostly contains globally useful singletons. 
* `presentation`: Contains all presentational logic, i.e. all templates, STRIVE's `ViewModel` system, and interactions with Handlebars, Pixi and FoundryVTT in terms of visuals and audio. 
* `test`: Contains all logic for automated tests. STRIVE has its own test runner code to facilitate it running inside of a FoundryVTT instance, with access to all run-time globals, which enables it performing ui tests. 

Within each of these namespaces, further initialization logic may be contained, such as to register Handlebars partials or to generate dynamic properties of constants and similar such functionality. 

## The Business Namespace
Sub-namespaces:
* `model`: Contains FoundryVTT's data-model, as well as STRIVE's own document model and domain classes. 
  * `dataField`: Contains STRIVE-specific fields for FoundryVTT's data-model. 
  * `dataModel`: Contains all of STRIVE's documents for FoundryVTT's data-model. 
  * `document`: Contains STRIVE's own document model. The classes herein serve as an 'enhanced' view on FoundryVTT's data-model. Each FoundryVTT data-model class has a STRIVE version within this namespace. These classes abstract away the data-model access, and may provide additional read-only convenience getters. 
  * `domain`: Contains further domain-specific models. This is a bit of a catch-all as it contains domain-specific models that cannot be cleanly categorized as anything else. 
* `migration`: Contains the business-side of migration - when the data model changes in a version bump of the system, then a migrator for that version of the system can perform data reconciliation at the next launch of the system in FoundryVTT. 
* `setting`: Wraps access to FoundryVTT's game settings system. In STRIVE, all settings are stored in the world. User settings are associated with their owner via the user ID. This functionality accommodates users who frequently clear their browser's cookie cache. 
* `search`: Provides APIs to search various content and finds use in list filtering and resolving formulae that may contain '@'-references to supported terms. 

## The Common Namespace
Sub-namespaces:
* `util`: Contains all the global singleton utilities for various, stateless purposes. 
  * `extender`: Provides the means to dynamically extend STRIVE's classes. 
  * `property`: Provides the means to access and set deeply nested properties within objects, with the means to substitute missing steps of the path, within reason. 
  * `string`: Wraps universal utilities for manipulating and interpolating strings. 
  * `uuid`: Utility to generate UUIDs in long and short format. Perhaps not truly universal, but sufficiently unique for STRIVE's purposes. 
  * `validation`: Utility for basic validation. Doesn't do user input validation, but rather helps with determining whether a value is not null, undefined, a function, an object or other such assertions. 
  * `formula`: Provides the means to resolve simple or complex arithmetic formulae from strings, e.g. `"(33.11 - 5) / 2"`. 
* `logging`: Wraps a simple logger for debugging purposes. STRIVE's default logger can be accessed via `game.strive.logger`. 
* `model`: Contains universally useful classes that don't neatly fit into either the other namespaces.

## The Presentation Namespace
Sub-namespaces:
* `util`: Contains presentation-specific, global singleton utilities for various, stateless purposes. 
* `font`: Provides a means to register STRIVE's custom font. 
* `application`: Contains all dedicated windows, dialogs, sheets, components and the `ViewModel` system. 
* `canvas`: Wraps Pixi related logic. 
* `sidebar`: Wraps logic to alter FoundryVTT's sidebar. 
* `model`: Contains presentation-specific stateful model classes. 
* `animation`: Contains classes that abstract away STRIVE-defined animations, such as for HTML element transitions. 
