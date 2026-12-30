# Object-oriented programming · Coverage matrix and authoring ledger

[Try the assessments](http://127.0.0.1:4382/#sets) · [Phase 10 checks](PHASE-10.md) · [Curriculum](CURRICULUM.md)

31 December 2026 IST. Original Prepverse exercises for training. Editorial review by an independent educator is pending. No item is attributed to a real assessment. Levels describe the task, with no calibration against student results.

## How to audit a question

The 40 concepts follow the supplied syllabus and the OOP order in [the concept library](../lib/content/books.ts). Each row has four different objectives. Append `-b`, `-i`, `-a` or `-p` to the prefix for the exact ID. Every entry is revision 1. Parentheses show the keyed position. Each form uses positions A to D ten times each. The chapter sizes are 7, 7, 7, 6 and 13. The last chapter spans the last three skill groups. Transfer checks use separate contexts and never contribute to form counts or previews. Five earlier method-overriding items remain public in Graded topics and three remain reserved there.

Technical checks cover [all 181 new keys](../tests/phase10.test.mts), unique objectives and option sets within the forms, four choices per item, one key, individual feedback, two hints, cross-links, trace results, version integrity and full-form grading. A passing answer-text comparison catches drift. It cannot certify that an interpretation is unambiguous. [Java fixtures](../tests/OopCases.java) independently execute selected language rules. C++ uses specification checks and manual traces without a compiler. Changes require new revision metadata and retention of old text and key placement.

## Reference log

Reviewed 31 December 2026. References support language semantics or design vocabulary only. The questions, distractors, examples and scoring rubrics were written for this project.

- Java SE 21 rules for [types and references](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html), [access](https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html), [classes and constructors](https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html), [interface defaults](https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html) and [array copies](https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html). The constructor examples explicitly assume Java 21.
- Check [initialisation](https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html#jls-12.5), [calls and evaluation](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12), [threads and locks](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html), [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html), [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html) and [Set](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Set.html). A snapshot differs from a live view. An equal hash does not imply equality. Two synchronized operations can still interleave.
- The examples labelled C++20 use longstanding rules checked against the public working draft for [base classes](https://eel.is/c++draft/class.derived), [initialization](https://eel.is/c++draft/class.base.init), [construction dispatch](https://eel.is/c++draft/class.cdtor), [destruction](https://eel.is/c++draft/class.dtor), [unwinding](https://eel.is/c++draft/except.ctor), [ordinary deletion](https://eel.is/c++draft/expr.delete), [the receiver](https://eel.is/c++draft/expr.prim.this) and [mutable](https://eel.is/c++draft/dcl.stc). The draft is a living reference. Review against a pinned C++20 compiler before launch.
- For design decisions, compare [Cornell on subtyping](https://www.cs.cornell.edu/courses/cs2112/2020fa/lectures/subtyping/) and [Robert Martin on SOLID](https://blog.cleancoder.com/uncle-bob/2020/10/18/Solid-Relevance.html). Use the question’s stated constraints to choose among trade-offs. Shared aggregation is a modelling convention here. Ownership follows the specified lifetime and exclusivity rules.
- Pattern terminology draws on [Observer](https://refactoring.guru/design-patterns/observer), [Singleton](https://refactoring.guru/design-patterns/singleton) and [Factory Method](https://refactoring.guru/design-patterns/factory-method). Factory is used in the general creation sense unless the example specifies an overridable method or a family of products.

## Matrix

### objects · 28 public

[Source records](../public/oop/objects-v1.txt)

| Concept | Stable prefix | Beginner | Intermediate | Advanced | Pro |
| --- | --- | --- | --- | --- | --- |
| Class | `objects.class` | Read a type declaration (C) | Choose a reusable model (B) | Distinguish type and instance creation (C) | Separate policy from data (A) |
| Object | `objects.object` | Count distinct instances (A) | Trace an alias (B) | Trace parameter rebinding (C) | Isolate stored versions (C) |
| Method | `objects.method` | Identify a receiver (C) | Separate commands and queries (B) | Trace nested calls (B) | Design an atomic operation (C) |
| Constructor | `objects.constructor` | Recognise constructor syntax (D) | Check default availability (D) | Trace delegated initialisation (A) | Avoid premature dispatch (A) |
| Destructor | `objects.destructor` | Identify cleanup syntax (A) | Order local cleanup (C) | Trace failed construction (B) | Make polymorphic deletion safe (C) |
| Identity vs equality | `objects.identity` | Compare reference identity (C) | Predict default equality (C) | Audit a value key (C) | Protect hash lookup (D) |
| Instance field | `objects.field` | Locate per-instance state (B) | Read default fields (D) | Resolve hidden fields (C) | Choose the lifetime of state (A) |

Reserved only for independent Review

- `objects.alias-r` · Trace shared nested state
- `objects.member-r` · Order destruction of members
- `objects.allocation-r` · Separate references from instances

### boundary · 28 public

[Source records](../public/oop/boundary-v1.txt)

| Concept | Stable prefix | Beginner | Intermediate | Advanced | Pro |
| --- | --- | --- | --- | --- | --- |
| Encapsulation | `boundary.encapsulation` | Locate an invariant (A) | Protect related values (D) | Find an escaping alias (A) | Protect an audit trail (B) |
| Access modifiers | `boundary.access` | Choose package scope (D) | Check peer access (D) | Apply protected receiver rules (B) | Design a controlled extension (A) |
| Getter | `boundary.getter` | Recognize read access (A) | Return a snapshot (B) | Trace shallow array copies (D) | Keep a consistent read (B) |
| Setter | `boundary.setter` | Reject invalid inputs (D) | Debug a shadowed assignment (D) | Check boundary validation (A) | Control legal transitions (D) |
| Abstraction | `boundary.abstraction` | Recognize a contract (B) | Spot a representation leak (A) | Specify observable semantics (D) | Preserve operational guarantees (D) |
| Abstract class | `boundary.abstract` | Recognise instantiation limits (C) | Complete an abstract contract (C) | Trace base state (D) | Select a shared mechanism (D) |
| Interface | `boundary.interface` | Identify a shared capability (B) | Check visibility of implementation (A) | Resolve competing defaults (A) | Evolve a public interface (D) |

Reserved only for independent Review

- `boundary.range-r` · Keep a derived value consistent
- `boundary.hook-r` · Locate a hidden prerequisite
- `boundary.share-r` · Check access on return

### hierarchy · 28 public

[Source records](../public/oop/hierarchy-v1.txt)

| Concept | Stable prefix | Beginner | Intermediate | Advanced | Pro |
| --- | --- | --- | --- | --- | --- |
| Single inheritance | `hierarchy.single` | Identify a direct parent (C) | Check inherited construction (A) | Resolve a private namesake (D) | Choose an extension boundary (C) |
| Multilevel inheritance | `hierarchy.chain` | Trace ancestry (A) | Order constructors (D) | Follow the nearest override (D) | Contain a fragile base change (B) |
| Hierarchical inheritance | `hierarchy.siblings` | Identify a branching hierarchy (A) | Use a common API (C) | Diagnose a downcast (B) | Place an optional operation (C) |
| Multiple inheritance | `hierarchy.multiple` | Recognise multiple bases (A) | Disambiguate inherited names (A) | Order direct bases (A) | Separate conflicting meanings (A) |
| Diamond problem | `hierarchy.diamond` | Find repeated state (D) | Share a common base (B) | Initialize a virtual base (C) | Resolve final overriders (D) |
| super | `hierarchy.super` | Select a parent method (B) | Pass parent arguments (C) | Trace dispatch inside a base call (D) | Avoid a skipped base obligation (A) |
| this | `hierarchy.this` | Locate the current object (C) | Identify a static context (B) | Resolve an enclosing receiver (D) | Prevent early publication (B) |

Reserved only for independent Review

- `hierarchy.path-r` · Resolve a mixed diamond
- `hierarchy.cast-r` · Check interface widening
- `hierarchy.hidden-r` · Distinguish inherited and hidden state

### binding · 24 public

[Source records](../public/oop/binding-v1.txt)

| Concept | Stable prefix | Beginner | Intermediate | Advanced | Pro |
| --- | --- | --- | --- | --- | --- |
| Overloading | `binding.overload` | Recognise a new signature (B) | Select by declared argument (C) | Rank invocation conversions (B) | Audit source compatibility (A) |
| Overriding | `binding.override` | Distinguish replacement from addition (B) | Check exception compatibility (C) | Diagnose an accidental overload (C) | Maintain a result guarantee (B) |
| Runtime polymorphism | `binding.runtime` | Identify when dispatch matters (D) | Apply dispatch in a loop (B) | Trace slicing (C) | Diagnose construction-time dispatch (C) |
| Static member | `binding.static` | Locate class state (C) | Trace class initialization (A) | Resolve static hiding (D) | Isolate configuration scope (B) |
| final in Java | `binding.final` | Distinguish final uses (D) | Trace a final reference (B) | Verify definite assignment (B) | Protect a value type (D) |
| const in C++ | `binding.const` | Declare a const observer (B) | Distinguish shallow const (C) | Select a const overload (A) | Design a logical cache (B) |

Reserved only for independent Review

- `binding.null-r` · Choose the more specific parameter
- `binding.blend-r` · Combine binding phases
- `binding.constant-r` · Identify a constant binding

### relations · 20 public

[Source records](../public/oop/relations-v1.txt)

| Concept | Stable prefix | Beginner | Intermediate | Advanced | Pro |
| --- | --- | --- | --- | --- | --- |
| Association | `relations.association` | Identify a non-owning link (B) | Read multiplicity (A) | Model link attributes (C) | Keep inverse navigation consistent (C) |
| Aggregation | `relations.aggregation` | Locate a shared part (C) | Reason about removing a whole (D) | Calculate shared membership (C) | Model transfer without duplication (C) |
| Composition | `relations.composition` | Recognize exclusive ownership (D) | Preserve ownership on copy (A) | Trace nested lifetime (B) | Split ownership and reference (C) |
| Coupling | `relations.coupling` | Detect a dependency (A) | Contain a format change (C) | Find temporal coupling (D) | Evaluate a change boundary (B) |
| Cohesion | `relations.cohesion` | Group related responsibilities (B) | Find a natural split (D) | Distinguish cohesion from coupling (A) | Avoid fragmenting an invariant (C) |

Reserved only for independent Review

- `relations.route-r` · Detect a missing relationship
- `relations.bundle-r` · Follow shared and owned parts
- `relations.port-r` · Identify a dependency direction

### solid · 20 public

[Source records](../public/oop/solid-v1.txt)

| Concept | Stable prefix | Beginner | Intermediate | Advanced | Pro |
| --- | --- | --- | --- | --- | --- |
| Single responsibility | `solid.srp` | Identify independent change drivers (A) | Choose an ownership boundary (A) | Interpret change history (A) | Choose a policy boundary (B) |
| Open–closed | `solid.ocp` | Recognize an extension point (D) | Extend a stable operation (A) | Find a remaining modification point (B) | Choose the axis of extension (D) |
| Liskov substitution | `solid.lsp` | Recognize a broken promise (D) | Check preconditions (B) | Test a postcondition (D) | Find a counterexample (B) |
| Interface segregation | `solid.isp` | Find a forced dependency (C) | Shape a minimum contract (B) | Cluster by actual clients (B) | Evolve a client-facing boundary (D) |
| Dependency inversion | `solid.dip` | Identify dependency inversion (D) | Locate concrete construction (A) | Distinguish injection from inversion (C) | Design a policy-owned port (D) |

Reserved only for independent Review

- `solid.speed-r` · Evaluate a behavioural bound
- `solid.format-r` · Isolate a new policy
- `solid.clock-r` · Separate a testing capability

### patterns · 12 public

[Source records](../public/oop/patterns-v1.txt)

| Concept | Stable prefix | Beginner | Intermediate | Advanced | Pro |
| --- | --- | --- | --- | --- | --- |
| Singleton | `patterns.singleton` | Identify a scoped instance limit (C) | Close an accidental creation path (C) | Trace racy initialization (A) | Choose the correct scope (A) |
| Factory | `patterns.factory` | Identify a creation decision (A) | Handle unsupported products (D) | Trace a factory method (B) | Prevent incompatible products (A) |
| Observer | `patterns.observer` | Identify a notification relationship (B) | Release a subscription (D) | Trace a snapshot delivery (A) | Bound feedback loops (A) |

Reserved only for independent Review

- `patterns.scope-r` · Scope shared services
- `patterns.make-r` · Separate creation and use
- `patterns.listen-r` · Count duplicate deliveries

## Reproduction and corrections

Run `npm.cmd run check`. For the Java fixture use `javac --release 21 -d output/java10 tests/OopCases.java` followed by `java -ea -cp output/java10 OopCases`. The fixture contains only author-written code. Nothing from a learner is compiled or run.

For an ambiguous answer, record the ID, revision, a counterexample and a proposed correction without a student record. Review both language and design assumptions, test the new revision and preserve the previous one for old drafts. Keep a separate, dated human decision before any pilot. See [authoring](CONTENT.md) and [release gates](LAUNCH.md).
