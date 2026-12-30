// One entry per released concept in cards("OOP"). Code is illustrative only.
export const oopNotes = [
  [
    "Java · class Pen { int ink; }",
    "A declaration describes many possible pens. It does not fill a pencil case.",
  ],
  [
    "Java · Pen a = new Pen(); Pen b = a;",
    "Two names, one pen. Changing its ink through b is visible through a.",
  ],
  [
    "Java · cart.add(book);",
    "cart is the receiver. book is an argument. A method need not return a value.",
  ],
  [
    "Java · Pen(int ink) { this.ink = ink; }",
    "Check invalid inputs before use. A declared constructor suppresses the implicit default.",
  ],
  [
    "C++ · ~File() { close(); }",
    "The guard should own the handle and release it once. Java uses try-with-resources for deterministic closing.",
  ],
  [
    "Java · a == b versus a.equals(b)",
    "For non-null references, the first compares identity. The second can compare value. Equal objects need equal hash codes.",
  ],
  [
    "Java · int score; versus static int total;",
    "Two players can have different scores. One loaded class shares the static total.",
  ],
  [
    "Purse · spend(amount)",
    "Guard positive amounts and available funds together. A public balance bypasses both checks.",
  ],
  [
    "Java · private int stock;",
    "No modifier allows package access. Across packages, protected instance access also constrains the receiver.",
  ],
  [
    "Java · return List.copyOf(tags);",
    "Return a snapshot for non-null tags. A shallow copy can still share mutable elements.",
  ],
  [
    "Java · if (n < 0) throw new IllegalArgumentException(); this.n = n;",
    "Check first. Throwing after assignment leaves a bad value behind.",
  ],
  [
    "Route · distance(from, to)",
    "Callers ask how far. Exposing graph nodes would tie them to one representation.",
  ],
  [
    "Java · abstract class Job { abstract void run(); }",
    "A base can hold state and run a constructor. Only concrete jobs can be instantiated directly.",
  ],
  [
    "Java · interface Alarm { void ring(); }",
    "Independent devices can implement the same capability. ring must be public in the implementation.",
  ],
  [
    "Java · class Car extends Vehicle {}",
    "One direct class parent. Its constructors are called during initialization but are not inherited.",
  ],
  [
    "Device → Phone → SmartPhone",
    "A SmartPhone is also a Device. Earlier accessible behaviour can pass through intermediate types.",
  ],
  [
    "Shape → Circle and Shape → Square",
    "A common parent permits shared handling. A Circle still cannot be treated as a Square.",
  ],
  [
    "C++ · struct Copier : Scanner, Printer {};",
    "Two direct bases may declare the same operation. Qualify the intended base to disambiguate.",
  ],
  [
    "C++ · struct L : virtual Root {};",
    "Use virtual inheritance on both paths into Root for one shared subobject. Virtual methods alone do not merge it.",
  ],
  [
    "Java · super.paint();",
    "Reuse the parent body. Inside it, unqualified virtual calls can still reach the child.",
  ],
  [
    "Java · this.total = total;",
    "The qualified name selects a field. A static method has no current instance.",
  ],
  [
    "Java · send(int n) and send(String s)",
    "Parameter types distinguish signatures. Changing just a return type cannot create an overload.",
  ],
  [
    "Java · @Override public String toString() { return name; }",
    "Ask the compiler to check the signature. A different parameter list can create an accidental overload.",
  ],
  [
    "Java · Tool t = new Brush(); t.draw();",
    "Select a visible signature first. A matching instance override runs on Brush. Fields follow different rules.",
  ],
  [
    "Java · Math.max(2, 3)",
    "A class method needs no instance. A static field shares state within its loaded class.",
  ],
  [
    "Java · final int[] a = {1}; a[0] = 2;",
    "The reference stays bound while an element changes. A final method instead prevents overriding.",
  ],
  [
    "C++ · int size() const { return n; }",
    "The trailing const qualifies the receiver. A const return type alone does not do this.",
  ],
  [
    "Coach ↔ athlete",
    "A relationship can carry its own data, such as a start date. A link alone gives no deletion rights.",
  ],
  [
    "Album → shared recording",
    "In the shared-part model a recording can belong to several collections. Removing one album keeps the recording.",
  ],
  [
    "Order → owned line",
    "Remove the order and its lines end. A product referenced by a line can live independently.",
  ],
  [
    "UI → adapter → supplier",
    "Translate supplier fields once. A contract that still returns vendor types leaks the dependency.",
  ],
  [
    "Invoice · net(), tax(), total()",
    "Related calculations support one purpose. Mixing in device maintenance lowers cohesion.",
  ],
  [
    "Pricing rules versus receipt layout",
    "Different change drivers deserve separate boundaries. One responsibility can require several methods.",
  ],
  [
    "Checkout → DiscountRule",
    "Add a new rule behind the existing operation. A switch edited for every new rule keeps the core open to changes.",
  ],
  [
    "Base accepts zero → subtype rejects zero",
    "A caller using a valid base input now fails. Check preconditions, results and visible side effects.",
  ],
  [
    "Readable versus Writable",
    "An inspection client only needs read. An unused method throwing an error still bloats the contract.",
  ],
  [
    "Reminder → Sender ← SMS adapter",
    "Policy asks for a capability. Passing a concrete vendor client through a constructor alone leaves a dependency.",
  ],
  [
    "One registry per process",
    "Three independent processes can still have three registries. A shared instance alone gives no thread safety.",
  ],
  [
    "Parser parser = factory.forType(type);",
    "The factory controls which parser to build. It can return a fresh product each time.",
  ],
  [
    "Feed → dashboard, alerts",
    "Subscribers react to changes. Unsubscribe closed views to stop unwanted calls and release references.",
  ],
] as const;
