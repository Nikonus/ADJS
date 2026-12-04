<div align="center">

# ADJS — JavaScript Engineering Notes

**A practical knowledge base for understanding JavaScript beyond syntax.**

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-f7df1e?logo=javascript&logoColor=000)
![Status](https://img.shields.io/badge/status-active_learning-blue)
![Focus](https://img.shields.io/badge/focus-internals%20%7C%20patterns%20%7C%20performance-6f42c1)

</div>

## About

ADJS is my hands-on JavaScript learning repository. It documents how core language features work, how to implement selected behaviors from scratch, and where those concepts appear in real applications.

This is a learning repository, not a production utility library. Custom polyfills are educational implementations and may not reproduce every detail of the ECMAScript specification.

## Topics covered

| Topic | Current examples |
|---|---|
| Execution context and call stack | `executionContext.js` |
| Scope and closures | `scope&closure.js`, `iife.js` |
| Objects and prototypes | `prototype.js`, `protype2.js`, `gettersetter.js` |
| Classes and inheritance | `MYclasses.js`, `inheritance.js`, `staticprop.js`, `callThis.js` |
| Asynchronous JavaScript | `promises.js`, `advancedPromisePolyfills.js` |
| Error handling | `errorHandlingDeepDive.js` |
| Event loop | `eventLoopDeepDive.js` |
| Iterators and generators | `generatorsIterators.js` |
| Symbols and well-known symbols | `symbolsDeepDive.js` |
| Map, Set, WeakMap and WeakSet | `mapSetDeepDive.js` |
| Optional chaining and nullish coalescing | `optionalChainingNullish.js` |
| Polyfills | `polyfillsDeepDive.js` |
| Metaprogramming | `proxyReflectDeepDive.js` |
| Functional programming | `functionalCurrying.js` |
| Design patterns | `designPatterns.js` |
| Performance | `debouncingThrottling.js` |
| Browser APIs and events | `apiRequest.html`, `eventDelegation.js`, `bind.html` |
| Memory management | `memoryAndGarbageCollection.js` |

## How to run

Use a current Node.js LTS release for standalone JavaScript examples:

```bash
node eventLoopDeepDive.js
node promises.js
node errorHandlingDeepDive.js
node polyfillsDeepDive.js
node symbolsDeepDive.js
node mapSetDeepDive.js
node optionalChainingNullish.js
```

Browser-focused examples (`.html`) should be opened in a browser. Some examples intentionally demonstrate browser APIs and require a DOM.

## Learning workflow

Each topic will progressively include:

1. A precise definition and mental model.
2. How the feature works internally.
3. A minimal implementation.
4. Edge cases and common mistakes.
5. A practical application.
6. Tests and interview-level questions.

## Repository improvement plan

- [x] Review existing examples and identify correctness issues.
- [ ] Complete the remaining correctness and documentation fixes across all examples.
- [x] Add automated regression tests and a cross-platform syntax checker.
- [ ] Organize examples into topic-based directories.
- [ ] Add references and deeper explanations.
- [ ] Continue with advanced JavaScript concepts.

## Author

**Nikhil Dubey**

Computer Science & Engineering | JavaScript | Full-Stack Development

---

*Learn the behavior. Understand the internals. Then write the implementation.*
